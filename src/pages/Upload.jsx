import { useState, useRef, useEffect } from 'react';
import { mediaAPI } from '../api/media';
import '../styles.css';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [mediaType, setMediaType] = useState('image');
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewMimeType, setPreviewMimeType] = useState('video/mp4');
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  // React has a known bug where the `muted` prop doesn't serialize to the DOM.
  // So we set muted directly on the element via ref, then call load() + play().
  useEffect(() => {
    if (videoRef.current && previewUrl && mediaType === 'video') {
      videoRef.current.muted = true; // bypass React muted prop bug
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [previewUrl, mediaType]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError('');
      setResult(null);
      setPreviewUrl(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setError('');
      setResult(null);
      setPreviewUrl(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Drop a file first, bro');
      return;
    }
    setUploading(true);
    setError('');
    setResult(null);
    setPreviewUrl(null);

    try {
      const data = mediaType === 'image'
        ? await mediaAPI.uploadImage(file)
        : await mediaAPI.uploadVideo(file);

      setResult(data);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';

      if (data.status === 'completed' && data.download_url) {
        const blob = await mediaAPI.downloadFromUrl(data.download_url);

        // Re-wrap blob with correct MIME type if API returns octet-stream
        let finalBlob = blob;
        if (mediaType === 'video') {
          const filename = data.filename || data.download_url || '';
          const ext = filename.split('.').pop().toLowerCase();
          const mimeMap = {
            mp4: 'video/mp4',
            mov: 'video/quicktime',
            avi: 'video/x-msvideo',
            webm: 'video/webm',
          };
          const mime = mimeMap[ext] || (blob.type && blob.type !== 'application/octet-stream' ? blob.type : 'video/mp4');
          setPreviewMimeType(mime);
          if (!blob.type || blob.type === 'application/octet-stream') {
            finalBlob = new Blob([blob], { type: mime });
          }
        }

        const url = URL.createObjectURL(finalBlob);
        setPreviewUrl(url);
      } else if (data.status === 'failed') {
        setError(data.error || 'Processing failed');
      }

    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = () => {
    if (!previewUrl || !result) return;
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = `enhanced_${result.filename}`;
    a.click();
  };

  const resetAll = () => {
    setFile(null);
    setError('');
    setResult(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setPreviewMimeType('video/mp4');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="upload-root">
      <div className="upload-card">
        <div className="upload-header">
          <span className="label">// Media Enhancer</span>
          <h1>Upload &amp;<br /><span>Enhance.</span></h1>
          <p>Drop your file and let the magic happen.</p>
        </div>

        <div className="type-toggle">
          <button
            className={`type-btn ${mediaType === 'image' ? 'active' : ''}`}
            onClick={() => { setMediaType('image'); resetAll(); }}
          >
            🖼 Image
          </button>
          <button
            className={`type-btn ${mediaType === 'video' ? 'active' : ''}`}
            onClick={() => { setMediaType('video'); resetAll(); }}
          >
            🎬 Video
          </button>
        </div>

        <div
          className={`dropzone ${dragOver ? 'drag-over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            id="file-input"
            type="file"
            onChange={handleFileChange}
            accept={mediaType === 'image' ? 'image/*' : 'video/*'}
            onClick={(e) => e.stopPropagation()}
          />
          <span className="dropzone-icon">{mediaType === 'image' ? '📸' : '🎥'}</span>
          <div className="dropzone-title">
            {dragOver ? 'Release to drop' : 'Tap or drag your file here'}
          </div>
          <div className="dropzone-sub">
            {mediaType === 'image' ? 'PNG, JPG, WEBP, GIF — up to 25MB' : 'MP4, MOV, AVI, WEBM — up to 200MB'}
          </div>
        </div>

        {file && (
          <div className="file-pill">
            <div className="file-pill-icon">{mediaType === 'image' ? '🖼' : '🎬'}</div>
            <div className="file-pill-info">
              <div className="file-pill-name">{file.name}</div>
              <div className="file-pill-size">{formatSize(file.size)}</div>
            </div>
            <button className="file-pill-remove" onClick={resetAll}>×</button>
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠</span>
            <div>
              <div className="alert-title">Error</div>
              <div className="alert-meta">{error}</div>
            </div>
          </div>
        )}

        {result && (
          <div className="alert alert-success">
            <span className="alert-icon">✓</span>
            <div>
              <div className="alert-title">Upload complete</div>
              <div className="alert-meta">{result.filename} — {result.status}</div>
            </div>
          </div>
        )}

        {/* Enhanced image preview */}
        {previewUrl && mediaType === 'image' && (
          <div className="preview-container">
            <div className="preview-label">✨ Enhanced Result</div>
            <img src={previewUrl} alt="Enhanced" className="preview-image" />
            <button className="download-btn" onClick={handleDownload}>
              ⬇ Download Enhanced Image
            </button>
          </div>
        )}

        {/* Chrome-compatible video preview — muted set via ref to bypass React bug */}
        {previewUrl && mediaType === 'video' && (
          <div className="preview-container">
            <div className="preview-label">✨ Enhanced Result</div>
            <video
              ref={videoRef}
              controls
              autoPlay
              loop
              playsInline
              className="preview-video"
              style={{ width: '100%', borderRadius: '12px', marginTop: '10px' }}
            >
              <source src={previewUrl} type={previewMimeType} />
              Your browser does not support HTML5 video.
            </video>
            <button className="download-btn" onClick={handleDownload}>
              Download Enhanced Video
            </button>
          </div>
        )}

        <button
          className={`upload-btn ${!file ? 'disabled' : uploading ? 'loading' : 'ready'}`}
          onClick={handleUpload}
          disabled={!file || uploading}
        >
          {uploading ? <><span className="spinner" />Processing...</> : '⚡ Upload & Enhance'}
        </button>

        <div className="upload-footer">Powered by Pation™</div>
      </div>
    </div>
  );
}
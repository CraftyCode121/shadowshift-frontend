import { useState, useEffect } from 'react';
import { mediaAPI } from '../api/media';

const STATUS_CONFIG = {
  completed: { color: '#60e888', bg: 'rgba(80,255,120,0.07)', border: 'rgba(80,255,120,0.2)', label: 'Completed' },
  failed:    { color: '#ff7050', bg: 'rgba(255,58,0,0.1)',    border: 'rgba(255,58,0,0.3)',   label: 'Failed'     },
  pending:   { color: '#f0b429', bg: 'rgba(240,180,41,0.07)', border: 'rgba(240,180,41,0.2)', label: 'Pending'    },
  processing:{ color: '#f0b429', bg: 'rgba(240,180,41,0.07)', border: 'rgba(240,180,41,0.2)', label: 'Processing' },
};

const TYPE_ICON = {
  image: '🖼',
  video: '🎬',
};

export default function MyMedia() {
  const [media, setMedia]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState({});

  useEffect(() => {
    const loadMedia = async () => {
      try {
        const data = await mediaAPI.getMyMedia();
        setMedia(data);
      } catch (error) {
        console.error('Failed to load media:', error);
      } finally {
        setLoading(false);
      }
    };
    loadMedia();
  }, []);

  const handleDownload = async (mediaId, filename) => {
    setDownloading(d => ({ ...d, [mediaId]: true }));
    try {
      const blob = await mediaAPI.downloadMedia(mediaId);
      const url  = window.URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href     = url;
      a.download = `enhanced_${filename}`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Download failed');
    } finally {
      setDownloading(d => ({ ...d, [mediaId]: false }));
    }
  };

  if (loading) {
    return (
      <div className="upload-root" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
          <p style={{
            marginTop: 16,
            fontFamily: "'DM Mono', monospace",
            fontSize: 12,
            letterSpacing: '0.12em',
            color: '#444',
            textTransform: 'uppercase',
          }}>
            Loading media...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="upload-root" style={{ alignItems: 'flex-start' }}>
      <div className="upload-card" style={{ maxWidth: 680 }}>

        {/* Header */}
        <div className="upload-header">
          <span className="label">Library</span>
          <h1>My <span>Media</span></h1>
          <p>{media.length > 0 ? `${media.length} file${media.length !== 1 ? 's' : ''} in your library.` : 'Nothing here yet.'}</p>
        </div>

        {/* Empty state */}
        {media.length === 0 ? (
          <div style={{
            background: '#141414',
            border: '2px dashed #2e2e2e',
            borderRadius: 16,
            padding: '48px 24px',
            textAlign: 'center',
          }}>
            <span style={{ fontSize: 48, display: 'block', marginBottom: 16 }}>📂</span>
            <p style={{ fontWeight: 800, color: '#ccc', fontSize: 16, marginBottom: 6 }}>No files yet</p>
            <p style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 12,
              color: '#444',
              letterSpacing: '0.06em',
            }}>
              Upload something to get started.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {media.map((item, i) => {
              const status = STATUS_CONFIG[item.status] || STATUS_CONFIG.pending;
              const icon   = TYPE_ICON[item.media_type] || '📄';
              const isDown = downloading[item.id];

              return (
                <div
                  key={item.id}
                  className="file-pill"
                  style={{
                    alignItems: 'center',
                    gap: 14,
                    padding: '14px 18px',
                    animation: `popIn 0.3s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.05}s both`,
                  }}
                >
                  {/* Icon */}
                  <div className="file-pill-icon" style={{ fontSize: 20 }}>
                    {icon}
                  </div>

                  {/* Info */}
                  <div className="file-pill-info">
                    <div className="file-pill-name">{item.filename}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                      <span style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: 10,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#444',
                      }}>
                        {item.media_type} · {item.file_size_mb.toFixed(2)} MB
                      </span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <div style={{
                    flexShrink: 0,
                    background: status.bg,
                    border: `1px solid ${status.border}`,
                    color: status.color,
                    borderRadius: 8,
                    padding: '4px 10px',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    fontFamily: "'DM Mono', monospace",
                  }}>
                    {item.status === 'processing' && (
                      <span className="spinner" style={{
                        width: 8, height: 8,
                        borderWidth: 1.5,
                        borderTopColor: status.color,
                        borderColor: 'rgba(240,180,41,0.2)',
                        marginRight: 5,
                        verticalAlign: 'middle',
                      }} />
                    )}
                    {status.label}
                  </div>

                  {/* Download button */}
                  {item.status === 'completed' && (
                    <button
                      onClick={() => handleDownload(item.id, item.filename)}
                      disabled={isDown}
                      className={`upload-btn ${isDown ? 'loading' : 'ready'}`}
                      style={{
                        flexShrink: 0,
                        width: 'auto',
                        padding: '8px 16px',
                        fontSize: 11,
                        borderRadius: 9,
                        letterSpacing: '0.08em',
                      }}
                    >
                      {isDown ? (
                        <><span className="spinner" />Downloading</>
                      ) : (
                        '↓ Download'
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="upload-footer" style={{ marginTop: 32 }}>
          Powered by&nbsp;<span style={{ color: '#ff6200' }}>YourApp</span>
        </div>
      </div>
    </div>
  );
}
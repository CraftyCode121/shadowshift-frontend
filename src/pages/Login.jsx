import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const { login }               = useAuth();
  const navigate                = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-root" style={{ alignItems: 'center', minHeight: '100vh' }}>
      <div className="upload-card" style={{ maxWidth: 420 }}>

        {/* Header */}
        <div className="upload-header">
          <span className="label">Welcome back</span>
          <h1>Sign <span>In</span></h1>
          <p>Enter your credentials to access your account.</p>
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-error" style={{ marginBottom: 20 }}>
            <span className="alert-icon">⚠</span>
            <div>
              <div className="alert-title">Authentication failed</div>
              <div className="alert-meta">{error}</div>
            </div>
          </div>
        )}

        {/* Form */}
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: 16,
          padding: '28px 24px',
          marginBottom: 16,
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Email */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: "'DM Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#555',
                marginBottom: 8,
              }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                style={{
                  width: '100%',
                  background: '#0d0d0d',
                  border: '1px solid #2a2a2a',
                  borderRadius: 10,
                  padding: '12px 14px',
                  color: '#eee',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 13,
                  letterSpacing: '0.04em',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={e => {
                  e.target.style.borderColor = '#ff6200';
                  e.target.style.boxShadow   = '0 0 0 3px rgba(255,98,0,0.12)';
                }}
                onBlur={e => {
                  e.target.style.borderColor = '#2a2a2a';
                  e.target.style.boxShadow   = 'none';
                }}
              />
            </div>

            {/* Password */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: "'DM Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#555',
                marginBottom: 8,
              }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={{
                  width: '100%',
                  background: '#0d0d0d',
                  border: '1px solid #2a2a2a',
                  borderRadius: 10,
                  padding: '12px 14px',
                  color: '#eee',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 13,
                  letterSpacing: '0.08em',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={e => {
                  e.target.style.borderColor = '#ff6200';
                  e.target.style.boxShadow   = '0 0 0 3px rgba(255,98,0,0.12)';
                }}
                onBlur={e => {
                  e.target.style.borderColor = '#2a2a2a';
                  e.target.style.boxShadow   = 'none';
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`upload-btn ${loading ? 'loading' : 'ready'}`}
              style={{ marginTop: 4 }}
            >
              {loading ? (
                <><span className="spinner" />Signing in...</>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>

        {/* Footer link */}
        <p style={{
          textAlign: 'center',
          fontFamily: "'DM Mono', monospace",
          fontSize: 12,
          color: '#444',
          letterSpacing: '0.04em',
        }}>
          Don't have an account?{' '}
          <Link
            to="/register"
            style={{
              color: '#ff6200',
              textDecoration: 'none',
              fontWeight: 700,
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = '#ff8c00'}
            onMouseLeave={e => e.target.style.color = '#ff6200'}
          >
            Register →
          </Link>
        </p>

        <div className="upload-footer" style={{ marginTop: 24 }}>
          Powered by&nbsp;<span style={{ color: '#ff6200' }}>YourApp</span>
        </div>
      </div>
    </div>
  );
}
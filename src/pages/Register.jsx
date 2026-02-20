import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const inputStyle = {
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
};

const labelStyle = {
  display: 'block',
  fontFamily: "'DM Mono', monospace",
  fontSize: 10,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: '#555',
  marginBottom: 8,
};

function Field({ label, type = 'text', value, onChange, placeholder, minLength }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required
        placeholder={placeholder}
        minLength={minLength}
        style={inputStyle}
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
  );
}

export default function Register() {
  const [formData, setFormData] = useState({ email: '', password: '', name: '', full_name: '' });
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const { register }            = useAuth();
  const navigate                = useNavigate();

  const set = (key) => (e) => setFormData(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(formData.email, formData.password, formData.name, formData.full_name);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-root" style={{ alignItems: 'center', minHeight: '100vh' }}>
      <div className="upload-card" style={{ maxWidth: 420 }}>

        {/* Header */}
        <div className="upload-header">
          <span className="label">Get started</span>
          <h1>Create <span>Account</span></h1>
          <p>Fill in your details to create a new account.</p>
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-error" style={{ marginBottom: 20 }}>
            <span className="alert-icon">⚠</span>
            <div>
              <div className="alert-title">Registration failed</div>
              <div className="alert-meta">{error}</div>
            </div>
          </div>
        )}

        {/* Form card */}
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: 16,
          padding: '28px 24px',
          marginBottom: 16,
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Two-column row: Name + Full Name */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field
                label="Name"
                value={formData.name}
                onChange={set('name')}
                placeholder="Alex"
              />
              <Field
                label="Full Name"
                value={formData.full_name}
                onChange={set('full_name')}
                placeholder="Alex Smith"
              />
            </div>

            <Field
              label="Email"
              type="email"
              value={formData.email}
              onChange={set('email')}
              placeholder="you@example.com"
            />

            <div>
              <Field
                label="Password"
                type="password"
                value={formData.password}
                onChange={set('password')}
                placeholder="••••••••"
                minLength={8}
              />
              <p style={{
                marginTop: 6,
                fontFamily: "'DM Mono', monospace",
                fontSize: 10,
                color: '#383838',
                letterSpacing: '0.06em',
              }}>
                Minimum 8 characters
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`upload-btn ${loading ? 'loading' : 'ready'}`}
              style={{ marginTop: 4 }}
            >
              {loading ? (
                <><span className="spinner" />Creating account...</>
              ) : (
                'Create Account'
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
          Already have an account?{' '}
          <Link
            to="/login"
            style={{ color: '#ff6200', textDecoration: 'none', fontWeight: 700, transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = '#ff8c00'}
            onMouseLeave={e => e.target.style.color = '#ff6200'}
          >
            Sign in →
          </Link>
        </p>

        <div className="upload-footer" style={{ marginTop: 24 }}>
          Powered by&nbsp;<span style={{ color: '#ff6200' }}>ShadowShif</span>
        </div>
      </div>
    </div>
  );
}
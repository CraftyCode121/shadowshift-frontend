import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { billingAPI } from '../api/billing';

export default function Dashboard() {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSubscription = async () => {
      try {
        const data = await billingAPI.getSubscription();
        setSubscription(data);
      } catch (error) {
        console.error('Failed to load subscription:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSubscription();
  }, []);

  if (loading) {
    return (
      <div className="upload-root" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
          <p style={{ marginTop: 16, fontFamily: "'DM Mono', monospace", fontSize: 12, letterSpacing: '0.12em', color: '#444', textTransform: 'uppercase' }}>
            Loading...
          </p>
        </div>
      </div>
    );
  }

  const usagePercent = (used, limit) =>
    limit > 0 ? Math.min((used / limit) * 100, 100) : 0;

  return (
    <div className="upload-root" style={{ alignItems: 'flex-start' }}>
      <div className="upload-card" style={{ maxWidth: 560 }}>

        {/* Header */}
        <div className="upload-header">
          <span className="label">Overview</span>
          <h1>Your <span>Dashboard</span></h1>
          <p>Manage your account and track usage below.</p>
        </div>

        {/* Welcome Card */}
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: 16,
          padding: '24px',
          marginBottom: 16,
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* subtle glow */}
          <div style={{
            position: 'absolute', top: -40, right: -40,
            width: 120, height: 120, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,98,0,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <span style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#ff6200',
            display: 'block',
            marginBottom: 8,
          }}>
            Account
          </span>
          <p style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>
            Welcome back, {user.name}
          </p>
          <p style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 12,
            color: '#444',
            letterSpacing: '0.04em',
          }}>
            {user.email}
          </p>
        </div>

        {/* Subscription Card */}
        {subscription && (
          <div style={{
            background: '#141414',
            border: '1px solid #2a2a2a',
            borderRadius: 16,
            padding: '24px',
            marginBottom: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <div>
                <span style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 10,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#ff6200',
                  display: 'block',
                  marginBottom: 6,
                }}>
                  Subscription
                </span>
                <p style={{ fontSize: 22, fontWeight: 800, color: '#fff', textTransform: 'capitalize' }}>
                  {subscription.tier}
                </p>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #ff6200, #ff2800)',
                borderRadius: 10,
                padding: '6px 14px',
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#fff',
                boxShadow: '0 4px 16px rgba(255,98,0,0.35)',
              }}>
                {subscription.tier}
              </div>
            </div>

            {/* Usage Stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              {/* Images */}
              <UsageStat
                label="Images Used"
                used={subscription.images_used}
                limit={subscription.images_limit}
                percent={usagePercent(subscription.images_used, subscription.images_limit)}
              />

              {/* Videos */}
              <UsageStat
                label="Videos Used"
                used={subscription.videos_used}
                limit={subscription.videos_limit}
                percent={usagePercent(subscription.videos_used, subscription.videos_limit)}
              />
            </div>
          </div>
        )}

        <div className="upload-footer">
          Powered by&nbsp;
          <span style={{ color: '#ff6200' }}>YourApp</span>
        </div>
      </div>
    </div>
  );
}

function UsageStat({ label, used, limit, percent }) {
  const isHigh = percent >= 80;
  const barColor = isHigh
    ? 'linear-gradient(90deg, #ff2800, #ff6200)'
    : 'linear-gradient(90deg, #ff6200, #ff8c00)';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 11,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#555',
        }}>
          {label}
        </span>
        <span style={{ fontWeight: 800, fontSize: 15, color: isHigh ? '#ff6200' : '#eee' }}>
          {used}
          <span style={{ color: '#333', fontWeight: 400, fontSize: 13 }}> / {limit}</span>
        </span>
      </div>
      {/* Progress bar */}
      <div style={{
        height: 6,
        background: '#1e1e1e',
        borderRadius: 99,
        overflow: 'hidden',
        border: '1px solid #2a2a2a',
      }}>
        <div style={{
          height: '100%',
          width: `${percent}%`,
          background: barColor,
          borderRadius: 99,
          transition: 'width 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
          boxShadow: isHigh ? '0 0 8px rgba(255,40,0,0.5)' : '0 0 8px rgba(255,98,0,0.4)',
        }} />
      </div>
    </div>
  );
}
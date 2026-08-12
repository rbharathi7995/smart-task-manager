import React from 'react';

const StatCard = ({ title, count, icon: Icon, color, subtext }) => {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
          {title}
        </span>
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: color || 'var(--primary)'
          }}
        >
          {Icon && <Icon size={20} />}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{count}</h2>
        {subtext && (
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;

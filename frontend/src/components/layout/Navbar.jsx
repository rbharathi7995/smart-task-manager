import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, CheckSquare, Plus, User } from 'lucide-react';

const Navbar = ({ onOpenCreateModal }) => {
  const { user, logout } = useAuth();

  return (
    <header
      style={{
        height: '70px',
        borderBottom: '1px solid var(--border-color)',
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)'
          }}
        >
          <CheckSquare size={20} color="#fff" />
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
          Smart<span style={{ color: 'var(--primary)' }}>Task</span>
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {onOpenCreateModal && (
          <button className="btn btn-primary" onClick={onOpenCreateModal}>
            <Plus size={18} />
            <span>New Task</span>
          </button>
        )}

        {user && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.4rem 0.8rem',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '20px',
              border: '1px solid var(--border-color)'
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
                fontWeight: 600
              }}
            >
              {user.name ? user.name.charAt(0).toUpperCase() : <User size={16} />}
            </div>
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{user.name}</span>
          </div>
        )}

        <button
          className="btn btn-icon"
          onClick={logout}
          title="Logout"
          style={{ borderRadius: '50%' }}
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;

import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckCircle2, Clock, AlertTriangle, ListTodo } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

const Sidebar = () => {
  const { stats } = useTasks();

  const navItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      badge: null
    },
    {
      label: 'All Tasks',
      path: '/tasks',
      icon: ListTodo,
      badge: stats.totalTasks
    },
    {
      label: 'Pending',
      path: '/tasks?status=pending',
      icon: Clock,
      badge: stats.pendingTasks,
      badgeColor: '#64748b'
    },
    {
      label: 'Completed',
      path: '/tasks?status=completed',
      icon: CheckCircle2,
      badge: stats.completedTasks,
      badgeColor: '#10b981'
    },
    {
      label: 'High Priority',
      path: '/tasks?priority=high',
      icon: AlertTriangle,
      badge: stats.highPriorityTasks,
      badgeColor: '#f43f5e'
    }
  ];

  return (
    <aside
      style={{
        width: '260px',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        backgroundColor: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-color)',
        padding: '1.5rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 90
      }}
    >
      <div style={{ padding: '0 0.75rem 1.5rem 0.75rem' }}>
        <h2 style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Navigation
        </h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={idx}
              to={item.path}
              className={({ isActive }) => (isActive ? 'active' : '')}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                fontWeight: isActive ? 600 : 500,
                transition: 'all var(--transition-fast)'
              })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Icon size={18} />
                <span>{item.label}</span>
              </div>
              {item.badge !== null && item.badge > 0 && (
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '0.15rem 0.5rem',
                    borderRadius: '10px',
                    background: item.badgeColor || 'rgba(255, 255, 255, 0.1)',
                    color: item.badgeColor ? '#fff' : 'var(--text-secondary)'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;

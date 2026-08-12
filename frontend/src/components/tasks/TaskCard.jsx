import React from 'react';
import { Calendar, Trash2, Edit3, CheckCircle } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

const TaskCard = ({ task, onEdit }) => {
  const { removeTask, toggleTaskStatus } = useTasks();

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high':
        return <span className="badge badge-high">High</span>;
      case 'medium':
        return <span className="badge badge-medium">Medium</span>;
      case 'low':
        return <span className="badge badge-low">Low</span>;
      default:
        return <span className="badge badge-medium">Medium</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = (dateString, status) => {
    if (status === 'completed' || !dateString) return false;
    const due = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        opacity: task.status === 'completed' ? 0.75 : 1
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          {getPriorityBadge(task.priority)}
          <span className={`badge-status ${task.status}`}>
            {task.status}
          </span>
        </div>

        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 600,
            marginBottom: '0.4rem',
            textDecoration: task.status === 'completed' ? 'line-through' : 'none',
            color: task.status === 'completed' ? 'var(--text-secondary)' : 'var(--text-primary)'
          }}
        >
          {task.title}
        </h3>

        {task.description && (
          <p
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '1rem',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {task.description}
          </p>
        )}
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.8rem',
            color: overdue ? 'var(--priority-high)' : 'var(--text-muted)',
            marginBottom: '0.85rem',
            fontWeight: overdue ? 600 : 400
          }}
        >
          <Calendar size={14} />
          <span>Due: {formatDate(task.dueDate)}</span>
          {overdue && (
            <span style={{ fontSize: '0.65rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'var(--priority-high-bg)' }}>
              OVERDUE
            </span>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-color)'
          }}
        >
          <button
            className={`btn ${task.status === 'completed' ? 'btn-secondary' : 'btn-primary'}`}
            style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
            onClick={() => toggleTaskStatus(task)}
          >
            <CheckCircle size={14} />
            <span>{task.status === 'completed' ? 'Reopen' : 'Done'}</span>
          </button>

          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button className="btn-icon" onClick={() => onEdit(task)} title="Edit Task">
              <Edit3 size={15} />
            </button>
            <button
              className="btn-icon"
              style={{ color: 'var(--priority-high)' }}
              onClick={() => removeTask(task._id)}
              title="Delete Task"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

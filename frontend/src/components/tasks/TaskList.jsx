import React from 'react';
import TaskCard from './TaskCard';
import { ClipboardList, Plus } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

const TaskList = ({ onEdit, onOpenCreateModal }) => {
  const { tasks, loading, error } = useTasks();

  if (loading) {
    return <div className="spinner"></div>;
  }

  if (error) {
    return (
      <div className="glass-card" style={{ color: 'var(--priority-high)', textAlign: 'center' }}>
        {error}
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div
        className="glass-card"
        style={{
          textAlign: 'center',
          padding: '3rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <ClipboardList size={40} color="var(--primary)" style={{ marginBottom: '1rem', opacity: 0.8 }} />
        <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.4rem' }}>
          No tasks found
        </h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '380px', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          No tasks match your current search/filters. Create a new task or clear active filters!
        </p>
        {onOpenCreateModal && (
          <button className="btn btn-primary" onClick={onOpenCreateModal}>
            <Plus size={16} />
            <span>Create New Task</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default TaskList;

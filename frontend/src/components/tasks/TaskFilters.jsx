import React from 'react';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

const TaskFilters = () => {
  const { filters, setFilters, fetchTasks } = useTasks();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    const newFilters = { ...filters, search: value };
    setFilters(newFilters);
    fetchTasks(newFilters);
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;
    const newFilters = { ...filters, status: value };
    setFilters(newFilters);
    fetchTasks(newFilters);
  };

  const handlePriorityChange = (e) => {
    const value = e.target.value;
    const newFilters = { ...filters, priority: value };
    setFilters(newFilters);
    fetchTasks(newFilters);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    const newFilters = { ...filters, sortBy: value };
    setFilters(newFilters);
    fetchTasks(newFilters);
  };

  const toggleSortOrder = () => {
    const newOrder = filters.order === 'asc' ? 'desc' : 'asc';
    const newFilters = { ...filters, order: newOrder };
    setFilters(newFilters);
    fetchTasks(newFilters);
  };

  const clearSearch = () => {
    const newFilters = { ...filters, search: '' };
    setFilters(newFilters);
    fetchTasks(newFilters);
  };

  return (
    <div
      className="glass-card"
      style={{
        marginBottom: '1.5rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.85rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.85rem 1.1rem'
      }}
    >
      <div style={{ flex: '1 1 260px', position: 'relative' }}>
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }}
        />
        <input
          type="text"
          className="form-input"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={handleSearchChange}
          style={{ paddingLeft: '2.2rem', paddingRight: '2rem' }}
        />
        {filters.search && (
          <button
            onClick={clearSearch}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Filter size={15} color="var(--text-muted)" />
          <select className="form-select" value={filters.status} onChange={handleStatusChange}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div>
          <select className="form-select" value={filters.priority} onChange={handlePriorityChange}>
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <select className="form-select" value={filters.sortBy} onChange={handleSortChange}>
            <option value="dueDate">Sort by Due Date</option>
            <option value="createdAt">Sort by Date Created</option>
            <option value="priority">Sort by Priority</option>
          </select>

          <button
            className="btn-icon"
            onClick={toggleSortOrder}
            title={`Sort Order: ${filters.order.toUpperCase()}`}
          >
            <ArrowUpDown size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskFilters;

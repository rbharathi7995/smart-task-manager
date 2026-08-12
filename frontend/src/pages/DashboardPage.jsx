import React, { useEffect } from 'react';
import StatCard from '../components/dashboard/StatCard';
import TaskCard from '../components/tasks/TaskCard';
import { useTasks } from '../context/TaskContext';
import { ListTodo, CheckCircle2, Clock, AlertTriangle, TrendingUp } from 'lucide-react';

const DashboardPage = ({ onOpenCreateModal, onEditTask }) => {
  const { stats, fetchStats } = useTasks();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <div>
      <div className="stats-grid">
        <StatCard
          title="Total Tasks"
          count={stats.totalTasks}
          icon={ListTodo}
          color="var(--primary)"
          subtext="All tasks created"
        />
        <StatCard
          title="Completed Tasks"
          count={stats.completedTasks}
          icon={CheckCircle2}
          color="var(--priority-low)"
          subtext={`${stats.completionRate}% completion rate`}
        />
        <StatCard
          title="Pending Tasks"
          count={stats.pendingTasks}
          icon={Clock}
          color="var(--priority-medium)"
          subtext="Requires attention"
        />
        <StatCard
          title="High Priority"
          count={stats.highPriorityTasks}
          icon={AlertTriangle}
          color="var(--priority-high)"
          subtext="Urgent priority"
        />
      </div>

      {/* Completion Progress Bar */}
      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <TrendingUp size={18} color="var(--primary)" />
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Completion Progress</h3>
          </div>
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
            {stats.completionRate}%
          </span>
        </div>
        <div
          style={{
            width: '100%',
            height: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '4px',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              width: `${stats.completionRate}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--primary), var(--priority-low))',
              transition: 'width 0.4s ease'
            }}
          />
        </div>
      </div>

      {/* Upcoming Urgent Tasks */}
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>
          Upcoming Urgent Tasks
        </h2>
        {stats.upcomingTasks && stats.upcomingTasks.length > 0 ? (
          <div className="task-grid">
            {stats.upcomingTasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={onEditTask} />
            ))}
          </div>
        ) : (
          <div className="glass-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            No pending upcoming tasks right now!
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;

import React, { createContext, useState, useContext, useCallback } from 'react';
import {
  getTasks,
  getDashboardStats,
  createTask,
  updateTask,
  deleteTask
} from '../services/taskService';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    highPriorityTasks: 0,
    completionRate: 0,
    upcomingTasks: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    priority: 'all',
    sortBy: 'dueDate',
    order: 'asc'
  });

  const fetchTasks = useCallback(async (customFilters = filters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTasks(customFilters);
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch dashboard stats', err);
    }
  }, []);

  const addTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      setTasks((prev) => [newTask, ...prev]);
      fetchStats();
      return newTask;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create task';
      setError(msg);
      throw new Error(msg);
    }
  };

  const editTask = async (id, taskData) => {
    try {
      const updated = await updateTask(id, taskData);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      fetchStats();
      return updated;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update task';
      setError(msg);
      throw new Error(msg);
    }
  };

  const removeTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      fetchStats();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete task';
      setError(msg);
      throw new Error(msg);
    }
  };

  const toggleTaskStatus = async (task) => {
    const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
    return editTask(task._id, { status: nextStatus });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loading,
        error,
        filters,
        setFilters,
        fetchTasks,
        fetchStats,
        addTask,
        editTask,
        removeTask,
        toggleTaskStatus
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

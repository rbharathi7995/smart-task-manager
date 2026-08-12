import React, { useEffect } from 'react';
import TaskFilters from '../components/tasks/TaskFilters';
import TaskList from '../components/tasks/TaskList';
import { useTasks } from '../context/TaskContext';

const TasksPage = ({ onOpenCreateModal, onEditTask }) => {
  const { fetchTasks, filters } = useTasks();

  useEffect(() => {
    fetchTasks(filters);
  }, []);

  return (
    <div>
      <TaskFilters />
      <TaskList onEdit={onEditTask} onOpenCreateModal={onOpenCreateModal} />
    </div>
  );
};

export default TasksPage;

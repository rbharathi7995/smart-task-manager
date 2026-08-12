import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import TaskFormModal from './components/tasks/TaskFormModal';
import { CheckSquare, LayoutDashboard, ListTodo, Plus, LogOut, User as UserIcon } from 'lucide-react';
import './styles/index.css';

function MainAppLayout({ children, activeTab, setActiveTab }) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleOpenCreateModal = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-wrapper">
      {/* Top Header & Navigation */}
      <header className="app-header">
        <div className="brand-logo">
          <div className="brand-icon">
            <CheckSquare size={22} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.35rem', fontWeight: 700 }}>
              Smart<span style={{ color: 'var(--primary)' }}>Task</span>
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Hackathon Practice — Phase 3: JWT Auth & User Isolation
            </p>
          </div>
        </div>

        {isAuthenticated && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="nav-tabs">
              <Link
                to="/dashboard"
                className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                <LayoutDashboard size={16} />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/tasks"
                className={`nav-tab ${activeTab === 'tasks' ? 'active' : ''}`}
                onClick={() => setActiveTab('tasks')}
              >
                <ListTodo size={16} />
                <span>Tasks Workspace</span>
              </Link>
            </div>

            <button className="btn btn-primary" onClick={handleOpenCreateModal}>
              <Plus size={16} />
              <span>New Task</span>
            </button>

            {/* User Profile Badge & Logout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.35rem 0.75rem', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
              <UserIcon size={14} color="var(--primary)" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.name?.split(' ')[0]}</span>
              <button
                className="btn-icon"
                style={{ width: '28px', height: '28px', marginLeft: '0.25rem' }}
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut size={14} />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main View */}
      <main>
        {React.cloneElement(children, {
          onOpenCreateModal: handleOpenCreateModal,
          onEditTask: handleEditTask
        })}
      </main>

      {/* Create / Edit Modal Drawer */}
      {isAuthenticated && (
        <TaskFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          taskToEdit={taskToEdit}
        />
      )}
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Router>
      <AuthProvider>
        <TaskProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <MainAppLayout activeTab="dashboard" setActiveTab={setActiveTab}>
                    <DashboardPage />
                  </MainAppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <MainAppLayout activeTab="tasks" setActiveTab={setActiveTab}>
                    <TasksPage />
                  </MainAppLayout>
                </ProtectedRoute>
              }
            />

            {/* Redirect root to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </TaskProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

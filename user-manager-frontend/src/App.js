import React, { useState } from 'react';
import DashboardPage from './pages/DashboardPage';
import CreateUserPage from './pages/CreateUserPage';
import EditUserPage from './pages/EditUserPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [currentFollowerId, setCurrentFollowerId] = useState(1);
  const [editingUserId, setEditingUserId] = useState(null);

  return (
    <>
      {currentPage === 'dashboard' && (
        <DashboardPage 
          currentFollowerId={currentFollowerId}
          setCurrentFollowerId={setCurrentFollowerId}
          onCreateUser={() => setCurrentPage('create')}
          onEditUser={(id) => { setEditingUserId(id); setCurrentPage('edit'); }}
        />
      )}
      {currentPage === 'create' && (
        <CreateUserPage onBack={() => setCurrentPage('dashboard')} />
      )}
      {currentPage === 'edit' && (
        <EditUserPage 
          userId={editingUserId}
          onBack={() => setCurrentPage('dashboard')}
        />
      )}
    </>
  );
}
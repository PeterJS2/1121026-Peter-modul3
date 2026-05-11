import React, { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppSelector';

const PostListPage = lazy(() => import('../pages/PostListPage'));
const LoginPage = lazy(() => import('../pages/LoginPage'));

// Komponen placeholder untuk rute lain
const HomePage = () => <Navigate to="/post" />;
const PostDetailPage = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h2>Post Detail Page</h2>
    <p>Halaman ini sedang dalam pengembangan.</p>
  </div>
);

export const AppRoutes = () => {
  const { userInfo, isLoading } = useAppSelector((state) => state.auth);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/post" element={<PostListPage />} />
      <Route path="/post/:id" element={<PostDetailPage />} />
      <Route 
        path="/login" 
        element={userInfo ? <Navigate to="/" /> : <LoginPage />} 
      />
      {/* Redirect all unknown routes to home */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

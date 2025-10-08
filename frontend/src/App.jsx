import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import QRScanPage from './pages/QRScanPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import RecipeSearchPage from './pages/RecipeSearchPage';
import ProfilePage from './pages/ProfilePage';
import BlockedPage from './pages/BlockedPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<QRScanPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/search" element={<RecipeSearchPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/blocked" element={<BlockedPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
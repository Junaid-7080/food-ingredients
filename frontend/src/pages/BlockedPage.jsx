import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Common/Button';

const BlockedPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page blocked-page">
      <div className="blocked-content">
        <h1>Access Denied</h1>
        <p>You don't have permission to access this page.</p>
        <Button onClick={() => navigate('/')}>Go Home</Button>
      </div>
    </div>
  );
};

export default BlockedPage;
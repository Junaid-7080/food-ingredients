import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useRecipes } from '../hooks/useRecipes';

const DashboardPage = () => {
  const { user } = useAuth();
  const { userRecipes } = useRecipes();

  return (
    <div className="page dashboard-page">
      <h1>Welcome, {user?.username}!</h1>
      
      <section className="dashboard-stats">
        <div className="stat-card">
          <h3>Your Recipes</h3>
          <p>{userRecipes?.length || 0}</p>
        </div>
        {/* Add more stats as needed */}
      </section>

      <section className="recent-activity">
        <h2>Recent Activity</h2>
        {/* Add recent activity list */}
      </section>
    </div>
  );
};

export default DashboardPage;
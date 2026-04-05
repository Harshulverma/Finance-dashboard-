import React from 'react';
import { DashboardProvider } from './contexts/DashboardContext.js';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import './index.css';

function App() {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <Dashboard />
      </div>
    </DashboardProvider>
  );
}

export default App;

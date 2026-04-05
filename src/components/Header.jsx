import React from 'react';
import { useDashboard } from '../contexts/DashboardContext.js';
import { MoonIcon, SunIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const { state, dispatch } = useDashboard();

  const toggleDarkMode = () => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
  };

  const handleRoleChange = (e) => {
    dispatch({ type: 'SET_USER_ROLE', payload: e.target.value });
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Finance Dashboard
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            {/* Role Selector with Visual Indicator */}
            <div className="flex items-center space-x-2">
              <div className={`p-2 rounded-lg ${
                state.userRole === 'admin' 
                  ? 'bg-success-100 dark:bg-success-900/20 border border-success-200 dark:border-success-800' 
                  : 'bg-blue-100 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
              }`}>
                <UserCircleIcon className={`h-5 w-5 ${
                  state.userRole === 'admin' ? 'text-success-600 dark:text-success-400' : 'text-blue-600 dark:text-blue-400'
                }`} />
              </div>
              <div>
                <select
                  value={state.userRole}
                  onChange={handleRoleChange}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="viewer">👁 Viewer</option>
                  <option value="admin">⚙️ Admin</option>
                </select>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {state.userRole === 'admin' ? 'Full access' : 'Read-only access'}
                </p>
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {state.darkMode ? (
                <SunIcon className="h-5 w-5 text-yellow-500" />
              ) : (
                <MoonIcon className="h-5 w-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

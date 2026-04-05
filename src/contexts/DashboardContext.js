import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { mockTransactions } from '../data/mockData.js';

const initialState = {
  transactions: mockTransactions,
  filters: {
    search: '',
    category: '',
    type: 'all',
    dateRange: {
      start: '',
      end: '',
    },
  },
  userRole: 'viewer',
  darkMode: false,
};

const dashboardReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [...state.transactions, action.payload] };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload.transaction } : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    case 'SET_USER_ROLE':
      return { ...state, userRole: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    default:
      return state;
  }
};

const DashboardContext = createContext(undefined);

export const DashboardProvider = ({ children }) => {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  useEffect(() => {
    // Apply dark mode to document with smooth transition
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  useEffect(() => {
    // Load saved state from localStorage
    const savedState = localStorage.getItem('finance-dashboard-state');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        dispatch({ type: 'SET_TRANSACTIONS', payload: parsed.transactions || mockTransactions });
        dispatch({ type: 'SET_USER_ROLE', payload: parsed.userRole || 'viewer' });
        if (parsed.darkMode) {
          dispatch({ type: 'TOGGLE_DARK_MODE' });
        }
      } catch (error) {
        console.error('Error loading saved state:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Save state to localStorage
    localStorage.setItem('finance-dashboard-state', JSON.stringify({
      transactions: state.transactions,
      userRole: state.userRole,
      darkMode: state.darkMode,
    }));
  }, [state.transactions, state.userRole, state.darkMode]);

  return (
    <DashboardContext.Provider value={{ state, dispatch }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

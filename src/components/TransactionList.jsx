import React, { useState } from 'react';
import { useDashboard } from '../contexts/DashboardContext.js';
import { formatDate, formatCurrency } from '../utils/formatters.js';
import TransactionForm from './TransactionForm.jsx';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  TrashIcon,
  PlusIcon,
  PencilIcon
} from '@heroicons/react/24/outline';

const TransactionList = () => {
  const { state, dispatch } = useDashboard();
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleFilterChange = (field, value) => {
    dispatch({
      type: 'SET_FILTERS',
      payload: { [field]: value },
    });
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = (id) => {
    if (state.userRole === 'admin') {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const sortedTransactions = [...state.transactions].sort((a, b) => {
    let comparison = 0;
    switch (sortBy) {
      case 'date':
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case 'amount':
        comparison = a.amount - b.amount;
        break;
      case 'category':
        comparison = a.category.localeCompare(b.category);
        break;
      default:
        comparison = 0;
        break;
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const filteredTransactions = sortedTransactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(state.filters.search.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(state.filters.search.toLowerCase());
    const matchesCategory = !state.filters.category || state.filters.category === 'all' || transaction.category === state.filters.category;
    const matchesType = state.filters.type === 'all' || transaction.type === state.filters.type;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const uniqueCategories = ['all', ...Array.from(new Set(state.transactions.map(t => t.category)))];

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Transactions
          </h3>
          {state.userRole === 'viewer' && (
            <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <span className="font-medium">👁 Viewer Mode:</span> You can only view transactions. Switch to Admin mode to manage transactions.
              </p>
            </div>
          )}
        </div>
        {state.userRole === 'admin' && (
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <PlusIcon className="h-4 w-4" />
            <span>Add Transaction</span>
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={state.filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            disabled={state.userRole === 'viewer'}
          />
        </div>

        <select
          value={state.filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:opacity-50"
          disabled={state.userRole === 'viewer'}
        >
          {uniqueCategories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>

        <select
          value={state.filters.type}
          onChange={(e) => handleFilterChange('type', e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:opacity-50"
          disabled={state.userRole === 'viewer'}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <div className="flex items-center space-x-2">
          <FunnelIcon className="h-4 w-4 text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {filteredTransactions.length} results
            {state.userRole === 'viewer' && ' (Read-only)'}
          </span>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-2">
                <button
                  onClick={() => state.userRole === 'admin' && handleSort('date')}
                  className={`flex items-center space-x-1 text-sm font-medium text-gray-700 dark:text-gray-300 ${
                    state.userRole === 'admin' ? 'hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer' : 'cursor-not-allowed opacity-50'
                  }`}
                  disabled={state.userRole === 'viewer'}
                >
                  <span>Date</span>
                  {sortBy === 'date' && (
                    sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                  )}
                </button>
              </th>
              <th className="text-left py-3 px-2">
                <button
                  onClick={() => state.userRole === 'admin' && handleSort('category')}
                  className={`flex items-center space-x-1 text-sm font-medium text-gray-700 dark:text-gray-300 ${
                    state.userRole === 'admin' ? 'hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer' : 'cursor-not-allowed opacity-50'
                  }`}
                  disabled={state.userRole === 'viewer'}
                >
                  <span>Category</span>
                  {sortBy === 'category' && (
                    sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                  )}
                </button>
              </th>
              <th className="text-left py-3 px-2">Description</th>
              <th className="text-left py-3 px-2">
                <button
                  onClick={() => state.userRole === 'admin' && handleSort('amount')}
                  className={`flex items-center space-x-1 text-sm font-medium text-gray-700 dark:text-gray-300 ${
                    state.userRole === 'admin' ? 'hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer' : 'cursor-not-allowed opacity-50'
                  }`}
                  disabled={state.userRole === 'viewer'}
                >
                  <span>Amount</span>
                  {sortBy === 'amount' && (
                    sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                  )}
                </button>
              </th>
              {state.userRole === 'admin' && (
                <th className="text-right py-3 px-2">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="py-3 px-2 text-sm text-gray-900 dark:text-gray-100">
                  {formatDate(transaction.date)}
                </td>
                <td className="py-3 px-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                    {transaction.category}
                  </span>
                </td>
                <td className="py-3 px-2 text-sm text-gray-900 dark:text-gray-100">
                  {transaction.description}
                </td>
                <td className="py-3 px-2">
                  <span className={`text-sm font-medium ${
                    transaction.type === 'income' 
                      ? 'text-success-600 dark:text-success-400' 
                      : 'text-danger-600 dark:text-danger-400'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </span>
                </td>
                {state.userRole === 'admin' && (
                  <td className="py-3 px-2 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleEditTransaction(transaction)}
                        className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteTransaction(transaction.id)}
                        className="p-1 text-gray-400 hover:text-danger-600 dark:hover:text-danger-400 transition-colors"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">
              No transactions found matching your criteria.
            </p>
          </div>
        )}

        {showForm && (
          <TransactionForm
            transaction={editingTransaction}
            onClose={handleCloseForm}
          />
        )}
      </div>
    </div>
  );
};

export default TransactionList;

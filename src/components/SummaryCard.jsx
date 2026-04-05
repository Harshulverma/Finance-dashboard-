import React from 'react';
import { 
  WalletIcon, 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  BanknotesIcon 
} from '@heroicons/react/24/outline';
import { formatCurrency, formatPercentage } from '../utils/formatters.js';

const SummaryCard = ({ 
  title, 
  amount, 
  change, 
  icon, 
  color 
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'balance':
        return <WalletIcon className="h-6 w-6" />;
      case 'income':
        return <ArrowTrendingUpIcon className="h-6 w-6" />;
      case 'expenses':
        return <ArrowTrendingDownIcon className="h-6 w-6" />;
      case 'growth':
        return <BanknotesIcon className="h-6 w-6" />;
      default:
        return <WalletIcon className="h-6 w-6" />;
    }
  };

  const getColorClasses = () => {
    switch (color) {
      case 'primary':
        return {
          bg: 'bg-primary-50 dark:bg-primary-900/20',
          text: 'text-primary-600 dark:text-primary-400',
          border: 'border-primary-200 dark:border-primary-800',
        };
      case 'success':
        return {
          bg: 'bg-success-50 dark:bg-success-900/20',
          text: 'text-success-600 dark:text-success-400',
          border: 'border-success-200 dark:border-success-800',
        };
      case 'danger':
        return {
          bg: 'bg-danger-50 dark:bg-danger-900/20',
          text: 'text-danger-600 dark:text-danger-400',
          border: 'border-danger-200 dark:border-danger-800',
        };
      case 'warning':
        return {
          bg: 'bg-warning-50 dark:bg-warning-900/20',
          text: 'text-warning-600 dark:text-warning-400',
          border: 'border-warning-200 dark:border-warning-800',
        };
      default:
        return {
          bg: 'bg-primary-50 dark:bg-primary-900/20',
          text: 'text-primary-600 dark:text-primary-400',
          border: 'border-primary-200 dark:border-primary-800',
        };
    }
  };

  const colors = getColorClasses();

  return (
    <div className={`card p-6 border-l-4 ${colors.border} ${colors.bg} animate-fade-in`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
            {formatCurrency(amount)}
          </p>
          {change !== undefined && (
            <div className="flex items-center mt-2">
              <span className={`text-sm font-medium ${
                change >= 0 ? 'text-success-600 dark:text-success-400' : 'text-danger-600 dark:text-danger-400'
              }`}>
                {change >= 0 ? '+' : ''}{formatPercentage(change)}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                from last month
              </span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${colors.bg} ${colors.text}`}>
          {getIcon()}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;

import React from 'react';
import { useDashboard } from '../contexts/DashboardContext.js';
import { 
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BanknotesIcon,
  ExclamationTriangleIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { formatCurrency, formatPercentage } from '../utils/formatters.js';
import { useDashboardData } from '../hooks/useDashboardData.js';

const Insights = () => {
  const { state } = useDashboard();
  const { 
    topSpendingCategory, 
    averageMonthlyExpenses, 
    savingsRate,
    financialSummary 
  } = useDashboardData();

  const insights = [
    {
      title: 'Top Spending Category',
      value: topSpendingCategory ? topSpendingCategory.category : 'N/A',
      subtitle: topSpendingCategory 
        ? `${formatCurrency(topSpendingCategory.amount)} (${formatPercentage(topSpendingCategory.percentage)})`
        : 'No data available',
      icon: ChartBarIcon,
      color: 'warning',
      trend: null,
    },
    {
      title: 'Average Monthly Expenses',
      value: formatCurrency(averageMonthlyExpenses),
      subtitle: 'Based on last 6 months',
      icon: ArrowTrendingDownIcon,
      color: 'danger',
      trend: null,
    },
    {
      title: 'Savings Rate',
      value: formatPercentage(savingsRate),
      subtitle: savingsRate > 20 ? 'Excellent!' : savingsRate > 10 ? 'Good' : 'Needs improvement',
      icon: BanknotesIcon,
      color: savingsRate > 20 ? 'success' : savingsRate > 10 ? 'warning' : 'danger',
      trend: savingsRate > 20 ? 'up' : savingsRate > 10 ? 'stable' : 'down',
    },
    {
      title: 'Financial Health',
      value: financialSummary.totalBalance > 0 ? 'Positive' : 'Negative',
      subtitle: `Current balance: ${formatCurrency(financialSummary.totalBalance)}`,
      icon: financialSummary.totalBalance > 0 ? ArrowTrendingUpIcon : ExclamationTriangleIcon,
      color: financialSummary.totalBalance > 0 ? 'success' : 'danger',
      trend: financialSummary.monthlyGrowth > 0 ? 'up' : financialSummary.monthlyGrowth < 0 ? 'down' : 'stable',
    },
  ];

  const getColorClasses = (color) => {
    switch (color) {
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

  const getTrendIcon = (trend) => {
    if (!trend) return null;
    switch (trend) {
      case 'up':
        return <ArrowTrendingUpIcon className="h-4 w-4 text-success-500" />;
      case 'down':
        return <ArrowTrendingDownIcon className="h-4 w-4 text-danger-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Financial Insights
        </h3>
        {state.userRole === 'viewer' && (
          <div className="p-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <span className="font-medium">👁 Viewer Mode:</span> Insights are based on current data only.
            </p>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => {
          const colors = getColorClasses(insight.color);
          const Icon = insight.icon;
          
          return (
            <div
              key={index}
              className={`p-4 rounded-lg border ${colors.border} ${colors.bg} animate-slide-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {insight.title}
                    </h4>
                    {getTrendIcon(insight.trend)}
                  </div>
                  <p className={`text-lg font-semibold ${colors.text} mt-1`}>
                    {insight.value}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {insight.subtitle}
                  </p>
                </div>
                <div className={`p-2 rounded-lg ${colors.bg} ${colors.text}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Insights */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
            <ChartBarIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100">
              Monthly Comparison
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              Your monthly growth rate is {formatPercentage(financialSummary.monthlyGrowth)}.
              {financialSummary.monthlyGrowth > 10 
                ? ' Great job on increasing your savings!' 
                : financialSummary.monthlyGrowth < -10 
                ? ' Consider reviewing your expenses to improve your financial health.'
                : ' Your finances are stable.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;

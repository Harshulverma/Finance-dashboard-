import React from 'react';
import { useDashboard } from '../contexts/DashboardContext.js';
import { useDashboardData } from '../hooks/useDashboardData.js';
import SummaryCard from './SummaryCard.jsx';
import BalanceTrendChart from './BalanceTrendChart.jsx';
import SpendingBreakdownChart from './SpendingBreakdownChart.jsx';
import TransactionList from './TransactionList.jsx';
import Insights from './Insights.jsx';

const Dashboard = () => {
  const { state } = useDashboard();
  const { financialSummary, categorySpending, monthlyData } = useDashboardData();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            title="Total Balance"
            amount={financialSummary.totalBalance}
            change={financialSummary.monthlyGrowth}
            icon="balance"
            color={financialSummary.totalBalance >= 0 ? 'success' : 'danger'}
          />
          <SummaryCard
            title="Total Income"
            amount={financialSummary.totalIncome}
            icon="income"
            color="success"
          />
          <SummaryCard
            title="Total Expenses"
            amount={financialSummary.totalExpenses}
            icon="expenses"
            color="danger"
          />
          <SummaryCard
            title="Monthly Growth"
            amount={Math.abs(financialSummary.monthlyGrowth * financialSummary.totalIncome / 100)}
            change={financialSummary.monthlyGrowth}
            icon="growth"
            color={financialSummary.monthlyGrowth >= 0 ? 'success' : 'danger'}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BalanceTrendChart data={monthlyData} darkMode={state.darkMode} />
          <SpendingBreakdownChart data={categorySpending} darkMode={state.darkMode} />
        </div>

        {/* Insights and Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Insights />
          </div>
          <div className="lg:col-span-2">
            <TransactionList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import { useMemo } from 'react';
import { useDashboard } from '../contexts/DashboardContext.js';
import { 
  calculateFinancialSummary, 
  calculateCategorySpending, 
  calculateMonthlyData,
  filterTransactions 
} from '../utils/calculations.js';

export const useDashboardData = () => {
  const { state } = useDashboard();

  const financialSummary = useMemo(() => 
    calculateFinancialSummary(state.transactions), 
    [state.transactions]
  );

  const categorySpending = useMemo(() => 
    calculateCategorySpending(state.transactions), 
    [state.transactions]
  );

  const monthlyData = useMemo(() => 
    calculateMonthlyData(state.transactions), 
    [state.transactions]
  );

  const filteredTransactions = useMemo(() => 
    filterTransactions(state.transactions, state.filters), 
    [state.transactions, state.filters]
  );

  const topSpendingCategory = useMemo(() => {
    if (categorySpending.length === 0) return null;
    return categorySpending[0];
  }, [categorySpending]);

  const averageMonthlyExpenses = useMemo(() => {
    if (monthlyData.length === 0) return 0;
    const totalExpenses = monthlyData.reduce((sum, month) => sum + month.expenses, 0);
    return totalExpenses / monthlyData.length;
  }, [monthlyData]);

  const savingsRate = useMemo(() => {
    if (financialSummary.totalIncome === 0) return 0;
    return ((financialSummary.totalIncome - financialSummary.totalExpenses) / financialSummary.totalIncome) * 100;
  }, [financialSummary]);

  return {
    financialSummary,
    categorySpending,
    monthlyData,
    filteredTransactions,
    topSpendingCategory,
    averageMonthlyExpenses,
    savingsRate,
  };
};

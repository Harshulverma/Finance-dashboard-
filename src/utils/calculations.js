import { getMonthName } from './formatters.js';

export const calculateFinancialSummary = (transactions) => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalBalance = totalIncome - totalExpenses;
  
  // Calculate monthly growth (simplified - comparing current month to previous)
  const currentMonth = new Date().toISOString().slice(0, 7);
  const previousMonth = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 7);
  
  const currentMonthBalance = transactions
    .filter(t => t.date.startsWith(currentMonth))
    .reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0);
  
  const previousMonthBalance = transactions
    .filter(t => t.date.startsWith(previousMonth))
    .reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0);
  
  const monthlyGrowth = previousMonthBalance !== 0 
    ? ((currentMonthBalance - previousMonthBalance) / Math.abs(previousMonthBalance)) * 100
    : 0;
  
  return {
    totalBalance,
    totalIncome,
    totalExpenses,
    monthlyGrowth,
  };
};

export const calculateCategorySpending = (transactions) => {
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
  
  const totalExpenses = Object.values(expensesByCategory).reduce((sum, amount) => sum + amount, 0);
  
  const colors = [
    '#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6',
    '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1'
  ];
  
  return Object.entries(expensesByCategory)
    .map(([category, amount], index) => ({
      category,
      amount,
      percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      color: colors[index % colors.length],
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const calculateMonthlyData = (transactions) => {
  const monthlyData = transactions.reduce((acc, t) => {
    const month = getMonthName(t.date);
    if (!acc[month]) {
      acc[month] = { income: 0, expenses: 0 };
    }
    
    if (t.type === 'income') {
      acc[month].income += t.amount;
    } else {
      acc[month].expenses += t.amount;
    }
    
    return acc;
  }, {});

  return Object.entries(monthlyData)
    .map(([month, data]) => ({
      month,
      income: data.income,
      expenses: data.expenses,
      balance: data.income - data.expenses,
    }))
    .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime())
    .slice(-6); // Last 6 months
};

export const filterTransactions = (
  transactions,
  filters
) => {
  return transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(filters.search.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(filters.search.toLowerCase());
    const matchesCategory = !filters.category || filters.category === 'all' || transaction.category === filters.category;
    const matchesType = filters.type === 'all' || transaction.type === filters.type;
    
    return matchesSearch && matchesCategory && matchesType;
  });
};

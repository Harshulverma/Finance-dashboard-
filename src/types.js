// Type definitions for JavaScript (using JSDoc for documentation)

/**
 * @typedef {Object} Transaction
 * @property {string} id - Unique identifier
 * @property {string} date - Date string (YYYY-MM-DD)
 * @property {number} amount - Transaction amount
 * @property {string} category - Transaction category
 * @property {string} description - Transaction description
 * @property {'income'|'expense'} type - Transaction type
 */

/**
 * @typedef {Object} CategorySpending
 * @property {string} category - Category name
 * @property {number} amount - Total amount spent
 * @property {number} percentage - Percentage of total spending
 * @property {string} color - Hex color code
 */

/**
 * @typedef {Object} MonthlyData
 * @property {string} month - Month name
 * @property {number} income - Total income for month
 * @property {number} expenses - Total expenses for month
 * @property {number} balance - Net balance for month
 */

/**
 * @typedef {Object} FinancialSummary
 * @property {number} totalBalance - Current total balance
 * @property {number} totalIncome - Total income
 * @property {number} totalExpenses - Total expenses
 * @property {number} monthlyGrowth - Monthly growth percentage
 */

/**
 * @typedef {Object} FilterState
 * @property {string} search - Search query
 * @property {string} category - Selected category filter
 * @property {'all'|'income'|'expense'} type - Transaction type filter
 * @property {Object} dateRange - Date range filter
 * @property {string} dateRange.start - Start date
 * @property {string} dateRange.end - End date
 */

/**
 * @typedef {'viewer'|'admin'} UserRole - User role types
 */

/**
 * @typedef {Object} DashboardState
 * @property {Transaction[]} transactions - Array of transactions
 * @property {FilterState} filters - Current filter state
 * @property {UserRole} userRole - Current user role
 * @property {boolean} darkMode - Dark mode toggle state
 */

export {};

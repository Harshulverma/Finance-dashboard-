# Finance Dashboard

A modern, interactive finance dashboard built with React and JavaScript. This application provides users with a comprehensive view of their financial data, including transaction management, spending analytics, and role-based access control.

## 🚀 Features

### Core Features
- **Dashboard Overview**: Summary cards showing total balance, income, expenses, and monthly growth
- **Interactive Charts**: Balance trend visualization and spending breakdown charts
- **Transaction Management**: Full CRUD operations with filtering and sorting capabilities
- **Role-Based UI**: Viewer and Admin roles with different permission levels
- **Financial Insights**: Automated analysis of spending patterns and financial health
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Advanced Features
- **State Persistence**: Data saved to localStorage
- **Real-time Filtering**: Search, filter by category and transaction type
- **Sorting Options**: Sort transactions by date, amount, or category
- **Animated Transitions**: Smooth animations and micro-interactions
- **Data Visualization**: Chart.js integration for beautiful charts

## 🛠️ Technology Stack

- **Frontend**: React 18 with JavaScript (ES6+)
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Chart.js with react-chartjs-2
- **Icons**: Heroicons
- **State Management**: React Context API with useReducer
- **Build Tool**: Create React App
- **Date Handling**: date-fns
- **Documentation**: JSDoc for code documentation

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.jsx    # Main dashboard layout
│   ├── Header.jsx       # Header with role switcher and dark mode
│   ├── SummaryCard.jsx  # Financial summary cards
│   ├── BalanceTrendChart.jsx    # Line chart for balance trends
│   ├── SpendingBreakdownChart.jsx # Doughnut chart for spending
│   ├── TransactionList.jsx       # Transaction table with CRUD
│   └── Insights.jsx     # Financial insights section
├── contexts/           # React Context providers
│   └── DashboardContext.js
├── hooks/              # Custom React hooks
│   └── useDashboardData.js
├── types/              # JSDoc type definitions
│   └── index.js
├── utils/              # Utility functions
│   ├── formatters.js   # Currency, date, percentage formatters
│   └── calculations.js # Financial calculations
├── data/               # Mock data
│   └── mockData.js
└── App.js             # Main application component
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd finance-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

## 📖 Usage

### Role-Based Access Control

The application simulates two user roles:

- **Viewer**: Can only view data and use filters
- **Admin**: Can add, edit, and delete transactions

Switch between roles using the dropdown in the header.

### Dashboard Features

1. **Summary Cards**: Display key financial metrics with trend indicators
2. **Balance Trend Chart**: Shows income, expenses, and balance over time
3. **Spending Breakdown**: Visual representation of spending by category
4. **Transaction List**: Full transaction management with filtering and sorting
5. **Financial Insights**: Automated analysis and recommendations

### Transaction Management

As an Admin user, you can:
- Add new transactions
- Edit existing transactions
- Delete transactions
- Filter by search, category, or type
- Sort by date, amount, or category

### Dark Mode

Toggle between light and dark themes using the moon/sun icon in the header. Your preference is saved to localStorage.

## 🎨 Design System

The application uses a custom design system with:

- **Color Palette**: Primary, success, danger, and warning color schemes
- **Typography**: System fonts with responsive sizing
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Animations**: Custom animations for fade-in, slide-up, and scale-in effects
- **Components**: Reusable card, button, and form components

## 📊 Data Structure

### Transaction Object
```javascript
{
  id: string,
  date: string,           // YYYY-MM-DD format
  amount: number,
  category: string,
  description: string,
  type: 'income' | 'expense'
}
```

### Financial Summary Object
```javascript
{
  totalBalance: number,
  totalIncome: number,
  totalExpenses: number,
  monthlyGrowth: number
}
```

### JSDoc Documentation
The project uses JSDoc for type documentation and IntelliSense support in modern editors.

## 🔧 Customization

### Adding New Categories

Edit `src/data/mockData.js` to add new transaction categories:

```javascript
export const categories = [
  'Salary',
  'Freelance',
  // Add your new categories here
];
```

### Modifying Color Scheme

Update the color palette in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      success: { /* your colors */ },
      // Add more color schemes
    }
  }
}
```

## 🚀 Build and Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deployment

The application can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

## 🧪 Testing

```bash
npm test
```

Launches the test runner in interactive watch mode.

## 📈 Performance

The application is optimized for performance with:
- Lazy loading of components
- Efficient state management
- Optimized chart rendering
- Minimal bundle size

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The UI library
- [Tailwind CSS](https://tailwindcss.com/) - The CSS framework
- [Chart.js](https://www.chartjs.org/) - The charting library
- [Heroicons](https://heroicons.com/) - The icon library

## 📞 Support

If you have any questions or feedback, please open an issue on the GitHub repository.

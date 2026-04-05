import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { formatCurrency, formatPercentage } from '../utils/formatters.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const SpendingBreakdownChart = ({ data, darkMode }) => {
  const chartData = {
    labels: data.map(item => item.category),
    datasets: [
      {
        data: data.map(item => item.amount),
        backgroundColor: data.map(item => item.color),
        borderWidth: 2,
        borderColor: darkMode ? '#1f2937' : '#ffffff',
        hoverBackgroundColor: data.map(item => item.color),
        hoverBorderColor: darkMode ? '#1f2937' : '#ffffff',
        hoverBorderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: darkMode ? '#ffffff' : '#374151',
          padding: 15,
          usePointStyle: true,
          generateLabels: function(chart) {
            const dataset = chart.data;
            if (dataset.labels.length && dataset.datasets.length) {
              return dataset.labels.map((label, i) => {
                const dataValue = dataset.datasets[0].data[i];
                const total = dataset.datasets[0].data.reduce((sum, val) => sum + val, 0);
                const percentage = ((dataValue / total) * 100).toFixed(1);
                
                return {
                  text: `${label}: ${percentage}%`,
                  fillStyle: dataset.datasets[0].backgroundColor[i],
                  strokeStyle: darkMode ? '#1f2937' : '#374151',
                  lineWidth: dataset.datasets[0].borderWidth,
                  hidden: false,
                  index: i,
                };
              });
            }
            return [];
          },
        },
      },
      tooltip: {
        backgroundColor: darkMode ? '#1f2937' : '#ffffff',
        titleColor: darkMode ? '#e5e7eb' : '#374151',
        bodyColor: darkMode ? '#e5e7eb' : '#374151',
        borderColor: darkMode ? '#4b5563' : '#e5e7eb',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((sum, val) => sum + val, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            
            return [
              `${label}`,
              `Amount: ${formatCurrency(value)}`,
              `Percentage: ${percentage}%`,
            ];
          },
        },
      },
    },
    cutout: '60%',
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Spending Breakdown
      </h3>
      <div className="h-80">
        <Doughnut data={chartData} options={options} />
      </div>
      {data.length > 0 && (
        <div className="mt-4 space-y-2">
          {data.slice(0, 3).map((item, index) => (
            <div key={item.category} className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-gray-600 dark:text-white">
                  {item.category}
                </span>
              </div>
              <div className="text-right">
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatCurrency(item.amount)}
                </span>
                <span className="text-gray-500 dark:text-gray-400 ml-2">
                  {formatPercentage(item.percentage)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SpendingBreakdownChart;

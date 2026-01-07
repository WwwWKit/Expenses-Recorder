import { useMemo } from 'react';
import type { Expense } from './AddExpenseSheet';

interface StatisticsProps {
  expenses: Expense[];
  selectedMonth: Date;
  onCategoryClick: (category: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: 'bg-orange-500',
  Transport: 'bg-blue-500',
  Shopping: 'bg-purple-500',
  Entertainment: 'bg-pink-500',
  Bills: 'bg-red-500',
  Other: 'bg-gray-500',
};

const CATEGORY_ICONS: Record<string, string> = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛍️',
  Entertainment: '🎬',
  Bills: '📄',
  Other: '📦',
};

export function Statistics({ expenses, onCategoryClick }: StatisticsProps) {
  const categoryData = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    // Category breakdown
    const categoryTotals = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-5 border border-gray-200 shadow-lg">
      <h3 className="font-bold text-lg mb-5 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Spending by Category</h3>
      
      {categoryData.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No expenses for this month
        </p>
      ) : (
        <div className="space-y-4">
          {categoryData.map(({ category, amount, percentage }) => (
            <button
              key={category}
              onClick={() => onCategoryClick(category)}
              className="w-full text-left hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 rounded-xl p-3 -m-3 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${CATEGORY_COLORS[category]} flex items-center justify-center shadow-lg`}>
                    <span className="text-xl">{CATEGORY_ICONS[category]}</span>
                  </div>
                  <span className="text-sm font-semibold">{category}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">RM{amount.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground font-medium">{percentage.toFixed(1)}%</p>
                </div>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                <div 
                  className={`h-full ${CATEGORY_COLORS[category]} transition-all duration-700 ease-out shadow-sm`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
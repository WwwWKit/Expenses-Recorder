import { useMemo } from 'react';
import type { Expense } from './AddExpenseSheet';

interface StatisticsProps {
  expenses: Expense[];
  selectedMonth: Date;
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

export function Statistics({ expenses }: StatisticsProps) {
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
    <div className="bg-card rounded-2xl p-4 border border-border">
      <h3 className="font-semibold mb-4">Spending by Category</h3>
      
      {categoryData.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No expenses for this month
        </p>
      ) : (
        <div className="space-y-4">
          {categoryData.map(({ category, amount, percentage }) => (
            <div key={category}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{CATEGORY_ICONS[category]}</span>
                  <span className="text-sm font-medium">{category}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">RM{amount.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</p>
                </div>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${CATEGORY_COLORS[category]} transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
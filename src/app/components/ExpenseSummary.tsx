import { TrendingUp, DollarSign } from 'lucide-react';
import type { Expense } from './AddExpenseSheet';

interface ExpenseSummaryProps {
  expenses: Expense[];
  selectedMonth: Date;
}

export function ExpenseSummary({ expenses, selectedMonth }: ExpenseSummaryProps) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Calculate category breakdown
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);
  
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  const monthName = selectedMonth.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="space-y-3 mb-4">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold">Expenses</h1>
        <span className="text-xs sm:text-sm text-muted-foreground">{monthName}</span>
      </div>
      {/* Total Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-4 sm:p-6 text-primary-foreground shadow-lg">
        {/* Star decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-4 right-6 text-white/20 text-2xl">✦</div>
          <div className="absolute top-12 right-16 text-white/15 text-xl">✦</div>
          <div className="absolute bottom-8 left-8 text-white/10 text-3xl">✦</div>
          <div className="absolute top-8 left-12 text-white/15 text-lg">✦</div>
          <div className="absolute bottom-4 right-12 text-white/20 text-xl">✦</div>
          <div className="absolute top-1/2 right-1/4 text-white/10 text-sm">✦</div>
        </div>
        
        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-xs sm:text-sm opacity-90">Total Expenses</span>
          </div>
          <p className="text-3xl sm:text-4xl mb-1">RM{total.toFixed(2)}</p>
          <p className="text-xs sm:text-sm opacity-75">{expenses.length} transactions</p>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-card rounded-2xl p-3 sm:p-4 border border-border">
          <span className="text-xs text-muted-foreground block mb-1">Top Category</span>
          <p className="text-xl sm:text-2xl">{topCategory ? topCategory[0] : '-'}</p>
          {topCategory && (
            <p className="text-xs text-muted-foreground">RM{topCategory[1].toFixed(2)}</p>
          )}
        </div>
        
        <div className="bg-card rounded-2xl p-3 sm:p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Avg/Day</span>
          </div>
          <p className="text-xl sm:text-2xl">RM{expenses.length > 0 ? (total / new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1, 0).getDate()).toFixed(2) : '0.00'}</p>
        </div>
      </div>
    </div>
  );
}
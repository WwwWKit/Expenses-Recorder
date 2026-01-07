import { TrendingUp, DollarSign } from 'lucide-react';
import type { Expense } from './AddExpenseSheet';

interface ExpenseSummaryProps {
  expenses: Expense[];
  selectedMonth: Date;
  onCategoryClick: (category: string) => void;
}

export function ExpenseSummary({ expenses, selectedMonth, onCategoryClick }: ExpenseSummaryProps) {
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
        <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Expenses</h1>
        <span className="text-xs sm:text-sm text-muted-foreground font-medium">{monthName}</span>
      </div>
      {/* Total Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-5 sm:p-6 text-white shadow-xl shadow-indigo-500/30 transform transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-500/40">
        {/* Animated star decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-4 right-6 text-white/20 text-2xl animate-pulse">✦</div>
          <div className="absolute top-12 right-16 text-white/15 text-xl animate-pulse delay-100">✦</div>
          <div className="absolute bottom-8 left-8 text-white/10 text-3xl animate-pulse delay-200">✦</div>
          <div className="absolute top-8 left-12 text-white/15 text-lg animate-pulse delay-300">✦</div>
          <div className="absolute bottom-4 right-12 text-white/20 text-xl animate-pulse delay-150">✦</div>
          <div className="absolute top-1/2 right-1/4 text-white/10 text-sm animate-pulse delay-75">✦</div>
        </div>
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
        
        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm">
              <DollarSign className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <span className="text-xs sm:text-sm font-medium opacity-90">Total Expenses</span>
          </div>
          <p className="text-4xl sm:text-5xl font-bold mb-1 tracking-tight">RM{total.toFixed(2)}</p>
          <p className="text-xs sm:text-sm opacity-80 font-medium">{expenses.length} transactions this month</p>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => topCategory && onCategoryClick(topCategory[0])}
          disabled={!topCategory}
          className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-200 text-left hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100 transform transition-all hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100 disabled:hover:border-gray-200 disabled:hover:shadow-none disabled:cursor-default group"
        >
          <span className="text-xs text-muted-foreground block mb-2 font-medium">Top Category</span>
          <p className="text-xl sm:text-2xl font-bold mb-1 group-hover:text-indigo-600 transition-colors">{topCategory ? topCategory[0] : '-'}</p>
          {topCategory && (
            <p className="text-xs text-muted-foreground font-medium">RM{topCategory[1].toFixed(2)}</p>
          )}
        </button>
        
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1 bg-indigo-100 rounded-lg">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-indigo-600" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Avg/Day</span>
          </div>
          <p className="text-xl sm:text-2xl font-bold">RM{expenses.length > 0 ? (total / new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1, 0).getDate()).toFixed(2) : '0.00'}</p>
        </div>
      </div>
    </div>
  );
}
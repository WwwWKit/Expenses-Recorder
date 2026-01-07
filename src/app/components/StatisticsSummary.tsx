import { useMemo } from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import type { Expense } from './AddExpenseSheet';

interface StatisticsSummaryProps {
  expenses: Expense[];
  allExpenses: Expense[];
  selectedMonth: Date;
}

export function StatisticsSummary({ expenses, allExpenses, selectedMonth }: StatisticsSummaryProps) {
  const stats = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    // Calculate average per transaction
    const avgPerTransaction = expenses.length > 0 ? total / expenses.length : 0;
    
    // Calculate trend vs previous month
    const prevMonth = new Date(selectedMonth);
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    
    const prevMonthExpenses = allExpenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === prevMonth.getMonth() &&
             expenseDate.getFullYear() === prevMonth.getFullYear();
    });
    
    const prevMonthTotal = prevMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const trend = prevMonthTotal > 0 ? ((total - prevMonthTotal) / prevMonthTotal) * 100 : 0;
    
    return {
      total,
      avgPerTransaction,
      trend,
    };
  }, [expenses, allExpenses, selectedMonth]);

  const monthName = selectedMonth.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="space-y-3 mb-4">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Statistics</h1>
        <span className="text-xs sm:text-sm text-muted-foreground font-medium">{monthName}</span>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1 bg-indigo-100 rounded-lg">
              <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-indigo-600" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Total Spent</span>
          </div>
          <p className="text-xl sm:text-2xl font-bold">RM{stats.total.toFixed(2)}</p>
        </div>

        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-1 rounded-lg ${stats.trend >= 0 ? 'bg-red-100' : 'bg-green-100'}`}>
              {stats.trend >= 0 ? (
                <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-red-600" />
              ) : (
                <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
              )}
            </div>
            <span className="text-xs text-muted-foreground font-medium">vs Last Month</span>
          </div>
          <p className={`text-xl sm:text-2xl font-bold ${stats.trend >= 0 ? 'text-red-600' : 'text-green-600'}`}>
            {stats.trend >= 0 ? '+' : ''}{stats.trend.toFixed(1)}%
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-md">
        <span className="text-xs text-muted-foreground block mb-2 font-medium">Avg per Transaction</span>
        <p className="text-xl sm:text-2xl font-bold">RM{stats.avgPerTransaction.toFixed(2)}</p>
      </div>
    </div>
  );
}
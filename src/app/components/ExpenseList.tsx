import { Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import type { Expense } from './AddExpenseSheet';

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

const categoryEmojis: Record<string, string> = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛍️',
  Entertainment: '🎬',
  Bills: '💡',
  Other: '📌',
};

const categoryColors: Record<string, string> = {
  Food: 'bg-orange-500',
  Transport: 'bg-blue-500',
  Shopping: 'bg-pink-500',
  Entertainment: 'bg-purple-500',
  Bills: 'bg-yellow-500',
  Other: 'bg-gray-500',
};

export function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  const groupedExpenses = expenses.reduce((acc, expense) => {
    const date = new Date(expense.date);
    const dateKey = date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
    
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(expense);
    return acc;
  }, {} as Record<string, Expense[]>);

  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-6xl mb-4">💸</div>
        <h3 className="mb-2">No expenses yet</h3>
        <p className="text-muted-foreground text-sm">
          Tap the + button to add your first expense
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {Object.entries(groupedExpenses).map(([date, dateExpenses]) => (
        <div key={date} className="space-y-3">
          <h3 className="text-xs sm:text-sm text-muted-foreground px-1">{date}</h3>
          <div className="space-y-2">
            {dateExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center gap-2 sm:gap-3 bg-card rounded-2xl p-3 sm:p-4 border border-border shadow-sm"
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${categoryColors[expense.category]} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-xl sm:text-2xl">{categoryEmojis[expense.category]}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm sm:text-base">{expense.description}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{expense.category}</p>
                </div>
                
                <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                  <p className="font-semibold text-sm sm:text-base whitespace-nowrap">RM{expense.amount.toFixed(2)}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteExpense(expense.id)}
                    className="h-7 w-7 sm:h-8 sm:w-8 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
import { useState, useEffect, useMemo } from 'react';
import { AddExpenseSheet, type Expense } from './components/AddExpenseSheet';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseSummary } from './components/ExpenseSummary';
import { StatisticsSummary } from './components/StatisticsSummary';
import { MonthFilter } from './components/MonthFilter';
import { BottomNav } from './components/BottomNav';
import { Statistics } from './components/Statistics';

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedMonth, setSelectedMonth] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState<'expenses' | 'statistics'>('expenses');

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  // Filter expenses by selected month
  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === selectedMonth.getMonth() &&
             expenseDate.getFullYear() === selectedMonth.getFullYear();
    });
  }, [expenses, selectedMonth]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-16 sm:pb-20">
      {activeTab === 'expenses' ? (
        <>
          {/* Sticky Header with Summary and Month Filter */}
          <div className="sticky top-0 z-20 bg-gray-50 pt-10 sm:pt-12 pb-2">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
              <ExpenseSummary expenses={filteredExpenses} selectedMonth={selectedMonth} />
              <MonthFilter selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-auto scrollbar-hide">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-6">
              <ExpenseList expenses={filteredExpenses} onDeleteExpense={handleDeleteExpense} />
            </div>
          </div>

          {/* Add Expense Button */}
          <AddExpenseSheet onAddExpense={handleAddExpense} />
        </>
      ) : (
        <>
          {/* Sticky Header with Summary and Month Filter */}
          <div className="sticky top-0 z-20 bg-gray-50 pt-10 sm:pt-12 pb-2">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
              <StatisticsSummary expenses={filteredExpenses} allExpenses={expenses} selectedMonth={selectedMonth} />
              <MonthFilter selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-auto scrollbar-hide">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-6">
              <Statistics expenses={filteredExpenses} selectedMonth={selectedMonth} />
            </div>
          </div>
        </>
      )}

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
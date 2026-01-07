import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface MonthFilterProps {
  selectedMonth: Date;
  onMonthChange: (month: Date) => void;
}

export function MonthFilter({ selectedMonth, onMonthChange }: MonthFilterProps) {
  const handlePrevMonth = () => {
    const newMonth = new Date(selectedMonth);
    newMonth.setMonth(newMonth.getMonth() - 1);
    onMonthChange(newMonth);
  };

  const handleNextMonth = () => {
    const newMonth = new Date(selectedMonth);
    newMonth.setMonth(newMonth.getMonth() + 1);
    onMonthChange(newMonth);
  };

  const monthName = selectedMonth.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  });

  const isCurrentMonth = () => {
    const today = new Date();
    return selectedMonth.getMonth() === today.getMonth() && 
           selectedMonth.getFullYear() === today.getFullYear();
  };

  return (
    <div className="flex items-center justify-between mb-4  p-3 ">
      <Button
        variant="ghost"
        size="icon"
        onClick={handlePrevMonth}
        className="h-8 w-8 sm:h-9 sm:w-9 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </Button>
      
      <h2 className="font-bold text-sm sm:text-base">{monthName}</h2>
      
      <Button
        variant="ghost"
        size="icon"
        onClick={handleNextMonth}
        disabled={isCurrentMonth()}
        className="h-8 w-8 sm:h-9 sm:w-9 hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-30 transition-colors"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </Button>
    </div>
  );
}
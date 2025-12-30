import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Plus } from 'lucide-react';

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface AddExpenseSheetProps {
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
}

const categories = [
  { name: 'Food', emoji: '🍔', color: 'bg-orange-500' },
  { name: 'Transport', emoji: '🚗', color: 'bg-blue-500' },
  { name: 'Shopping', emoji: '🛍️', color: 'bg-pink-500' },
  { name: 'Entertainment', emoji: '🎬', color: 'bg-purple-500' },
  { name: 'Bills', emoji: '💡', color: 'bg-yellow-500' },
  { name: 'Other', emoji: '📌', color: 'bg-gray-500' },
];

export function AddExpenseSheet({ onAddExpense }: AddExpenseSheetProps) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Food');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) return;

    onAddExpense({
      amount: parseFloat(amount),
      category: selectedCategory,
      description: description || selectedCategory,
      date: new Date(selectedDate).toISOString(),
    });

    // Reset form
    setAmount('');
    setDescription('');
    setSelectedCategory('Food');
    setSelectedDate(new Date().toISOString().split('T')[0]);
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button 
          size="lg"
          className="fixed bottom-[calc(env(safe-area-inset-bottom)+5rem)] sm:bottom-[calc(env(safe-area-inset-bottom)+6rem)] right-6 h-14 w-14 z-30 rounded-full shadow-lg"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl flex flex-col">
        <SheetHeader className="mb-4 flex-shrink-0">
          <SheetTitle>Add Expense</SheetTitle>
          <SheetDescription className="text-xs sm:text-sm">
            Record a new expense by entering the amount, selecting a category, and adding an optional description.
          </SheetDescription>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          <form onSubmit={handleSubmit} className="space-y-4" id="expense-form">
            {/* Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">RM</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-12 h-10 sm:h-12"
                  autoFocus
                />
              </div>
            </div>

            {/* Date Input */}
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="h-10 sm:h-12"
              />
            </div>

            {/* Category Selection */}
            <div className="space-y-2">
              <Label>Category</Label>
              <div className="grid grid-cols-3 gap-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => setSelectedCategory(category.name)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all ${
                      selectedCategory === category.name
                        ? 'border-primary bg-primary/10 scale-105'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <span className="text-2xl">{category.emoji}</span>
                    <span className="text-xs">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description Input */}
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Input
                id="description"
                placeholder="Add a note..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="h-10 sm:h-12"
              />
            </div>
          </form>
        </div>

        {/* Submit Button - Fixed at bottom */}
        <div className="flex-shrink-0 px-4 pb-4 pt-2 bg-background border-t">
          <Button 
            type="submit"
            form="expense-form"
            size="lg" 
            className="w-full h-11 sm:h-12"
            disabled={!amount || parseFloat(amount) <= 0}
          >
            Add Expense
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
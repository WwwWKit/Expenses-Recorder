import { ChartBar, Receipt } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'expenses' | 'statistics';
  onTabChange: (tab: 'expenses' | 'statistics') => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-30 safe-area-bottom">
      <div className="max-w-2xl mx-auto flex items-center justify-around h-16 sm:h-20 px-4 sm:px-6">
        <button
          onClick={() => onTabChange('expenses')}
          className={`flex flex-col items-center gap-1 flex-1 transition-colors ${
            activeTab === 'expenses' ? 'text-primary' : 'text-muted-foreground'
          }`}
        >
          <Receipt className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="text-xs font-medium">Expenses</span>
        </button>
        
        <button
          onClick={() => onTabChange('statistics')}
          className={`flex flex-col items-center gap-1 flex-1 transition-colors ${
            activeTab === 'statistics' ? 'text-primary' : 'text-muted-foreground'
          }`}
        >
          <ChartBar className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="text-xs font-medium">Statistics</span>
        </button>
      </div>
    </div>
  );
}
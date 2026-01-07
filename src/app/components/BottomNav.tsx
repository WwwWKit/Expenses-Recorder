import { ChartBar, Receipt } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'expenses' | 'statistics';
  onTabChange: (tab: 'expenses' | 'statistics') => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-200 z-30 safe-area-bottom shadow-2xl">
      <div className="max-w-2xl mx-auto flex items-center justify-around h-16 sm:h-20 px-4 sm:px-6">
        <button
          onClick={() => onTabChange('expenses')}
          className={`flex flex-col items-center gap-1 flex-1 transition-all transform active:scale-95 ${
            activeTab === 'expenses' ? 'text-indigo-600' : 'text-gray-400'
          }`}
        >
          <div className={`p-2 rounded-xl transition-all ${
            activeTab === 'expenses' ? 'bg-indigo-100' : ''
          }`}>
            <Receipt className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <span className={`text-xs font-semibold ${
            activeTab === 'expenses' ? 'text-indigo-600' : ''
          }`}>Expenses</span>
        </button>
        
        <button
          onClick={() => onTabChange('statistics')}
          className={`flex flex-col items-center gap-1 flex-1 transition-all transform active:scale-95 ${
            activeTab === 'statistics' ? 'text-indigo-600' : 'text-gray-400'
          }`}
        >
          <div className={`p-2 rounded-xl transition-all ${
            activeTab === 'statistics' ? 'bg-indigo-100' : ''
          }`}>
            <ChartBar className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <span className={`text-xs font-semibold ${
            activeTab === 'statistics' ? 'text-indigo-600' : ''
          }`}>Statistics</span>
        </button>
      </div>
    </div>
  );
}
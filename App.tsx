import React, { useState } from 'react';
import { AppView, WellData } from './types';
import UploadView from './components/UploadView';
import DashboardView from './components/DashboardView';
import { LayoutDashboard, FileUp, Settings, ChevronLeft } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.UPLOAD);
  const [activeWell, setActiveWell] = useState<WellData | null>(null);

  const handleUploadComplete = (data: WellData) => {
    setActiveWell(data);
    setView(AppView.DASHBOARD);
  };

  const handleReset = () => {
    setActiveWell(null);
    setView(AppView.UPLOAD);
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-16 md:w-20 bg-slate-900 flex flex-col items-center py-8 z-50 fixed h-full">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-8 shadow-lg shadow-blue-900/50">
           <span className="text-white font-bold text-xl">W</span>
        </div>
        
        <nav className="flex-1 space-y-4 w-full px-2">
            <button 
                onClick={handleReset}
                className={`w-full aspect-square flex flex-col items-center justify-center rounded-xl transition-all ${view === AppView.UPLOAD ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                title="Upload"
            >
                <FileUp size={24} />
            </button>
            <button 
                className={`w-full aspect-square flex flex-col items-center justify-center rounded-xl transition-all ${view === AppView.DASHBOARD ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                disabled={!activeWell}
                onClick={() => setView(AppView.DASHBOARD)}
                title="Dashboard"
            >
                <LayoutDashboard size={24} />
            </button>
        </nav>
        
        <button className="text-slate-600 hover:text-white p-3">
            <Settings size={24} />
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-16 md:ml-20">
         {/* Top Bar for Dashboard */}
         {view === AppView.DASHBOARD && (
            <div className="bg-white border-b border-slate-200 h-16 flex items-center px-6 sticky top-0 z-40">
                <button onClick={handleReset} className="mr-4 text-slate-400 hover:text-slate-700 flex items-center gap-1 text-sm font-medium">
                    <ChevronLeft size={16} /> Back to Upload
                </button>
                <div className="h-6 w-px bg-slate-200 mx-2"></div>
                <span className="text-slate-500 text-sm ml-2">Active Well: <span className="text-slate-900 font-semibold">{activeWell?.metadata.name || 'None'}</span></span>
            </div>
         )}

         {view === AppView.UPLOAD && (
            <UploadView onComplete={handleUploadComplete} />
         )}

         {view === AppView.DASHBOARD && activeWell && (
            <DashboardView wellData={activeWell} />
         )}
      </main>
    </div>
  );
};

export default App;

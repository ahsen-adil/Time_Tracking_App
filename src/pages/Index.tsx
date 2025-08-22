import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Timer } from '@/components/Timer';
import { Dashboard } from '@/components/Dashboard';
import { TimeEntries } from '@/components/TimeEntries';
import { ProjectManager } from '@/components/ProjectManager';

const Index = () => {
  const [activeView, setActiveView] = useState('timer');

  const renderContent = () => {
    switch (activeView) {
      case 'timer':
        return <Timer />;
      case 'dashboard':
        return <Dashboard />;
      case 'entries':
        return <TimeEntries />;
      case 'projects':
        return <ProjectManager />;
      default:
        return <Timer />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      
      <div className="lg:pl-64">
        <main className="p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;

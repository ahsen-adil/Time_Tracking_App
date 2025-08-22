import { useLocalStorage } from './useLocalStorage';
import { TimeEntry } from '@/types/timer';

export const useTimeEntries = () => {
  const [timeEntries, setTimeEntries] = useLocalStorage<TimeEntry[]>('timeEntries', []);

  const addTimeEntry = (entry: TimeEntry) => {
    setTimeEntries(prev => [entry, ...prev]);
  };

  const updateTimeEntry = (id: string, updates: Partial<Omit<TimeEntry, 'id' | 'createdAt'>>) => {
    setTimeEntries(prev => 
      prev.map(entry => 
        entry.id === id ? { ...entry, ...updates } : entry
      )
    );
  };

  const deleteTimeEntry = (id: string) => {
    setTimeEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const getEntriesByProject = (projectId: string) => {
    return timeEntries.filter(entry => entry.projectId === projectId);
  };

  const getEntriesByDateRange = (start: Date, end: Date) => {
    return timeEntries.filter(entry => {
      const entryDate = new Date(entry.startTime);
      return entryDate >= start && entryDate <= end;
    });
  };

  const getTotalDurationByProject = (projectId: string) => {
    return timeEntries
      .filter(entry => entry.projectId === projectId && !entry.isRunning)
      .reduce((total, entry) => total + entry.duration, 0);
  };

  return {
    timeEntries,
    addTimeEntry,
    updateTimeEntry,
    deleteTimeEntry,
    getEntriesByProject,
    getEntriesByDateRange,
    getTotalDurationByProject,
  };
};
export interface Project {
  id: string;
  name: string;
  color: string;
  createdAt: Date;
}

export interface TimeEntry {
  id: string;
  projectId: string;
  description: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in seconds
  isRunning: boolean;
  createdAt: Date;
}

export interface TimerState {
  isRunning: boolean;
  isPaused: boolean;
  startTime?: Date;
  totalDuration: number; // in seconds
  currentEntry?: TimeEntry;
}

export interface DashboardStats {
  totalTimeToday: number;
  totalTimeWeek: number;
  totalTimeMonth: number;
  topProjects: Array<{
    project: Project;
    duration: number;
  }>;
}
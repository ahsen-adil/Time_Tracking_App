import { useLocalStorage } from './useLocalStorage';
import { Project } from '@/types/timer';

const DEFAULT_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Development',
    color: '#22c55e',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Design',
    color: '#3b82f6',
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Meetings',
    color: '#f59e0b',
    createdAt: new Date(),
  },
];

export const useProjects = () => {
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', DEFAULT_PROJECTS);

  const addProject = (name: string, color: string) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name,
      color,
      createdAt: new Date(),
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  };

  const updateProject = (id: string, updates: Partial<Omit<Project, 'id' | 'createdAt'>>) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === id ? { ...project, ...updates } : project
      )
    );
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(project => project.id !== id));
  };

  const getProjectById = (id: string) => {
    return projects.find(project => project.id === id);
  };

  return {
    projects,
    addProject,
    updateProject,
    deleteProject,
    getProjectById,
  };
};
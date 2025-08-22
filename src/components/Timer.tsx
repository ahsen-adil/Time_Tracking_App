import { useState } from 'react';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useTimer } from '@/hooks/useTimer';
import { useProjects } from '@/hooks/useProjects';
import { useTimeEntries } from '@/hooks/useTimeEntries';
import { formatDuration } from '@/utils/timeUtils';

export const Timer = () => {
  const { timer, currentTime, startTimer, pauseTimer, resumeTimer, stopTimer, resetTimer } = useTimer();
  const { projects, getProjectById } = useProjects();
  const { addTimeEntry } = useTimeEntries();
  
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [description, setDescription] = useState('');

  const handleStart = () => {
    if (!selectedProjectId || !description.trim()) return;
    startTimer(selectedProjectId, description.trim());
  };

  const handleStop = () => {
    const finalEntry = stopTimer();
    if (finalEntry) {
      addTimeEntry(finalEntry);
    }
    setDescription('');
  };

  const currentProject = timer.currentEntry ? getProjectById(timer.currentEntry.projectId) : null;

  return (
    <Card className="p-6 bg-gradient-surface border-border shadow-card">
      <div className="space-y-4">
        {/* Timer Display */}
        <div className="text-center">
          <div className="text-4xl font-bold font-mono tracking-wider text-foreground mb-2">
            {formatDuration(currentTime)}
          </div>
          {timer.isRunning && currentProject && (
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: currentProject.color }}
              />
              <span>{currentProject.name}</span>
              <span>•</span>
              <span>{timer.currentEntry?.description}</span>
            </div>
          )}
        </div>

        {/* Controls */}
        {!timer.isRunning ? (
          <div className="space-y-3">
            <Select value={selectedProjectId} onValueChange={setSelectedProjectId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: project.color }}
                      />
                      {project.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Input
              placeholder="What are you working on?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && selectedProjectId && description.trim()) {
                  handleStart();
                }
              }}
            />
            
            <Button 
              onClick={handleStart} 
              disabled={!selectedProjectId || !description.trim()}
              className="w-full bg-gradient-primary hover:opacity-90 shadow-elegant"
              size="lg"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Timer
            </Button>
          </div>
        ) : (
          <div className="flex gap-2">
            {timer.isPaused ? (
              <Button 
                onClick={resumeTimer}
                className="flex-1 bg-timer-active hover:opacity-90"
                size="lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Resume
              </Button>
            ) : (
              <Button 
                onClick={pauseTimer}
                variant="secondary"
                className="flex-1"
                size="lg"
              >
                <Pause className="w-5 h-5 mr-2" />
                Pause
              </Button>
            )}
            
            <Button 
              onClick={handleStop}
              variant="destructive"
              size="lg"
            >
              <Square className="w-5 h-5 mr-2" />
              Stop
            </Button>
            
            <Button 
              onClick={resetTimer}
              variant="outline"
              size="lg"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};
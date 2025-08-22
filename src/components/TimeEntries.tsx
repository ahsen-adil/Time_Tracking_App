import { useState } from 'react';
import { Edit2, Trash2, Plus, Clock, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTimeEntries } from '@/hooks/useTimeEntries';
import { useProjects } from '@/hooks/useProjects';
import { formatDuration, exportToCSV } from '@/utils/timeUtils';
import { TimeEntry } from '@/types/timer';

export const TimeEntries = () => {
  const { timeEntries, addTimeEntry, updateTimeEntry, deleteTimeEntry } = useTimeEntries();
  const { projects, getProjectById } = useProjects();
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    projectId: '',
    description: '',
    startTime: '',
    endTime: '',
    date: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const startDateTime = new Date(`${formData.date}T${formData.startTime}`);
    const endDateTime = new Date(`${formData.date}T${formData.endTime}`);
    
    if (endDateTime <= startDateTime) {
      alert('End time must be after start time');
      return;
    }

    const duration = Math.floor((endDateTime.getTime() - startDateTime.getTime()) / 1000);

    const entryData: Omit<TimeEntry, 'id' | 'createdAt'> = {
      projectId: formData.projectId,
      description: formData.description,
      startTime: startDateTime,
      endTime: endDateTime,
      duration,
      isRunning: false,
    };

    if (editingEntry) {
      updateTimeEntry(editingEntry, entryData);
    } else {
      const newEntry: TimeEntry = {
        ...entryData,
        id: crypto.randomUUID(),
        createdAt: new Date(),
      };
      addTimeEntry(newEntry);
    }

    setIsDialogOpen(false);
    setEditingEntry(null);
    setFormData({
      projectId: '',
      description: '',
      startTime: '',
      endTime: '',
      date: new Date().toISOString().split('T')[0],
    });
  };

  const handleEdit = (entry: TimeEntry) => {
    setEditingEntry(entry.id);
    const startDate = new Date(entry.startTime);
    const endDate = entry.endTime ? new Date(entry.endTime) : new Date();
    
    setFormData({
      projectId: entry.projectId,
      description: entry.description,
      startTime: startDate.toTimeString().slice(0, 5),
      endTime: endDate.toTimeString().slice(0, 5),
      date: startDate.toISOString().split('T')[0],
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this time entry?')) {
      deleteTimeEntry(id);
    }
  };

  const handleExport = () => {
    const exportData = timeEntries
      .filter(entry => !entry.isRunning)
      .map(entry => {
        const project = getProjectById(entry.projectId);
        return {
          Project: project?.name || 'Unknown',
          Description: entry.description,
          Date: new Date(entry.startTime).toLocaleDateString(),
          'Start Time': new Date(entry.startTime).toLocaleTimeString(),
          'End Time': entry.endTime ? new Date(entry.endTime).toLocaleTimeString() : 'N/A',
          Duration: formatDuration(entry.duration),
          'Duration (Hours)': (entry.duration / 3600).toFixed(2),
        };
      });

    exportToCSV(exportData, `time-entries-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const nonRunningEntries = timeEntries.filter(entry => !entry.isRunning);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Time Entries
        </h2>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleExport}
            disabled={nonRunningEntries.length === 0}
          >
            <Download className="w-4 h-4 mr-1" />
            Export CSV
          </Button>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                size="sm" 
                className="bg-gradient-primary hover:opacity-90"
                onClick={() => {
                  setEditingEntry(null);
                  setFormData({
                    projectId: '',
                    description: '',
                    startTime: '',
                    endTime: '',
                    date: new Date().toISOString().split('T')[0],
                  });
                }}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Entry
              </Button>
            </DialogTrigger>
            
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingEntry ? 'Edit Time Entry' : 'Add Manual Time Entry'}
                </DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="project">Project</Label>
                  <Select value={formData.projectId} onValueChange={(value) => setFormData(prev => ({ ...prev, projectId: value }))}>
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
                </div>
                
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="What did you work on?"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => setFormData(prev => ({ ...prev, startTime: e.target.value }))}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="endTime">End Time</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => setFormData(prev => ({ ...prev, endTime: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="flex-1">
                    {editingEntry ? 'Update' : 'Add'} Entry
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="space-y-2">
        {nonRunningEntries.length === 0 ? (
          <Card className="p-8 text-center">
            <Clock className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No time entries yet. Start a timer or add a manual entry.</p>
          </Card>
        ) : (
          nonRunningEntries.map((entry) => {
            const project = getProjectById(entry.projectId);
            const startTime = new Date(entry.startTime);
            const endTime = entry.endTime ? new Date(entry.endTime) : null;
            
            return (
              <Card key={entry.id} className="p-4 hover:shadow-card transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: project?.color || '#6b7280' }}
                    />
                    <div>
                      <h3 className="font-medium">{entry.description}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{project?.name || 'Unknown Project'}</span>
                        <span>•</span>
                        <span>{startTime.toLocaleDateString()}</span>
                        <span>•</span>
                        <span>
                          {startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {' '}
                          {endTime ? endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Running'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-semibold">
                      {formatDuration(entry.duration)}
                    </span>
                    
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(entry)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(entry.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};
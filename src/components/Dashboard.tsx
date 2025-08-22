import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Clock, Calendar, TrendingUp, Target } from 'lucide-react';
import { useTimeEntries } from '@/hooks/useTimeEntries';
import { useProjects } from '@/hooks/useProjects';
import { formatDuration, formatDurationToHours, getStartOfDay, getStartOfWeek, getStartOfMonth } from '@/utils/timeUtils';

export const Dashboard = () => {
  const { timeEntries } = useTimeEntries();
  const { projects } = useProjects();

  const stats = useMemo(() => {
    const now = new Date();
    const today = getStartOfDay(now);
    const thisWeek = getStartOfWeek(now);
    const thisMonth = getStartOfMonth(now);

    const completedEntries = timeEntries.filter(entry => !entry.isRunning);

    const todayEntries = completedEntries.filter(entry => 
      new Date(entry.startTime) >= today
    );

    const weekEntries = completedEntries.filter(entry => 
      new Date(entry.startTime) >= thisWeek
    );

    const monthEntries = completedEntries.filter(entry => 
      new Date(entry.startTime) >= thisMonth
    );

    const totalTimeToday = todayEntries.reduce((sum, entry) => sum + entry.duration, 0);
    const totalTimeWeek = weekEntries.reduce((sum, entry) => sum + entry.duration, 0);
    const totalTimeMonth = monthEntries.reduce((sum, entry) => sum + entry.duration, 0);

    // Project time distribution
    const projectTimes = projects.map(project => {
      const projectEntries = completedEntries.filter(entry => entry.projectId === project.id);
      const totalTime = projectEntries.reduce((sum, entry) => sum + entry.duration, 0);
      return {
        name: project.name,
        value: totalTime,
        color: project.color,
        hours: totalTime / 3600,
      };
    }).filter(project => project.value > 0);

    // Daily activity for the past week
    const dailyActivity = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      const dayStart = getStartOfDay(date);
      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayEnd.getDate() + 1);

      const dayEntries = completedEntries.filter(entry => {
        const entryDate = new Date(entry.startTime);
        return entryDate >= dayStart && entryDate < dayEnd;
      });

      const totalHours = dayEntries.reduce((sum, entry) => sum + entry.duration, 0) / 3600;

      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        hours: Math.round(totalHours * 10) / 10,
        date: date.toISOString().split('T')[0],
      };
    });

    return {
      totalTimeToday,
      totalTimeWeek,
      totalTimeMonth,
      projectTimes,
      dailyActivity,
      totalEntries: completedEntries.length,
    };
  }, [timeEntries, projects]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <TrendingUp className="w-5 h-5" />
        Dashboard
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDurationToHours(stats.totalTimeToday)}</div>
            <p className="text-xs text-muted-foreground">
              {formatDuration(stats.totalTimeToday)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDurationToHours(stats.totalTimeWeek)}</div>
            <p className="text-xs text-muted-foreground">
              {formatDuration(stats.totalTimeWeek)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDurationToHours(stats.totalTimeMonth)}</div>
            <p className="text-xs text-muted-foreground">
              {formatDuration(stats.totalTimeMonth)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalEntries}</div>
            <p className="text-xs text-muted-foreground">
              Completed sessions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Activity (Past 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.dailyActivity}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  dataKey="day" 
                  className="text-xs fill-muted-foreground"
                />
                <YAxis 
                  className="text-xs fill-muted-foreground"
                  label={{ value: 'Hours', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  formatter={(value) => [`${value}h`, 'Hours']}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Bar 
                  dataKey="hours" 
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Project Time Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Time by Project</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.projectTimes.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={stats.projectTimes}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, hours }) => `${name}: ${hours.toFixed(1)}h`}
                  >
                    {stats.projectTimes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [formatDuration(value), 'Duration']}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                No project data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Project List */}
      {stats.projectTimes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Project Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.projectTimes
                .sort((a, b) => b.value - a.value)
                .map((project) => (
                  <div key={project.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: project.color }}
                      />
                      <span className="font-medium">{project.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-semibold">
                        {formatDuration(project.value)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {project.hours.toFixed(1)} hours
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
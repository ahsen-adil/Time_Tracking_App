import { useState, useEffect, useCallback } from 'react';
import { TimerState, TimeEntry } from '@/types/timer';
import { useLocalStorage } from './useLocalStorage';

export const useTimer = () => {
  const [timer, setTimer] = useLocalStorage<TimerState>('timer', {
    isRunning: false,
    isPaused: false,
    totalDuration: 0,
  });

  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (timer.isRunning && !timer.isPaused && timer.startTime) {
      interval = setInterval(() => {
        const now = new Date();
        const elapsed = Math.floor((now.getTime() - new Date(timer.startTime!).getTime()) / 1000);
        setCurrentTime(timer.totalDuration + elapsed);
      }, 1000);
    } else {
      setCurrentTime(timer.totalDuration);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer.isRunning, timer.isPaused, timer.startTime, timer.totalDuration]);

  const startTimer = useCallback((projectId: string, description: string) => {
    const now = new Date();
    setTimer({
      isRunning: true,
      isPaused: false,
      startTime: now,
      totalDuration: 0,
      currentEntry: {
        id: crypto.randomUUID(),
        projectId,
        description,
        startTime: now,
        duration: 0,
        isRunning: true,
        createdAt: now,
      },
    });
  }, [setTimer]);

  const pauseTimer = useCallback(() => {
    if (timer.isRunning && !timer.isPaused && timer.startTime) {
      const now = new Date();
      const elapsed = Math.floor((now.getTime() - new Date(timer.startTime).getTime()) / 1000);
      setTimer(prev => ({
        ...prev,
        isPaused: true,
        totalDuration: prev.totalDuration + elapsed,
        startTime: undefined,
      }));
    }
  }, [timer, setTimer]);

  const resumeTimer = useCallback(() => {
    if (timer.isRunning && timer.isPaused) {
      setTimer(prev => ({
        ...prev,
        isPaused: false,
        startTime: new Date(),
      }));
    }
  }, [timer, setTimer]);

  const stopTimer = useCallback(() => {
    let finalDuration = timer.totalDuration;
    
    if (timer.isRunning && !timer.isPaused && timer.startTime) {
      const now = new Date();
      const elapsed = Math.floor((now.getTime() - new Date(timer.startTime).getTime()) / 1000);
      finalDuration = timer.totalDuration + elapsed;
    }

    const finalEntry = timer.currentEntry ? {
      ...timer.currentEntry,
      endTime: new Date(),
      duration: finalDuration,
      isRunning: false,
    } : null;

    setTimer({
      isRunning: false,
      isPaused: false,
      totalDuration: 0,
    });

    return finalEntry;
  }, [timer, setTimer]);

  const resetTimer = useCallback(() => {
    setTimer({
      isRunning: false,
      isPaused: false,
      totalDuration: 0,
    });
  }, [setTimer]);

  return {
    timer,
    currentTime,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
    resetTimer,
  };
};
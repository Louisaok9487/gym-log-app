
import React, { useState, useMemo } from 'react';
import { type LogEntry as LogEntryType } from '../types';
import Calendar from './Calendar';
import DailyLog from './DailyLog';
import DailyStats from './DailyStats';
import { CalendarIcon } from './icons/CalendarIcon';

interface HistoryViewProps {
  log: LogEntryType[];
  isLoading: boolean;
  onDelete: (id: number) => void;
  deletingId: number | null;
}

const HistoryView: React.FC<HistoryViewProps> = ({ log, isLoading, onDelete, deletingId }) => {
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [sortKey, setSortKey] = useState<'created_at' | 'body_part'>('body_part');


  const workoutDates = useMemo(() => {
    // The dates from the DB are already in 'YYYY-MM-DD' format.
    return new Set(log.map(entry => entry.date));
  }, [log]);

  const sortedDailyLog = useMemo(() => {
    // Manually construct YYYY-MM-DD from the local date components
    // to prevent timezone shifts from .toISOString().
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const localDateString = `${year}-${month}-${day}`;

    const filtered = log.filter(entry => entry.date === localDateString);

    if (sortKey === 'body_part') {
      return [...filtered].sort((a, b) => {
        const partCompare = a.body_part.localeCompare(b.body_part);
        if (partCompare !== 0) return partCompare;
        // if same body part, sort by time created
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      });
    }

    // Default sort by time
    return filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [log, selectedDate, sortKey]);
  
  const handleMonthChange = (direction: 'next' | 'prev') => {
    setViewDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setDate(1); // Avoid issues with end of month
      newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };
  
  if (isLoading) {
    return (
      <div className="text-center py-10">
        <p className="text-medium-text">Loading your workout history...</p>
      </div>
    );
  }

  if (!isLoading && log.length === 0) {
    return (
       <div className="text-center py-10 px-6 bg-dark-surface rounded-xl border border-dark-border">
          <h3 className="text-lg font-semibold text-light-text">No Workout History</h3>
          <p className="text-medium-text mt-2">Click "Add New Exercise" to start logging your first workout!</p>
       </div>
    );
  }

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-3">
      <div className="flex items-center gap-3 mb-3">
        <CalendarIcon className="w-6 h-6 text-brand-secondary" />
        <h2 className="text-xl font-semibold text-light-text">Workout History</h2>
      </div>
      <Calendar
        viewDate={viewDate}
        selectedDate={selectedDate}
        onDateSelect={handleDateSelect}
        onMonthChange={handleMonthChange}
        workoutDates={workoutDates}
      />
      <div className="mt-3 pt-3 border-t border-dark-border">
          <div className="flex justify-between items-center mb-2">
             <h3 className="text-md font-semibold text-light-text">
                <span className="hidden sm:inline">Workout for </span>
                <span className="text-brand-primary">{selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</span>
             </h3>
             <select 
                value={sortKey} 
                onChange={e => setSortKey(e.target.value as 'created_at' | 'body_part')}
                className="bg-dark-card border border-dark-border text-light-text text-sm rounded-md p-1 focus:ring-brand-primary focus:border-brand-primary"
                aria-label="Sort exercises"
              >
               <option value="created_at">Sort by Time</option>
               <option value="body_part">Sort by Body Part</option>
             </select>
          </div>
          <DailyStats log={sortedDailyLog} />
          <DailyLog log={sortedDailyLog} onDelete={onDelete} deletingId={deletingId} />
      </div>
    </div>
  );
};

export default HistoryView;
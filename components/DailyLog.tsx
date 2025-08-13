
import React, { useMemo } from 'react';
import { type LogEntry as LogEntryType } from '../types';
import LogEntry from './LogEntry';
import { DumbbellIcon } from './icons/DumbbellIcon';

interface DailyLogProps {
  log: LogEntryType[];
  onDelete: (id: number) => void;
  deletingId: number | null;
}

const motivationalQuotes = [
    "The only bad workout is the one that didn't happen.",
    "Your body can stand almost anything. It's your mind that you have to convince.",
    "Success isn't always about greatness. It's about consistency. Consistent hard work leads to success.",
    "Don't limit your challenges. Challenge your limits.",
    "The pain you feel today will be the strength you feel tomorrow."
];

const DailyLog: React.FC<DailyLogProps> = ({ log, onDelete, deletingId }) => {
  
  // Memoize the quote so it doesn't change on every re-render of the parent.
  const randomQuote = useMemo(() => {
    return motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
  }, [log.length]); // Re-calculate only when the log for the day appears or disappears.

  if (log.length === 0) {
    return (
       <div className="text-center py-10 px-6 bg-dark-card rounded-lg border-2 border-dashed border-dark-border">
          <DumbbellIcon className="w-10 h-10 mx-auto text-medium-text" />
          <h3 className="mt-4 text-lg font-semibold text-light-text">Nothing Logged Yet</h3>
          <p className="text-medium-text mt-2 italic">"{randomQuote}"</p>
       </div>
    );
  }

  return (
    <div className="space-y-2">
      {log.map(entry => (
        <LogEntry 
          key={entry.id} 
          entry={entry} 
          onDelete={onDelete} 
          isDeleting={deletingId === entry.id}
        />
      ))}
    </div>
  );
};

export default DailyLog;

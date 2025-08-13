
import React, { useMemo } from 'react';
import { type LogEntry as LogEntryType, type BodyPart } from '../types';
import { BODY_PART_COLORS, BODY_PARTS } from '../constants';

interface DailyStatsProps {
  log: LogEntryType[];
}

const DailyStats: React.FC<DailyStatsProps> = ({ log }) => {
  const { stats } = useMemo(() => {
    if (log.length === 0) {
      return { stats: [] };
    }

    const totalEntries = log.length;

    const counts = log.reduce((acc, entry) => {
      acc[entry.body_part] = (acc[entry.body_part] || 0) + 1;
      return acc;
    }, {} as Record<BodyPart, number>);

    const stats = BODY_PARTS
      .filter(part => counts[part] > 0)
      .map(part => ({
        name: part,
        count: counts[part],
        percentage: Math.round((counts[part] / totalEntries) * 100),
        colors: BODY_PART_COLORS[part],
      }))
      .sort((a, b) => b.percentage - a.percentage);

    return { stats };
  }, [log]);

  if (log.length === 0) {
    return null; // Don't show anything if there's no log for the day
  }

  return (
    <div className="mb-3 p-3 bg-dark-card rounded-lg border border-dark-border">
      <h4 className="text-sm font-semibold text-light-text mb-3">Daily Summary</h4>
      
      <div>
        <h5 className="text-sm font-semibold text-light-text mb-2">Body Part Focus</h5>
        <div className="space-y-2">
            {stats.map(stat => (
            <div key={stat.name}>
                <div className="flex justify-between items-center mb-1">
                <span className={`text-sm font-medium ${stat.colors.text}`}>{stat.name}</span>
                <span className="text-sm font-mono text-medium-text">{stat.percentage}%</span>
                </div>
                <div className="w-full bg-dark-bg rounded-full h-1.5">
                <div 
                    className={`${stat.colors.border.replace('border-', 'bg-')} h-1.5 rounded-full transition-all duration-500`}
                    style={{ width: `${stat.percentage}%` }}
                ></div>
                </div>
            </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default DailyStats;

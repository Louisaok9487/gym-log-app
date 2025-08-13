
import React from 'react';
import { type LogEntry as LogEntryType, type BodyPart } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { BODY_PART_COLORS } from '../constants';
import { ArmIcon } from './icons/ArmIcon';
import { LegIcon } from './icons/LegIcon';
import { ChestIcon } from './icons/ChestIcon';
import { BackIcon } from './icons/BackIcon';
import { ShoulderIcon } from './icons/ShoulderIcon';
import { CoreIcon } from './icons/CoreIcon';

interface LogEntryProps {
  entry: LogEntryType;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

const BodyPartIcons: Record<BodyPart, React.FC<React.SVGProps<SVGSVGElement>>> = {
  'Arms': ArmIcon,
  'Legs': LegIcon,
  'Chest': ChestIcon,
  'Back': BackIcon,
  'Shoulders': ShoulderIcon,
  'Core': CoreIcon,
};


const LogEntry: React.FC<LogEntryProps> = ({ entry, onDelete, isDeleting }) => {
  const colors = BODY_PART_COLORS[entry.body_part] || { bg: 'bg-dark-card', border: 'border-dark-border', text: 'text-light-text' };
  const IconComponent = BodyPartIcons[entry.body_part];

  return (
    <div className={`bg-dark-card p-2 rounded-lg border-l-4 ${colors.border} flex items-center justify-between gap-2`}>
      <div className="flex items-center gap-3 min-w-0">
        <div className={`p-2 ${colors.bg} rounded-full flex-shrink-0`}>
            {IconComponent ? <IconComponent className={`w-5 h-5 ${colors.text}`} /> : null}
        </div>
        <div className="min-w-0">
          <p className="font-bold text-md text-light-text truncate">{entry.exercise_name}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <p className={`text-xs font-semibold ${colors.text} px-2 py-0.5 ${colors.bg} rounded-full`}>{entry.body_part}</p>
            <p className="text-sm text-medium-text">
                {entry.weight} kg
            </p>
          </div>
        </div>
      </div>
      
      <button 
          onClick={() => onDelete(entry.id)} 
          className="p-2 text-medium-text hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          aria-label="Delete entry"
          disabled={isDeleting}
      >
          {isDeleting ? <SpinnerIcon className="w-5 h-5 animate-spin" /> : <TrashIcon className="w-5 h-5" />}
      </button>
    </div>
  );
};

export default LogEntry;

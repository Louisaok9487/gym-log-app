
import React from 'react';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface CalendarProps {
  viewDate: Date;
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  onMonthChange: (direction: 'next' | 'prev') => void;
  workoutDates: Set<string>;
}

const Calendar: React.FC<CalendarProps> = ({ viewDate, selectedDate, onDateSelect, onMonthChange, workoutDates }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const calendarDays = [];

  // Add padding for days from the previous month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(<div key={`pad-start-${i}`} className="p-2"></div>);
  }

  // Add days of the current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    
    // Manually construct YYYY-MM-DD from local components to prevent timezone shifts.
    const localDateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    
    const isSelected = selectedDate.getFullYear() === date.getFullYear() && selectedDate.getMonth() === date.getMonth() && selectedDate.getDate() === date.getDate();
    const isToday = today.getTime() === date.getTime();
    const hasWorkout = workoutDates.has(localDateString);

    let buttonClass = "w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-200 relative";
    if (isSelected) {
        buttonClass += " bg-brand-primary text-dark-bg font-bold shadow-lg";
    } else if(isToday) {
        buttonClass += " border-2 border-brand-secondary text-light-text";
    } else {
        buttonClass += " hover:bg-dark-card text-light-text";
    }

    calendarDays.push(
      <div key={day} className="flex justify-center items-center">
        <button onClick={() => onDateSelect(date)} className={buttonClass} aria-label={`Select day ${day}`}>
            {day}
            {hasWorkout && !isSelected && <span className="absolute bottom-1 w-1.5 h-1.5 bg-brand-primary rounded-full"></span>}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-dark-card p-3 rounded-lg border border-dark-border">
      <div className="flex justify-between items-center mb-3">
        <button onClick={() => onMonthChange('prev')} className="p-2 rounded-full hover:bg-dark-surface" aria-label="Previous month">
          <ChevronLeftIcon className="w-5 h-5 text-medium-text" />
        </button>
        <h3 className="font-semibold text-lg text-light-text">
          {viewDate.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        <button onClick={() => onMonthChange('next')} className="p-2 rounded-full hover:bg-dark-surface" aria-label="Next month">
          <ChevronRightIcon className="w-5 h-5 text-medium-text" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {weekdays.map(day => <div key={day} className="text-xs font-bold text-medium-text">{day}</div>)}
        {calendarDays}
      </div>
    </div>
  );
};

export default Calendar;

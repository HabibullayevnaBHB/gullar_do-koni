import React from 'react';
import { Event } from '../../types';
interface DayCellProps {
  day: number | null;
  month: number;
  year: number;
  events: Event[];
  isToday: boolean;
  isSelected: boolean;
  onClick: () => void;
}
export function DayCell({
  day,
  events,
  isToday,
  isSelected,
  onClick
}: DayCellProps) {
  if (!day) return <div className="h-24 sm:h-32 bg-gray-50/50 border border-gray-100" />;
  return <div onClick={onClick} className={`h-24 sm:h-32 border border-gray-100 p-2 cursor-pointer transition-colors hover:bg-gray-50 flex flex-col ${isSelected ? 'bg-blue-50 ring-2 ring-inset ring-blue-500' : 'bg-white'}`}>
      <div className="flex justify-between items-start">
        <span className={`text-sm font-medium h-7 w-7 flex items-center justify-center rounded-full ${isToday ? 'bg-blue-600 text-white' : 'text-gray-700'}`}>
          {day}
        </span>
        {events.length > 0 && <span className="text-xs font-medium text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded-full">
            {events.length}
          </span>}
      </div>

      <div className="mt-2 space-y-1 overflow-y-auto custom-scrollbar flex-1">
        {events.slice(0, 3).map(event => <div key={event.id} className="text-xs truncate px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100" title={event.title}>
            {event.time} {event.title}
          </div>)}
        {events.length > 3 && <div className="text-xs text-gray-500 pl-1">
            + yana {events.length - 3} ta
          </div>}
      </div>
    </div>;
}
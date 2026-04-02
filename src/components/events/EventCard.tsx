import React from 'react';
import { Clock, Calendar as CalendarIcon, Edit2, Trash2 } from 'lucide-react';
import { Event } from '../../types';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
interface EventCardProps {
  event: Event;
  onDelete: (id: string) => void;
}
export function EventCard({
  event,
  onDelete
}: EventCardProps) {
  // Calculate if event is soon (within 24 hours)
  const isSoon = () => {
    const eventDate = new Date(`${event.date}T${event.time}`);
    const now = new Date();
    const diff = eventDate.getTime() - now.getTime();
    return diff > 0 && diff < 24 * 60 * 60 * 1000;
  };
  return <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-5 transition-all hover:shadow-md ${isSoon() ? 'border-l-4 border-l-blue-500' : ''}`}>
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {event.title}
          </h3>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1.5">
              <CalendarIcon className="h-4 w-4" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{event.time}</span>
            </div>
          </div>

          {event.description && <p className="text-gray-600 text-sm line-clamp-2 mb-4">
              {event.description}
            </p>}
        </div>

        <div className="flex gap-2 shrink-0">
          <Link to={`/edit-event/${event.id}`}>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label="Tahrirlash">
              <Edit2 className="h-4 w-4 text-blue-600" />
            </Button>
          </Link>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-red-50" onClick={() => onDelete(event.id)} aria-label="O'chirish">
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      </div>
    </div>;
}
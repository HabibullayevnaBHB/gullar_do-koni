import React from 'react';
import { Event } from '../../types';
import { EventCard } from './EventCard';
import { CalendarX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
interface EventListProps {
  events: Event[];
  onDelete: (id: string) => void;
  title?: string;
  emptyMessage?: string;
}
export function EventList({
  events,
  onDelete,
  title = 'Barcha tadbirlar',
  emptyMessage = "Hozircha tadbirlar yo'q"
}: EventListProps) {
  if (events.length === 0) {
    return <div className="text-center py-12 bg-white rounded-xl border border-gray-200 border-dashed">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-4">
          <CalendarX className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">
          {emptyMessage}
        </h3>
        <p className="text-gray-500 mb-6">
          Yangi tadbir qo'shish orqali boshlang
        </p>
        <Link to="/add-event">
          <Button>Tadbir qo'shish</Button>
        </Link>
      </div>;
  }
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
          {events.length} ta
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {events.map(event => <EventCard key={event.id} event={event} onDelete={onDelete} />)}
      </div>
    </div>;
}
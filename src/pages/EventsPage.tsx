import React, { useState } from 'react';
import { useEvents } from '../hooks/useEvents';
import { EventList } from '../components/events/EventList';
import { Input } from '../components/ui/Input';
import { Search } from 'lucide-react';
export function EventsPage() {
  const {
    events,
    deleteEvent
  } = useEvents();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredEvents = events.filter(event => event.title.toLowerCase().includes(searchTerm.toLowerCase()) || event.description.toLowerCase().includes(searchTerm.toLowerCase())).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Barcha tadbirlar</h1>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Qidirish..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
      </div>

      <EventList events={filteredEvents} onDelete={deleteEvent} title={searchTerm ? 'Qidiruv natijalari' : "Tadbirlar ro'yxati"} />
    </div>;
}
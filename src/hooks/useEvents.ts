import { useLocalStorage } from './useLocalStorage';
import { Event, EventFormData } from '../types';
export function useEvents() {
  const [events, setEvents] = useLocalStorage<Event[]>('calendar_events', []);
  const addEvent = (data: EventFormData) => {
    const newEvent: Event = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  };
  const updateEvent = (id: string, data: EventFormData) => {
    setEvents(prev => prev.map(event => event.id === id ? {
      ...event,
      ...data
    } : event));
  };
  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };
  const getEvent = (id: string) => {
    return events.find(event => event.id === id);
  };
  const getEventsByDate = (date: string) => {
    return events.filter(event => event.date === date);
  };
  const getUpcomingEvents = (limit = 5) => {
    const today = new Date().toISOString().split('T')[0];
    return events.filter(event => event.date >= today).sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    }).slice(0, limit);
  };
  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    getEvent,
    getEventsByDate,
    getUpcomingEvents
  };
}
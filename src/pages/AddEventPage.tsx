import React from 'react';
import { EventForm } from '../components/events/EventForm';
import { useEvents } from '../hooks/useEvents';
export function AddEventPage() {
  const {
    addEvent
  } = useEvents();
  return <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Yangi tadbir</h1>
        <p className="text-gray-500">Tadbir ma'lumotlarini kiriting</p>
      </div>
      <EventForm onSubmit={addEvent} />
    </div>;
}
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EventForm } from '../components/events/EventForm';
import { useEvents } from '../hooks/useEvents';
export function EditEventPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const {
    getEvent,
    updateEvent
  } = useEvents();
  const event = id ? getEvent(id) : undefined;
  if (!event) {
    return <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900">
          Tadbir topilmadi
        </h2>
        <button onClick={() => navigate('/events')} className="text-blue-600 hover:underline mt-2">
          Ortga qaytish
        </button>
      </div>;
  }
  return <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Tadbirni tahrirlash
        </h1>
        <p className="text-gray-500">Ma'lumotlarni o'zgartirish</p>
      </div>
      <EventForm initialData={event} onSubmit={data => updateEvent(event.id, data)} isEditing />
    </div>;
}
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MONTHS_UZ, WEEKDAYS_UZ } from '../../types';
import { useEvents } from '../../hooks/useEvents';
import { DayCell } from './DayCell';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { EventCard } from '../events/EventCard';
export function MonthView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const {
    getEventsByDate,
    deleteEvent
  } = useEvents();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  // Adjust for Monday start (0 = Sunday, 1 = Monday, etc.)
  // If firstDayOfMonth is 0 (Sunday), it should be 6 (7th slot). If 1 (Monday), it should be 0.
  const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  const today = new Date();
  const isToday = (d: number) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  const handleDayClick = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(dateStr);
  };
  const selectedEvents = selectedDate ? getEventsByDate(selectedDate) : [];
  return <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Calendar Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">
          {MONTHS_UZ[month]} {year}
        </h2>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setCurrentDate(new Date())}>
            Bugun
          </Button>
          <Button variant="secondary" size="sm" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {WEEKDAYS_UZ.map(day => <div key={day} className="py-2 text-center text-sm font-medium text-gray-600">
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{day.slice(0, 3)}</span>
          </div>)}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7">
        {Array.from({
        length: startOffset
      }).map((_, i) => <DayCell key={`empty-${i}`} day={null} month={month} year={year} events={[]} isToday={false} isSelected={false} onClick={() => {}} />)}
        {Array.from({
        length: daysInMonth
      }).map((_, i) => {
        const day = i + 1;
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const events = getEventsByDate(dateStr);
        return <DayCell key={day} day={day} month={month} year={year} events={events} isToday={isToday(day)} isSelected={selectedDate === dateStr} onClick={() => handleDayClick(day)} />;
      })}
      </div>

      {/* Selected Date Modal */}
      <Modal isOpen={!!selectedDate} onClose={() => setSelectedDate(null)} title={selectedDate ? `${selectedDate} dagi tadbirlar` : ''}>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto">
          {selectedEvents.length === 0 ? <p className="text-center text-gray-500 py-8">
              Bu kunda tadbirlar yo'q
            </p> : selectedEvents.map(event => <EventCard key={event.id} event={event} onDelete={id => {
          deleteEvent(id);
          if (selectedEvents.length === 1) setSelectedDate(null);
        }} />)}
          <div className="pt-4 border-t border-gray-100">
            <Button className="w-full" onClick={() => {
            // Navigate to add event with pre-filled date would be nice here
            // For now just close
            setSelectedDate(null);
          }}>
              Yopish
            </Button>
          </div>
        </div>
      </Modal>
    </div>;
}
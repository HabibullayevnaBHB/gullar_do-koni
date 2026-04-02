import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X } from 'lucide-react';
import { EventFormData } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
interface EventFormProps {
  initialData?: EventFormData;
  onSubmit: (data: EventFormData) => void;
  isEditing?: boolean;
}
export function EventForm({
  initialData,
  onSubmit,
  isEditing = false
}: EventFormProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<EventFormData>(initialData || {
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:00',
    description: '',
    reminder: true
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    navigate('/events');
  };
  return <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-2xl mx-auto">
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? 'Tadbirni tahrirlash' : "Yangi tadbir qo'shish"}
          </h2>
          <Button type="button" variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <Input label="Tadbir nomi" value={formData.title} onChange={e => setFormData({
        ...formData,
        title: e.target.value
      })} placeholder="Masalan: Jamoa yig'ilishi" required />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input type="date" label="Sana" value={formData.date} onChange={e => setFormData({
          ...formData,
          date: e.target.value
        })} required />
          <Input type="time" label="Vaqt" value={formData.time} onChange={e => setFormData({
          ...formData,
          time: e.target.value
        })} required />
        </div>

        <Textarea label="Tavsif" value={formData.description} onChange={e => setFormData({
        ...formData,
        description: e.target.value
      })} placeholder="Tadbir haqida qisqacha ma'lumot..." rows={4} />

        <div className="flex items-center gap-2">
          <input type="checkbox" id="reminder" checked={formData.reminder} onChange={e => setFormData({
          ...formData,
          reminder: e.target.checked
        })} className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
          <label htmlFor="reminder" className="text-sm text-gray-700">
            Eslatma yoqish
          </label>
        </div>

        <div className="flex gap-4 pt-4 border-t border-gray-100">
          <Button type="submit" className="flex-1" leftIcon={<Save className="h-4 w-4" />}>
            {isEditing ? 'Yangilash' : 'Saqlash'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
            Bekor qilish
          </Button>
        </div>
      </div>
    </form>;
}
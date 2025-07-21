// src/components/Content/ScheduleModal.tsx
import React, { useState } from 'react';
import { Calendar, Instagram } from 'lucide-react';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (date: Date) => void;
  contentTitle: string;
  isInstagramOnly?: boolean;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  isOpen,
  onClose,
  onSchedule,
  contentTitle,
  isInstagramOnly = false
}) => {
  const [date, setDate] = useState<Date>(new Date());
  const [time, setTime] = useState<string>('12:00');

  if (!isOpen) return null;

  const handleSchedule = () => {
    const [hours, minutes] = time.split(':').map(Number);
    const scheduledDate = new Date(date);
    scheduledDate.setHours(hours, minutes);
    onSchedule(scheduledDate);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Programar Publicación
          </h3>
          
          <p className="text-gray-600 mb-4">
            <span className="font-medium">Contenido:</span> {contentTitle}
          </p>
          
          {isInstagramOnly && (
            <div className="flex items-center bg-pink-50 text-pink-800 px-3 py-2 rounded-lg mb-4">
              <Instagram className="h-5 w-5 mr-2" />
              <span>Publicará solo en Instagram</span>
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha
              </label>
              <input
                type="date"
                value={date.toISOString().split('T')[0]}
                onChange={(e) => setDate(new Date(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded-lg"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hora (24h)
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
          
          <div className="mt-6 flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Cancelar
            </button>
            <button
              onClick={handleSchedule}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Programar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
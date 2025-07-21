import React from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export const ContentCalendar: React.FC = () => {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  const days = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }
  
  const scheduledDays = [3, 7, 12, 15, 19, 23, 28]; // Mock scheduled days
  
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center">
          <Calendar className="h-5 w-5 mr-2" />
          Content Calendar
        </h3>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm font-medium text-gray-700">
            {monthNames[currentMonth]} {currentYear}
          </span>
          <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="p-2 text-gray-500 font-medium">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => (
          <div
            key={index}
            className={`
              p-2 h-10 flex items-center justify-center rounded-lg transition-colors
              ${day === null ? '' : 
                day === today.getDate() ? 'bg-purple-100 text-purple-600 font-bold' :
                scheduledDays.includes(day) ? 'bg-green-100 text-green-600 font-medium' :
                'hover:bg-gray-100 text-gray-700'
              }
            `}
          >
            {day}
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-gray-600">Today</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-600">Scheduled</span>
          </div>
        </div>
        <button className="text-purple-600 hover:text-purple-700 font-medium">
          View Schedule
        </button>
      </div>
    </div>
  );
};
import React from 'react';
import { ContentCalendar } from '../../components/ClientDashboard/ContentCalendar';

 const CalendarDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
    
          <h1 className="text-3xl font-bold text-gray-900">Calendario</h1>
          <p className="text-gray-600 mt-1">Adninistra los horarios de tu contenido</p>
        </div>
         

      <div className="">
        <ContentCalendar/>
        
      </div>

     
    </div>
  );
};

export default CalendarDashboard;
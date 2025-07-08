import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  color: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  color 
}) => {
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p className={`text-sm mt-1 ${color}`}>{change}</p>
        </div>
        <div className={`p-3 rounded-xl ${color === 'text-green-600' ? 'bg-green-100' : color === 'text-blue-600' ? 'bg-blue-100' : 'bg-purple-100'}`}>
          <Icon className={`h-6 w-6 ${color === 'text-green-600' ? 'text-green-600' : color === 'text-blue-600' ? 'text-blue-600' : 'text-purple-600'}`} />
        </div>
      </div>
    </div>
  );
};
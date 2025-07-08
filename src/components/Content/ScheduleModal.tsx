import React, { useState } from 'react';
import { X, Calendar, Clock, Instagram, Facebook, Linkedin } from 'lucide-react';
import DatePicker from 'react-datepicker';
import { useForm } from 'react-hook-form';
import { useSocialStore } from '../../stores/socialStore';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (date: Date, platforms: string[]) => void;
  contentTitle: string;
}

interface ScheduleFormData {
  date: Date;
  time: string;
  platforms: string[];
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  isOpen,
  onClose,
  onSchedule,
  contentTitle
}) => {
  const { accounts } = useSocialStore();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const { register, handleSubmit, formState: { errors } } = useForm<ScheduleFormData>();

  if (!isOpen) return null;

  const connectedAccounts = accounts.filter(acc => acc.isConnected);

  const handlePlatformToggle = (platform: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform) 
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const onSubmit = (data: ScheduleFormData) => {
    if (selectedPlatforms.length === 0) {
      alert('Please select at least one platform');
      return;
    }
    
    // Combine date and time
    const [hours, minutes] = data.time.split(':');
    const scheduledDate = new Date(selectedDate);
    scheduledDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    onSchedule(scheduledDate, selectedPlatforms);
    onClose();
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return <Instagram className="h-5 w-5" />;
      case 'facebook': return <Facebook className="h-5 w-5" />;
      case 'linkedin': return <Linkedin className="h-5 w-5" />;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Schedule Post</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="mb-6">
          <h3 className="font-medium text-gray-900 mb-2">{contentTitle}</h3>
          <p className="text-sm text-gray-500">Choose when and where to publish this content</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Date
              </label>
              <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date!)}
                minDate={new Date()}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                dateFormat="MMM d, yyyy"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="h-4 w-4 inline mr-1" />
                Time
              </label>
              <input
                type="time"
                {...register('time', { required: 'Time is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                defaultValue="09:00"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Platforms
            </label>
            <div className="space-y-2">
              {connectedAccounts.map((account) => (
                <label
                  key={account.platform}
                  className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(account.platform)}
                    onChange={() => handlePlatformToggle(account.platform)}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <div className="flex items-center space-x-2">
                    {getPlatformIcon(account.platform)}
                    <span className="font-medium capitalize">{account.platform}</span>
                    <span className="text-sm text-gray-500">@{account.username}</span>
                  </div>
                </label>
              ))}
            </div>
            {connectedAccounts.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">
                No connected accounts. Connect your social media accounts first.
              </p>
            )}
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={connectedAccounts.length === 0}
              className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50"
            >
              Schedule Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
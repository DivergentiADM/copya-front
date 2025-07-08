import React, { useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { useContentStore } from '../stores/contentStore';
import { ContentCard } from '../components/Content/ContentCard';
import { ScheduleModal } from '../components/Content/ScheduleModal';

export const ContentGenerator: React.FC = () => {
  const { ideas, loading, generateIdeas, publishNow, schedulePost } = useContentStore();
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [selectedContentId, setSelectedContentId] = useState('');
  const [selectedContentTitle, setSelectedContentTitle] = useState('');

  const handleSchedule = (id: string) => {
    const content = ideas.find(idea => idea.id === id);
    if (content) {
      setSelectedContentId(id);
      setSelectedContentTitle(content.title);
      setIsScheduleModalOpen(true);
    }
  };

  const handleModalSchedule = async (date: Date, platforms: string[]) => {
    await schedulePost(selectedContentId, date, platforms);
    setIsScheduleModalOpen(false);
    setSelectedContentId('');
    setSelectedContentTitle('');
  };

  const handlePublishNow = async (id: string) => {
    // Mock platforms for demo
    const mockPlatforms = ['instagram', 'facebook', 'linkedin'];
    await publishNow(id, mockPlatforms);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Ideas</h1>
          <p className="text-gray-600 mt-1">AI-generated content ideas tailored to your business.</p>
        </div>
        <button
          onClick={generateIdeas}
          disabled={loading}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50"
        >
          <Sparkles className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Generating...' : 'Generate Ideas'}</span>
        </button>
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Sparkles className="h-8 w-8 text-white animate-spin" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Generating Content Ideas</h3>
          <p className="text-gray-500">Our AI is creating personalized content for your business...</p>
        </div>
      )}

      {ideas.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Content Ideas Yet</h3>
          <p className="text-gray-500 mb-6">Generate AI-powered content ideas to get started.</p>
          <button
            onClick={generateIdeas}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
          >
            Generate Ideas
          </button>
        </div>
      )}

      {ideas.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ideas.map((idea) => (
            <ContentCard
              key={idea.id}
              idea={idea}
              onSchedule={handleSchedule}
              onPublishNow={handlePublishNow}
            />
          ))}
        </div>
      )}

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSchedule={handleModalSchedule}
        contentTitle={selectedContentTitle}
      />
    </div>
  );
};
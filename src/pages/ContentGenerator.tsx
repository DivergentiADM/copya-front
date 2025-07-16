// src/components/ContentIdeasDashboard.tsx
import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ContentCard } from '../components/Content/ContentCard';
import { ScheduleModal } from '../components/Content/ScheduleModal';
import { contentAPI } from '../services/api';
import type { ContentIdea, ScheduledPost } from '../types';

export const ContentIdeasDashboard: React.FC = () => {
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [provider, setProvider] = useState<'openai' | 'claude' | 'gemini'>('openai');
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [selectedContentId, setSelectedContentId] = useState<string>('');
  const [selectedContentTitle, setSelectedContentTitle] = useState<string>('');

  // Fetch existing ideas on mount
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const response = await contentAPI.getIdeas();
        setIdeas(response.data.ideas || []);
      } catch (err) {
        console.error('Error fetching ideas:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await contentAPI.generateIdeas(provider);
      setIdeas(response.data.ideas || []);
    } catch (err) {
      console.error('Error generating ideas:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePublishNow = async (id: string) => {
    setLoading(true);
    try {
      // You might pull platforms from the idea itself
      const platforms = ideas.find(i => i.id === id)?.platforms || ['instagram'];
      await contentAPI.publishNow(id, platforms);
      // Optionally remove or update the idea from UI
    } catch (err) {
      console.error('Error publishing now:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSchedule = (id: string) => {
    const idea = ideas.find(i => i.id === id);
    if (idea) {
      setSelectedContentId(id);
      setSelectedContentTitle(idea.title);
      setIsScheduleModalOpen(true);
    }
  };

  const handleModalSchedule = async (date: Date, platforms: string[]) => {
    setLoading(true);
    try {
      await contentAPI.schedulePost(selectedContentId, date, platforms);
      // Optionally update UI to show scheduled state
    } catch (err) {
      console.error('Error scheduling post:', err);
    } finally {
      setLoading(false);
      setIsScheduleModalOpen(false);
      setSelectedContentId('');
      setSelectedContentTitle('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Provider Selector + Generate Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Content Ideas</h1>
            <p className="text-gray-600 mt-1">
              AI-generated content ideas tailored to your business.
            </p>
          </div>
          <select
            value={provider}
            onChange={e => setProvider(e.target.value as any)}
            className="border border-gray-300 rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring focus:border-blue-300"
          >
            <option value="openai">OpenAI</option>
            <option value="claude">Claude</option>
            <option value="gemini">Gemini</option>
          </select>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50"
        >
          <Sparkles className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Generating...' : 'Generate Ideas'}</span>
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Sparkles className="h-8 w-8 text-white animate-spin" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Processing...
          </h3>
        </div>
      )}

      {/* Empty State */}
      {!loading && ideas.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Content Ideas Yet
          </h3>
          <p className="text-gray-500 mb-6">
            Generate AI-powered content ideas to get started.
          </p>
          <button
            onClick={handleGenerate}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
          >
            Generate Ideas
          </button>
        </div>
      )}

      {/* Ideas Grid */}
      {!loading && ideas.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ideas.map(idea => (
            <ContentCard
              key={idea.id}
              idea={idea}
              onPublishNow={handlePublishNow}
              onSchedule={handleSchedule}
            />
          ))}
        </div>
      )}

      {/* Schedule Modal */}
      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSchedule={handleModalSchedule}
        contentTitle={selectedContentTitle}
      />
    </div>
  );
};
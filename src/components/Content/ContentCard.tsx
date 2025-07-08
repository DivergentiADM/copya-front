import React from 'react';
import { Calendar, Share2, Heart, MessageCircle, Instagram, Facebook, Linkedin } from 'lucide-react';
import { ContentIdea } from '../../types';
import { formatDistanceToNow } from 'date-fns';

interface ContentCardProps {
  idea: ContentIdea;
  onSchedule: (id: string) => void;
  onPublishNow: (id: string) => void;
}

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case 'instagram': return <Instagram className="h-4 w-4" />;
    case 'facebook': return <Facebook className="h-4 w-4" />;
    case 'linkedin': return <Linkedin className="h-4 w-4" />;
    default: return null;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'educational': return 'bg-blue-100 text-blue-800';
    case 'promotional': return 'bg-purple-100 text-purple-800';
    case 'entertainment': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const ContentCard: React.FC<ContentCardProps> = ({
  idea,
  onSchedule,
  onPublishNow
}) => {
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-semibold text-gray-900">{idea.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(idea.category)}`}>
              {idea.category}
            </span>
          </div>
          <p className="text-sm text-gray-500">
            Generated {formatDistanceToNow(idea.generatedAt, { addSuffix: true })}
          </p>
        </div>
        {idea.isUsed && (
          <div className="flex items-center space-x-1 text-green-600">
            <Share2 className="h-4 w-4" />
            <span className="text-xs font-medium">Used</span>
          </div>
        )}
      </div>

      <div className="mb-4">
        <p className="text-gray-700 text-sm leading-relaxed line-clamp-4">
          {idea.content}
        </p>
      </div>

      <div className="mb-4">
        <div className="flex flex-wrap gap-1">
          {idea.hashtags.slice(0, 5).map((tag, index) => (
            <span
              key={index}
              className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
          {idea.hashtags.length > 5 && (
            <span className="inline-block text-gray-500 text-xs px-2 py-1">
              +{idea.hashtags.length - 5} more
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Platforms:</span>
          <div className="flex space-x-1">
            {idea.platforms.map((platform) => (
              <div
                key={platform}
                className="p-1 rounded bg-gray-100 text-gray-600"
                title={platform}
              >
                {getPlatformIcon(platform)}
              </div>
            ))}
          </div>
        </div>

        {!idea.isUsed && (
          <div className="flex space-x-2">
            <button
              onClick={() => onSchedule(idea.id)}
              className="flex items-center space-x-1 px-3 py-1.5 border border-purple-200 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors text-sm"
            >
              <Calendar className="h-4 w-4" />
              <span>Schedule</span>
            </button>
            <button
              onClick={() => onPublishNow(idea.id)}
              className="flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 text-sm"
            >
              <Share2 className="h-4 w-4" />
              <span>Publish</span>
            </button>
          </div>
        )}
      </div>

      {idea.isUsed && idea.engagement && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Heart className="h-4 w-4" />
              <span>{idea.engagement.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="h-4 w-4" />
              <span>{idea.engagement.comments}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Share2 className="h-4 w-4" />
              <span>{idea.engagement.shares}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
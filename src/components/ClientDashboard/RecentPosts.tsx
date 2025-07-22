import React, { useEffect } from 'react';
import { Clock, Instagram, Facebook, Linkedin, Heart, MessageCircle, Share2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useContentStore } from '../../stores/contentStore';

interface Post {
  id: string;
  title: string;
  platforms: string[];
  publishedAt: Date;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
  };
  status: 'published' | 'scheduled' | 'failed';
}

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case 'instagram': return <Instagram className="h-4 w-4" />;
    case 'facebook': return <Facebook className="h-4 w-4" />;
    case 'linkedin': return <Linkedin className="h-4 w-4" />;
    default: return null;
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
    case 'facebook': return 'bg-blue-600';
    case 'linkedin': return 'bg-blue-700';
    default: return 'bg-gray-500';
  }
};

export const RecentPosts: React.FC = () => {
  const { scheduledPosts, ideas, loading, fetchScheduledPosts, fetchIdeas } = useContentStore();

  useEffect(() => {
    fetchScheduledPosts();
    fetchIdeas();
  }, [fetchScheduledPosts, fetchIdeas]);

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Recent Posts</h3>
          <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
            View All
          </button>
        </div>
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  const posts = scheduledPosts.map(post => ({
    id: post.id,
    title: post.contentId || 'Untitled Post',
    platforms: post.platforms || [],
    publishedAt: new Date(post.scheduledDate || Date.now()),
    engagement: {
      likes: 0,
      comments: 0,
      shares: 0
    },
    status: post.status as 'published' | 'scheduled' | 'failed'
  }));

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Recent Posts</h3>
        <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No posts scheduled yet.</p>
            <button className="text-purple-600 hover:text-purple-700 font-medium text-sm mt-2">
              Generate your first content
            </button>
          </div>
        ) : (
          posts.slice(0, 5).map((post) => (
            <div key={post.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium text-gray-900 truncate">{post.title}</h4>
                    {post.status === 'scheduled' && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                        <Clock className="h-3 w-3 mr-1" />
                        Scheduled
                      </span>
                    )}
                    {post.status === 'published' && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                        Published
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      {post.platforms.map((platform) => (
                        <div
                          key={platform}
                          className={`p-1 rounded text-white ${getPlatformColor(platform)}`}
                        >
                          {getPlatformIcon(platform)}
                        </div>
                      ))}
                    </div>
                    <span>
                      {post.status === 'published' 
                        ? formatDistanceToNow(post.publishedAt, { addSuffix: true })
                        : `Scheduled for ${formatDistanceToNow(post.publishedAt, { addSuffix: true })}`
                      }
                    </span>
                  </div>
                </div>
              </div>

              {post.status === 'published' && (
                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Heart className="h-4 w-4" />
                    <span>{post.engagement.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{post.engagement.comments}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Share2 className="h-4 w-4" />
                    <span>{post.engagement.shares}</span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
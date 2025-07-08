import { create } from 'zustand';
import { ContentIdea, ScheduledPost } from '../types';

interface ContentState {
  ideas: ContentIdea[];
  scheduledPosts: ScheduledPost[];
  loading: boolean;
  error: string | null;
  generateIdeas: () => Promise<void>;
  selectIdea: (id: string) => void;
  publishNow: (id: string, platforms: string[]) => Promise<void>;
  schedulePost: (id: string, date: Date, platforms: string[]) => Promise<void>;
  clearError: () => void;
}

const mockContentIdeas: ContentIdea[] = [
  {
    id: '1',
    userId: '1',
    title: 'The Future of Digital Marketing',
    content: 'Digital marketing is evolving rapidly. Here are 5 key trends that will shape the industry in 2024:\n\n1. AI-powered personalization\n2. Voice search optimization\n3. Interactive content experiences\n4. Sustainability messaging\n5. Community-driven marketing\n\nWhich trend excites you the most? Let me know in the comments! 👇',
    hashtags: ['#DigitalMarketing', '#MarketingTrends', '#AI', '#VoiceSearch', '#ContentMarketing', '#BusinessGrowth'],
    category: 'educational',
    platforms: ['instagram', 'linkedin', 'facebook'],
    generatedAt: new Date(),
    isUsed: false,
    engagement: {
      likes: 0,
      comments: 0,
      shares: 0
    }
  },
  {
    id: '2',
    userId: '1',
    title: 'Monday Motivation: Success Stories',
    content: 'This Monday, let\'s celebrate small wins! 🎉\n\nSuccess isn\'t always about the big milestones. Sometimes it\'s about:\n\n✨ Completing a challenging project\n✨ Learning a new skill\n✨ Helping a teammate\n✨ Staying consistent with your goals\n\nWhat small win are you celebrating today? Share it below and let\'s support each other! 💪',
    hashtags: ['#MondayMotivation', '#SmallWins', '#Success', '#Goals', '#TeamWork', '#Inspiration'],
    category: 'entertainment',
    platforms: ['instagram', 'facebook'],
    generatedAt: new Date(),
    isUsed: false,
    engagement: {
      likes: 0,
      comments: 0,
      shares: 0
    }
  },
  {
    id: '3',
    userId: '1',
    title: 'New Service Launch: Social Media Strategy',
    content: 'Exciting news! 🚀\n\nWe\'re launching our comprehensive Social Media Strategy service to help businesses like yours:\n\n📊 Analyze your current social presence\n📈 Develop data-driven content strategies\n🎯 Target the right audience\n📱 Optimize for each platform\n💡 Create engaging content calendars\n\nReady to transform your social media game? DM us for a free consultation! 💬',
    hashtags: ['#SocialMediaStrategy', '#BusinessGrowth', '#ContentStrategy', '#SocialMediaManagement', '#DigitalMarketing'],
    category: 'promotional',
    platforms: ['instagram', 'linkedin', 'facebook'],
    generatedAt: new Date(),
    isUsed: false,
    engagement: {
      likes: 0,
      comments: 0,
      shares: 0
    }
  }
];

export const useContentStore = create<ContentState>((set, get) => ({
  ideas: mockContentIdeas,
  scheduledPosts: [],
  loading: false,
  error: null,

  generateIdeas: async () => {
    set({ loading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newIdeas: ContentIdea[] = [
        {
          id: Date.now().toString(),
          userId: '1',
          title: 'Weekly Industry Insights',
          content: 'This week in digital marketing:\n\n🔍 Google announced new AI features for search\n📱 TikTok introduces shopping integration\n💡 LinkedIn launches creator accelerator program\n📊 Meta reports 15% increase in ad engagement\n\nStaying updated with industry changes helps us serve our clients better. What industry news caught your attention this week?',
          hashtags: ['#IndustryNews', '#DigitalMarketing', '#WeeklyUpdate', '#MarketingTrends', '#BusinessIntelligence'],
          category: 'educational',
          platforms: ['linkedin', 'facebook'],
          generatedAt: new Date(),
          isUsed: false,
          engagement: {
            likes: 0,
            comments: 0,
            shares: 0
          }
        },
        {
          id: (Date.now() + 1).toString(),
          userId: '1',
          title: 'Behind the Scenes: Our Process',
          content: 'Ever wondered how we create winning campaigns? Here\'s a peek behind the curtain! 👀\n\n1️⃣ Discovery: We learn about your business goals\n2️⃣ Research: We analyze your market and competitors\n3️⃣ Strategy: We develop a customized plan\n4️⃣ Creation: We craft compelling content\n5️⃣ Launch: We execute with precision\n6️⃣ Optimize: We continuously improve performance\n\nEvery great campaign starts with understanding YOU. Ready to start your journey?',
          hashtags: ['#BehindTheScenes', '#MarketingProcess', '#Strategy', '#CampaignDevelopment', '#ClientFocus'],
          category: 'educational',
          platforms: ['instagram', 'linkedin'],
          generatedAt: new Date(),
          isUsed: false,
          engagement: {
            likes: 0,
            comments: 0,
            shares: 0
          }
        }
      ];
      
      const currentIdeas = get().ideas;
      set({ ideas: [...newIdeas, ...currentIdeas], loading: false });
    } catch (error) {
      set({ error: 'Failed to generate content ideas', loading: false });
    }
  },

  selectIdea: (id) => {
    const currentIdeas = get().ideas;
    const updatedIdeas = currentIdeas.map(idea => 
      idea.id === id ? { ...idea, isUsed: true } : idea
    );
    set({ ideas: updatedIdeas });
  },

  publishNow: async (id, platforms) => {
    set({ loading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newPost: ScheduledPost = {
        id: Date.now().toString(),
        userId: '1',
        contentId: id,
        platforms,
        scheduledDate: new Date(),
        status: 'published',
        publishedAt: new Date()
      };
      
      const currentPosts = get().scheduledPosts;
      set({ scheduledPosts: [...currentPosts, newPost], loading: false });
      
      // Mark idea as used
      get().selectIdea(id);
    } catch (error) {
      set({ error: 'Failed to publish content', loading: false });
    }
  },

  schedulePost: async (id, date, platforms) => {
    set({ loading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newPost: ScheduledPost = {
        id: Date.now().toString(),
        userId: '1',
        contentId: id,
        platforms,
        scheduledDate: date,
        status: 'scheduled'
      };
      
      const currentPosts = get().scheduledPosts;
      set({ scheduledPosts: [...currentPosts, newPost], loading: false });
      
      // Mark idea as used
      get().selectIdea(id);
    } catch (error) {
      set({ error: 'Failed to schedule post', loading: false });
    }
  },

  clearError: () => set({ error: null })
}));
import React, { useState } from 'react';
import { TrendingUp, Users, Share2, Calendar } from 'lucide-react';
import { StatsCard } from '../../components/ClientDashboard/StatsCard';
import { RecentPosts } from '../../components/ClientDashboard/RecentPosts';
import { ContentCalendar } from '../../components/ClientDashboard/ContentCalendar';
import WelcomeDialog from '../../components/Onboarding/WelcomeMessage';


export const Dashboard: React.FC = () => {
 const [isWelcomeOpen, setIsWelcomeOpen] = useState(true);



  return (
    <div className="space-y-6">
      <WelcomeDialog  open={isWelcomeOpen} 
        onOpenChange={setIsWelcomeOpen}  />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your content.</p>
        </div>
        <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105">
          Generate Content
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatsCard
          title="Total Posts"
          value="128"
          change="+12% from last month"
          icon={Share2}
          color="text-purple-600"
        />
        <StatsCard
          title="Engagement Rate"
          value="4.7%"
          change="+0.8% from last month"
          icon={TrendingUp}
          color="text-green-600"
        />
        <StatsCard
          title="Followers"
          value="2,847"
          change="+156 this month"
          icon={Users}
          color="text-blue-600"
        />
        <StatsCard
          title="Scheduled"
          value="15"
          change="Next post in 2 hours"
          icon={Calendar}
          color="text-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentPosts />
        <ContentCalendar />
      </div>
    </div>
  );
};
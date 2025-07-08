import React, { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { useSocialStore } from '../stores/socialStore';
import { SocialAccountCard } from '../components/SocialAccounts/SocialAccountCard';
import { ConnectAccountModal } from '../components/SocialAccounts/ConnectAccountModal';

export const SocialAccounts: React.FC = () => {
  const { accounts, loading, connectAccount, disconnectAccount, refreshAccounts } = useSocialStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('');

  const platforms = ['instagram', 'facebook', 'linkedin'];
  
  const getAccountForPlatform = (platform: string) => {
    return accounts.find(acc => acc.platform === platform) || {
      id: platform,
      userId: '1',
      platform: platform as any,
      username: '',
      isConnected: false,
      connectedAt: new Date(),
      lastSync: new Date()
    };
  };

  const handleConnect = (platform: string) => {
    setSelectedPlatform(platform);
    setIsModalOpen(true);
  };

  const handleModalConnect = async (platform: string, credentials: any) => {
    await connectAccount(platform, credentials);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Social Accounts</h1>
          <p className="text-gray-600 mt-1">Connect your social media accounts to start publishing content.</p>
        </div>
        <button
          onClick={() => refreshAccounts()}
          disabled={loading}
          className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {platforms.map((platform) => (
          <SocialAccountCard
            key={platform}
            account={getAccountForPlatform(platform)}
            onConnect={handleConnect}
            onDisconnect={disconnectAccount}
          />
        ))}
      </div>

      {accounts.filter(acc => acc.isConnected).length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Connected Accounts</h3>
          <p className="text-gray-500 mb-6">Connect your social media accounts to start automating your content.</p>
          <button
            onClick={() => handleConnect('instagram')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
          >
            Connect Instagram
          </button>
        </div>
      )}

      <ConnectAccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        platform={selectedPlatform}
        onConnect={handleModalConnect}
      />
    </div>
  );
};
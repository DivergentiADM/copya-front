import React, { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { useSocialStore } from '../../stores/socialStore';
import { SocialAccountCard } from '../../components/SocialAccounts/SocialAccountCard';

export const SocialAccounts: React.FC = () => {
  const { accounts, loading, disconnectAccount, refreshAccounts } = useSocialStore();
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('');

  const platforms = ['instagram'];
  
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

  const handleConnect = async (platform: string) => {
    setIsConnecting(true);
    try {
      setSelectedPlatform(platform);
      // Aquí iría tu lógica de conexión real
      // await connectAccount(platform);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Social Accounts</h1>
          <p className="text-gray-600 mt-1 text-sm md:text-base">
            Connect your social media accounts to start publishing content.
          </p>
        </div>
        <button
          onClick={() => refreshAccounts()}
          disabled={loading}
          className="flex items-center justify-center space-x-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 w-full sm:w-auto"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {platforms.map((platform) => (
          <SocialAccountCard
            key={platform}
            account={getAccountForPlatform(platform)}
            onDisconnect={disconnectAccount}
          />
        ))}
      </div>

      {accounts.filter(acc => acc.isConnected).length === 0 && (
        <div className="text-center py-8 md:py-12">
          <div className="w-16 h-16 md:w-24 md:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="h-8 w-8 md:h-12 md:w-12 text-gray-400" />
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
            No Connected Accounts
          </h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto text-sm md:text-base">
            Connect your social media accounts to start automating your content.
          </p>
          <button
            onClick={() => handleConnect('instagram')}
            disabled={isConnecting}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-70 mx-auto flex items-center"
          >
            {isConnecting && (
              <RefreshCw className="h-4 w-4 animate-spin mr-2" />
            )}
            Connect Instagram
          </button>
        </div>
      )}
    </div>
  );
};
// src/components/SocialAccounts/SocialAccountCard.tsx
import React from 'react';
import { Instagram, Facebook, Linkedin, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SocialAccount } from '../../types';
import { initiateSocialConnection } from '../../services/socialApi';

interface SocialAccountCardProps {
  account: SocialAccount;
  onDisconnect: (platform: string) => void;
}

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case 'instagram': return <Instagram className="h-6 w-6" />;
    case 'facebook':  return <Facebook  className="h-6 w-6" />;
    case 'linkedin':  return <Linkedin  className="h-6 w-6" />;
    default:          return null;
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case 'instagram': return 'from-purple-500 to-pink-500';
    case 'facebook':  return 'from-blue-600 to-blue-500';
    case 'linkedin':  return 'from-blue-700 to-blue-600';
    default:          return 'from-gray-500 to-gray-400';
  }
};

export const SocialAccountCard: React.FC<SocialAccountCardProps> = ({
  account,
  onDisconnect
}) => {
  const handleConnect = async (platform: string) => {
    try {
      toast.info(`Iniciando conexión con ${platform}...`);
      const res = await initiateSocialConnection(platform);
      const authUrl = res.data?.authUrl;
      if (!authUrl) {
        throw new Error('No se recibió URL de autorización');
      }
      window.open(authUrl, '_blank', 'width=600,height=700');
      toast.success(`Ventana de ${platform} abierta correctamente`);
    } catch (error: any) {
      console.error('Connect error:', error);
      toast.error(`Error al conectar ${platform}: ${error.message || error}`);
    }
  };

  if (!account.isConnected) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-xl bg-gradient-to-r ${getPlatformColor(account.platform)} text-white`}>
              {getPlatformIcon(account.platform)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 capitalize">{account.platform}</h3>
              <p className="text-sm text-gray-500">Not connected</p>
            </div>
          </div>
          <button
            onClick={() => handleConnect(account.platform)}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
          >
            Connect
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-xl bg-gradient-to-r ${getPlatformColor(account.platform)} text-white`}>
            {getPlatformIcon(account.platform)}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-gray-900 capitalize">{account.platform}</h3>
              <CheckCircle className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600">@{account.username}</p>
            <p className="text-xs text-gray-500">
              Connected {formatDistanceToNow(new Date(account.connectedAt), { addSuffix: true })}
            </p>
          </div>
        </div>
        <button
          onClick={() => onDisconnect(account.platform)}
          className="text-red-600 hover:text-red-700 font-medium text-sm px-3 py-1 rounded-lg border border-red-200 hover:border-red-300 transition-colors"
        >
          Disconnect
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-600">Followers</span>
          </div>
          <p className="text-lg font-bold text-gray-900 mt-1">
            {account.followerCount?.toLocaleString() || '0'}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-600">Last Sync</span>
          </div>
          <p className="text-sm text-gray-700 mt-1">
            {formatDistanceToNow(new Date(account.lastSync), { addSuffix: true })}
          </p>
        </div>
      </div>
    </div>
  );
};

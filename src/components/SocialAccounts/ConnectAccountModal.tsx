import React, { useState } from 'react';
import { X, Instagram, Facebook, Linkedin } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface ConnectAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: string;
  onConnect: (platform: string, credentials: any) => void;
}

interface ConnectFormData {
  username: string;
  accessToken: string;
}

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case 'instagram': return <Instagram className="h-6 w-6" />;
    case 'facebook': return <Facebook className="h-6 w-6" />;
    case 'linkedin': return <Linkedin className="h-6 w-6" />;
    default: return null;
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case 'instagram': return 'from-purple-500 to-pink-500';
    case 'facebook': return 'from-blue-600 to-blue-500';
    case 'linkedin': return 'from-blue-700 to-blue-600';
    default: return 'from-gray-500 to-gray-400';
  }
};

export const ConnectAccountModal: React.FC<ConnectAccountModalProps> = ({
  isOpen,
  onClose,
  platform,
  onConnect
}) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ConnectFormData>();

  if (!isOpen) return null;

  const onSubmit = async (data: ConnectFormData) => {
    setLoading(true);
    await onConnect(platform, data);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg bg-gradient-to-r ${getPlatformColor(platform)} text-white`}>
              {getPlatformIcon(platform)}
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              Connect {platform.charAt(0).toUpperCase() + platform.slice(1)}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Demo Mode:</strong> Enter any username to simulate connecting your {platform} account.
              In production, this would use OAuth2 authentication.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              {...register('username', { required: 'Username is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder={`Your ${platform} username`}
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Access Token (Demo)
            </label>
            <input
              type="text"
              {...register('accessToken')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="demo-token-123"
              defaultValue="demo-token-123"
            />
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
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50"
            >
              {loading ? 'Connecting...' : 'Connect'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
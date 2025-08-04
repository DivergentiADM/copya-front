import { useUserStore } from '../stores/userStore';
import { useContentStore } from '../stores/contentStore';
import { useSocialStore } from '../stores/socialStore';
import { useAgentStore } from '../stores/agentStore';
import {useScheduledPostStore} from '@/stores/scheduledPostStore'
import { useStorytellingStore } from '../stores/storytellingStore';

const ClearUser = () => {
  const { logout } = useUserStore();

  const handleClear = () => {
    // Clear all persistent stores
    logout();
    
    // Reset all Zustand stores to initial state
    useContentStore.setState({
      ideas: [],
      loading: false,
     
    });
    
    useSocialStore.setState({
      accounts: [],
      loading: false
    });
    
    useAgentStore.setState({
      agents: [],
      selectedAgent: null,
      loading: false
    });
    
    useStorytellingStore.setState({
      stories: [],
      currentStory: null,
      loading: false,
      error: null,
      videoFormats: null,
      lightingStyles: null,
      cameraMovements: null
    });
    useUserStore.setState({
       user:null,
    })
    useScheduledPostStore.setState({
      posts:[]
    })
    // Clear all local storage including persisted stores
    localStorage.clear();
    sessionStorage.clear();
    
    // Clear all cache storage
    if ('caches' in window) {
      caches.keys().then((names) => {
        names.forEach(name => caches.delete(name));
      });
    }

    
    // Force reload to clear any in-memory state
    window.location.href = '/'; // Redirect to home
  };

  return (
    <div style={{ position: 'fixed', bottom: '10px', right: '10px', zIndex: 9999 }}>
      <button 
        onClick={handleClear}
        style={{ 
          background: 'red', 
          color: 'white', 
          padding: '10px 20px', 
          border: 'none', 
          borderRadius: '5px', 
          cursor: 'pointer' 
        }}
      >
        Force Logout & Clear Data
      </button>
    </div>
  );
};

export default ClearUser;

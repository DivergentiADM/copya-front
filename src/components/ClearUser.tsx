import { useUserStore } from '../stores/userStore';

const ClearUser = () => {
  const { logout } = useUserStore();

  const handleClear = () => {
    logout();
    // For good measure, clear everything
    localStorage.clear();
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

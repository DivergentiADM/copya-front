import React from 'react';
import { useUserStore } from '../stores/userStore';

const ClearUserDataButton: React.FC = () => {
  const handleClearData = async () => {
    try {
      // 1. Cerrar sesión en Firebase y limpiar estado
      await useUserStore.getState().logout();
      
      // 2. Limpiar almacenamiento persistente de Zustand
      await useUserStore.persist.clearStorage();
      
      // 3. Recargar para limpiar memoria de la aplicación
      window.location.reload();
    } catch (error) {
      console.error('Error limpiando datos:', error);
    }
  };

  return (
    <button
      onClick={handleClearData}
      className="fixed bottom-4 right-4 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full shadow-lg z-50 transition-all duration-300"
      title="Borrar todos los datos de usuario"
      aria-label="Borrar datos de usuario"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    </button>
  );
};

export default ClearUserDataButton;
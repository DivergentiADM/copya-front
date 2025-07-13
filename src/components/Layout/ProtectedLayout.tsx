// src/components/Layout/ProtectedLayout.tsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import {Navbar} from './Navbar';
import {Sidebar} from './Sidebar';

const ProtectedLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar 
          isOpen={sidebarOpen}
          onClose={closeSidebar}
          
        />
        
        <main className="flex-1 p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet /> {/* Aquí se renderizan las rutas anidadas */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProtectedLayout;
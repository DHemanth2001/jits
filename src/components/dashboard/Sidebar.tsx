import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  BookOpen,
  BarChart3,
  FileText,
  TrendingUp,
  Settings,
  LogOut,
  X
} from 'lucide-react';
import sidebarLogo from "@/constants/appImages.ts"

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);

  const navigationItems = [
    {
      icon: Home,
      path: '/me',
      label: 'Home',
      active: location.pathname === '/me'
    },
    {
      icon: BookOpen,
      path: '/learning',
      label: 'Learning',
      active: location.pathname === '/learning'
    },
    {
      icon: BarChart3,
      path: '/analytics',
      label: 'Analytics',
      active: false
    },
    {
      icon: FileText,
      path: '/documents',
      label: 'Documents',
      active: false
    },
    {
      icon: TrendingUp,
      path: '/progress',
      label: 'Progress',
      active: false
    },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    // Add logout logic here
    console.log('Logout clicked');
  };

  const toggleOffcanvas = () => {
    setIsOffcanvasOpen(!isOffcanvasOpen);
  };

  const closeOffcanvas = () => {
    setIsOffcanvasOpen(false);
  };

  return (
    <div className={`w-16 bg-white shadow-lg flex flex-col items-center py-6 space-y-6 ${className}`}>
      {/* Logo */}
      <button
        onClick={toggleOffcanvas}
        className="flex items-center justify-center hover:bg-indigo-100 rounded-lg p-2 transition-all duration-200"
        title="Open Menu"
      >
        <img src={sidebarLogo.sidebarLogo} alt="StudyComrade" className="h-8 w-8" />
      </button>

      {/* Navigation Items */}
      <div className="flex flex-col space-y-8">
        {navigationItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <div key={item.path} className="relative group">
              <button
                onClick={() => handleNavigation(item.path)}
                className={`
                  relative flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200
                  ${item.active
                    ? 'bg-indigo-100 text-indigo-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-indigo-100'
                  }
                `}
              >
                <IconComponent className="h-5 w-5" />
              </button>

              {/* Tooltip */}
              <div className="absolute left-full ml-2 top-1 px-2 py-1 bg-gray-900 text-white text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                {item.label}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col space-y-4 mt-auto">
        {/* Settings */}
        <div className="relative group">
          <button
            className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:text-gray-800 hover:bg-indigo-100 transition-all duration-200"
          >
            <Settings className="h-5 w-5" />
          </button>

          {/* Tooltip */}
          <div className="absolute left-full ml-2 top-1 px-2 py-1 bg-gray-900 text-white text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
            Settings
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
          </div>
        </div>

        {/* Logout */}
        <div className="relative group">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:text-gray-800 hover:bg-indigo-100 transition-all duration-200"
          >
            <LogOut className="h-5 w-5" />
          </button>

          {/* Tooltip */}
          <div className="absolute left-full ml-2 top-1 px-2 py-1 bg-gray-900 text-white text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
            Logout
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
          </div>
        </div>
      </div>

      {/* Offcanvas Menu */}
      {isOffcanvasOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 animate-in fade-in duration-300"
            onClick={closeOffcanvas}
          />

          {/* Offcanvas Panel */}
          <div className="fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white shadow-xl z-50 animate-in slide-in-from-left duration-300 ease-out">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 animate-in slide-in-from-left fade-in duration-300">
                <div className="flex items-center space-x-3">
                  <img src={sidebarLogo.sidebarLogo} alt="StudyComrade" className="h-8 w-8" />
                  <h2 className="text-xl font-semibold text-gray-800">Student Dashboard</h2>
                </div>
                <button
                  onClick={closeOffcanvas}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <X className="h-5 w-5 text-gray-600" />
                </button>
              </div>

              {/* Navigation Items with Labels */}
              <div className="flex-1 p-6">
                <nav className="space-y-2">
                  {navigationItems.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.path}
                        onClick={() => {
                          handleNavigation(item.path);
                          closeOffcanvas();
                        }}
                        className={`
                          w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 animate-in slide-in-from-left fade-in
                          ${item.active
                            ? 'bg-indigo-600 text-white shadow-md'
                            : 'text-gray-600 hover:text-gray-800 hover:bg-indigo-50'
                          }
                        `}
                        style={{
                          animationDelay: `${index * 50}ms`,
                          animationDuration: '300ms',
                          animationFillMode: 'both'
                        }}
                      >
                        <IconComponent className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Section */}
              <div className="p-6 border-t border-gray-200 space-y-2">
                <button
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:text-gray-800 hover:bg-indigo-50 transition-all duration-200 animate-in slide-in-from-left fade-in"
                  style={{
                    animationDelay: `${navigationItems.length * 50}ms`,
                    animationDuration: '300ms',
                    animationFillMode: 'both'
                  }}
                >
                  <Settings className="h-5 w-5" />
                  <span className="font-medium">Settings</span>
                </button>

                <button
                  onClick={() => {
                    handleLogout();
                    closeOffcanvas();
                  }}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:text-gray-800 hover:bg-indigo-50 transition-all duration-200 animate-in slide-in-from-left fade-in"
                  style={{
                    animationDelay: `${(navigationItems.length + 1) * 50}ms`,
                    animationDuration: '300ms',
                    animationFillMode: 'both'
                  }}
                >
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;


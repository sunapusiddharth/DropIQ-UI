import React from 'react';
import { FiMenu, FiBell, FiUser } from 'react-icons/fi';
import { useAuth } from '@/hooks/useAuth';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 fixed w-full z-10">
      <div className="flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
            onClick={onMenuClick}
          >
            <FiMenu className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900 ml-4">Terabox Storage</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-100">
            <FiBell className="h-6 w-6" />
          </button>
          
          <div className="relative">
            <button className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100">
              <FiUser className="h-6 w-6 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">{user?.email}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
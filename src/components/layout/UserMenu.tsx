import React, { useEffect, useState, useRef } from 'react';
import { LogOut, User as UserIcon, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
export function UserMenu() {
  const {
    user,
    logout
  } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  if (!user) return null;
  return <div className="relative" ref={menuRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-3 p-1.5 rounded-full hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200">
        <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full bg-blue-100 object-cover ring-2 ring-white shadow-sm" />
        <div className="hidden md:block text-left mr-1">
          <p className="text-sm font-medium text-gray-700 leading-none">
            {user.name}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 hidden md:block ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-200">
          <div className="px-4 py-3 border-b border-gray-50 md:hidden">
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>

          <div className="p-1">
            <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <UserIcon className="h-4 w-4 text-gray-400" />
              Profil
            </button>
            <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Settings className="h-4 w-4 text-gray-400" />
              Sozlamalar
            </button>
          </div>

          <div className="border-t border-gray-50 p-1 mt-1">
            <button onClick={logout} className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut className="h-4 w-4" />
              Chiqish
            </button>
          </div>
        </div>}
    </div>;
}
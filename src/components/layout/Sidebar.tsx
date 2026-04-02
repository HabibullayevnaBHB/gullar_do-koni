import React from 'react';
import { NavLink } from 'react-router-dom';
import { Calendar, Home, List, PlusCircle, Settings } from 'lucide-react';
import { Logo } from './Logo';
export function Sidebar({
  className = '',
  onClose
}: {
  className?: string;
  onClose?: () => void;
}) {
  const links = [{
    to: '/',
    icon: Home,
    label: 'Bosh sahifa'
  }, {
    to: '/calendar',
    icon: Calendar,
    label: 'Taqvim'
  }, {
    to: '/events',
    icon: List,
    label: 'Tadbirlar'
  }, {
    to: '/add-event',
    icon: PlusCircle,
    label: "Tadbir qo'shish"
  }];
  return <aside className={`bg-white border-r border-gray-200 flex flex-col h-full shadow-sm ${className}`}>
      <div className="p-6 border-b border-gray-100">
        <Logo />
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {links.map(link => <NavLink key={link.to} to={link.to} onClick={onClose} className={({
        isActive
      }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            {({
          isActive
        }) => <>
                <link.icon className={`h-5 w-5 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                {link.label}
              </>}
          </NavLink>)}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors group">
          <Settings className="h-5 w-5 text-gray-400 group-hover:text-gray-600" />
          Sozlamalar
        </button>
      </div>
    </aside>;
}
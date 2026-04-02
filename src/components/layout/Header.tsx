import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { ShoppingBag, User, Menu, X, Flower2 } from 'lucide-react';
import { Button } from '../ui/Button';
export function Header() {
  const {
    user,
    logout
  } = useAuth();
  const {
    itemCount
  } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const navLinks = [{
    path: '/',
    label: 'Bosh sahifa'
  }, {
    path: '/flowers',
    label: 'Gullar'
  }, {
    path: '/contact',
    label: 'Aloqa'
  }];
  return <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-rose-50 p-2 rounded-full">
              <Flower2 className="h-6 w-6 text-rose-500" />
            </div>
            <span className="text-2xl font-serif font-bold text-gray-900">
              Gul<span className="text-rose-500">Yetkazish</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => <Link key={link.path} to={link.path} className={`text-sm font-medium transition-colors hover:text-rose-500 ${isActive(link.path) ? 'text-rose-500' : 'text-gray-600'}`}>
                {link.label}
              </Link>)}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-rose-500 transition-colors">
              <ShoppingBag className="h-6 w-6" />
              {itemCount > 0 && <span className="absolute top-0 right-0 h-5 w-5 bg-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>}
            </Link>

            {user ? <div className="flex items-center gap-4">
                <Link to="/profile" className="text-sm font-medium text-gray-700 hover:text-rose-500">
                  {user.name}
                </Link>
                <Button variant="outline" size="sm" onClick={logout}>
                  Chiqish
                </Button>
              </div> : <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Kirish
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Ro'yxatdan o'tish
                  </Button>
                </Link>
              </div>}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-4 shadow-lg">
          {navLinks.map(link => <Link key={link.path} to={link.path} className="block text-base font-medium text-gray-700 hover:text-rose-500" onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </Link>)}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
            <Link to="/cart" className="flex items-center justify-between text-gray-700" onClick={() => setIsMenuOpen(false)}>
              <span>Savat</span>
              <span className="bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full text-sm font-bold">
                {itemCount}
              </span>
            </Link>
            {user ? <>
                <Link to="/profile" className="text-gray-700" onClick={() => setIsMenuOpen(false)}>
                  Profil
                </Link>
                <button onClick={() => {
            logout();
            setIsMenuOpen(false);
          }} className="text-left text-red-500">
                  Chiqish
                </button>
              </> : <>
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Kirish
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Ro'yxatdan o'tish
                  </Button>
                </Link>
              </>}
          </div>
        </div>}
    </header>;
}
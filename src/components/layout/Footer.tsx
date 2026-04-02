import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Send, Flower2 } from 'lucide-react';
export function Footer() {
  return <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flower2 className="h-6 w-6 text-rose-400" />
              <span className="text-2xl font-serif font-bold">
                GulYetkazish
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Eng yangi va iforli gullarni tez va ishonchli yetkazib beramiz.
              Har bir guldasta mehr bilan tayyorlanadi.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Kompaniya</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/about" className="hover:text-rose-400 transition-colors">
                  Biz haqimizda
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-rose-400 transition-colors">
                  Aloqa
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-rose-400 transition-colors">
                  Foydalanish shartlari
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Yordam</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/delivery" className="hover:text-rose-400 transition-colors">
                  Yetkazib berish
                </Link>
              </li>
              <li>
                <Link to="/payment" className="hover:text-rose-400 transition-colors">
                  To'lov usullari
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-rose-400 transition-colors">
                  Ko'p so'raladigan savollar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Bizni kuzating</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-rose-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-rose-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-rose-500 transition-colors">
                <Send className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} GulYetkazish. Barcha huquqlar
          himoyalangan.
        </div>
      </div>
    </footer>;
}
import React from 'react';
import { Card } from '../components/ui/Card';
import { Phone, Mail, MapPin } from 'lucide-react';
export function ContactPage() {
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-gray-900 mb-12 text-center">
        Biz bilan aloqa
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <Card className="p-8 text-center hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
            <Phone className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Telefon</h3>
          <p className="text-gray-600">+998 90 123 45 67</p>
          <p className="text-gray-600">+998 71 200 00 00</p>
        </Card>
        <Card className="p-8 text-center hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
            <Mail className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Email</h3>
          <p className="text-gray-600">info@gulyetkazish.uz</p>
          <p className="text-gray-600">support@gulyetkazish.uz</p>
        </Card>
        <Card className="p-8 text-center hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
            <MapPin className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Manzil</h3>
          <p className="text-gray-600">Toshkent shahri,</p>
          <p className="text-gray-600">Amir Temur ko'chasi, 15-uy</p>
        </Card>
      </div>

      {/* Map Placeholder */}
      <div className="bg-gray-200 rounded-2xl h-96 w-full flex items-center justify-center text-gray-500">
        Google Xarita joylashuvi
      </div>
    </div>;
}
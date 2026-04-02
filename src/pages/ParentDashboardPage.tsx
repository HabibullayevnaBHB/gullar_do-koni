import React from 'react';
import { useChildAuth } from '../hooks/useChildAuth';
import { Card } from '../components/ui/Card';
import { Shield, Clock, Activity } from 'lucide-react';
export function ParentDashboardPage() {
  const {
    user
  } = useChildAuth();
  if (!user) return <div className="text-center p-8">Ma'lumot yo'q</div>;
  return <div className="space-y-8">
      <div className="bg-gray-800 text-white p-8 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-bold mb-2">Ota-onalar Paneli</h1>
        <p className="opacity-80">Farzandingiz faoliyatini kuzatib boring.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-full text-blue-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-bold">Jami Vaqt</p>
            <p className="text-2xl font-black">0 soat</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-full text-green-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-bold">Faollik</p>
            <p className="text-2xl font-black">Yuqori</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-full text-purple-600">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-bold">Xavfsizlik</p>
            <p className="text-2xl font-black">Faol</p>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4">Farzandingiz ma'lumotlari</h2>
        <div className="space-y-2">
          <p>
            <span className="font-bold">Ism:</span> {user.name}
          </p>
          <p>
            <span className="font-bold">Yosh:</span> {user.age}
          </p>
          <p>
            <span className="font-bold">Email:</span> {user.parentEmail}
          </p>
        </div>
      </Card>
    </div>;
}
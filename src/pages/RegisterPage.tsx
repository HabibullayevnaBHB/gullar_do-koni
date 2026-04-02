import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Flower2 } from 'lucide-react';
export function RegisterPage() {
  const navigate = useNavigate();
  const {
    register
  } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    email: ''
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(formData.name, formData.phone, formData.password, formData.email);
    navigate('/');
  };
  return <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-stone-50">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-rose-100 rounded-full flex items-center justify-center mb-4">
            <Flower2 className="h-8 w-8 text-rose-600" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-gray-900">
            Ro'yxatdan o'tish
          </h2>
          <p className="mt-2 text-sm text-gray-600">Yangi hisob yarating</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input label="Ismingiz" required value={formData.name} onChange={e => setFormData({
            ...formData,
            name: e.target.value
          })} />
            <Input label="Telefon raqam" type="tel" required placeholder="991234567" value={formData.phone} onChange={e => setFormData({
            ...formData,
            phone: e.target.value
          })} />
            <Input label="Email (ixtiyoriy)" type="email" value={formData.email} onChange={e => setFormData({
            ...formData,
            email: e.target.value
          })} />
            <Input label="Parol" type="password" required value={formData.password} onChange={e => setFormData({
            ...formData,
            password: e.target.value
          })} />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Ro'yxatdan o'tish
          </Button>

          <div className="text-center text-sm">
            <span className="text-gray-600">Hisobingiz bormi? </span>
            <Link to="/login" className="font-medium text-rose-600 hover:text-rose-500">
              Kirish
            </Link>
          </div>
        </form>
      </div>
    </div>;
}
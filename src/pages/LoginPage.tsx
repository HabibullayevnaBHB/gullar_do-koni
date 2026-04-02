import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Flower2 } from 'lucide-react';
export function LoginPage() {
  const navigate = useNavigate();
  const {
    login
  } = useAuth();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(phone, password);
      navigate('/');
    } catch (err) {
      setError("Telefon raqam yoki parol noto'g'ri");
    }
  };
  return <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-stone-50">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-rose-100 rounded-full flex items-center justify-center mb-4">
            <Flower2 className="h-8 w-8 text-rose-600" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-gray-900">
            Xush kelibsiz
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Hisobingizga kiring va buyurtma bering
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input label="Telefon raqam" type="tel" required placeholder="991234567" value={phone} onChange={e => setPhone(e.target.value)} />
            <Input label="Parol" type="password" required value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">
              {error}
            </div>}

          <Button type="submit" className="w-full" size="lg">
            Kirish
          </Button>

          <div className="text-center text-sm">
            <span className="text-gray-600">Hisobingiz yo'qmi? </span>
            <Link to="/register" className="font-medium text-rose-600 hover:text-rose-500">
              Ro'yxatdan o'tish
            </Link>
          </div>
        </form>
      </div>
    </div>;
}
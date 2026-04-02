import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
export function LoginForm() {
  const navigate = useNavigate();
  const {
    login
  } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await login(formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError("Email yoki parol noto'g'ri");
    } finally {
      setIsLoading(false);
    }
  };
  return <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Xush kelibsiz</h2>
        <p className="mt-2 text-sm text-gray-600">
          Tizimga kirish uchun ma'lumotlaringizni kiriting
        </p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <Input id="email" name="email" type="email" required className="pl-10" placeholder="Email manzilingiz" value={formData.email} onChange={e => setFormData({
            ...formData,
            email: e.target.value
          })} />
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <Input id="password" name="password" type="password" required className="pl-10" placeholder="Parolingiz" value={formData.password} onChange={e => setFormData({
            ...formData,
            password: e.target.value
          })} />
          </div>
        </div>

        {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg text-center">
            {error}
          </div>}

        <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25" isLoading={isLoading}>
          {isLoading ? 'Kirilmoqda...' : 'Kirish'}
        </Button>

        <div className="text-center text-sm">
          <span className="text-gray-600">Hisobingiz yo'qmi? </span>
          <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500 inline-flex items-center gap-1">
            Ro'yxatdan o'tish <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </form>
    </div>;
}
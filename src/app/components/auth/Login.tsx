import { useState } from 'react';
import { Eye, EyeOff, GraduationCap, BookOpen, Users, TrendingUp } from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'student' | 'tutor') => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const role = email.includes('tutor') ? 'tutor' : 'student';
    onLogin(role);
  };

  const features = [
    { icon: BookOpen, text: 'Seguimiento de materias y calificaciones en tiempo real' },
    { icon: TrendingUp, text: 'Dashboards analíticos y reportes de rendimiento' },
    { icon: Users, text: 'Comunicación directa entre alumno y tutor' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/30 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-950/40 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full" />

        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80"
          alt="Universidad"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />

        <div className="relative z-10 p-12 flex flex-col justify-between text-white w-full">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white/15 backdrop-blur rounded-xl flex items-center justify-center border border-white/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-lg leading-tight">Sistema Académico</p>
              <p className="text-blue-200 text-xs">Gestión Integral Universitaria</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-5xl font-bold leading-tight mb-4">
                Seguimiento<br />Académico<br />
                <span className="text-blue-300">Inteligente</span>
              </h1>
              <p className="text-blue-200 text-lg leading-relaxed">
                Plataforma completa para el seguimiento del rendimiento estudiantil con análisis en tiempo real.
              </p>
            </div>

            <div className="space-y-3">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/15">
                      <Icon className="w-4 h-4 text-blue-200" />
                    </div>
                    <p className="text-blue-100 text-sm">{f.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-blue-700" />
            <p className="text-blue-400 text-xs">© 2026 Sistema Académico</p>
            <div className="h-px flex-1 bg-blue-700" />
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#f0f7ff]">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 justify-center mb-8">
            <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-blue-900 text-lg">Sistema Académico</span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/8 border border-blue-100 p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-1">Acceso al Sistema</h2>
              <p className="text-blue-400 text-sm">Ingresa tus credenciales institucionales</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-1.5">
                  Email institucional
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="usuario@universidad.edu"
                  className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none transition bg-blue-50/50 text-blue-900 placeholder-blue-300"
                  required
                />
                <p className="text-xs text-blue-400 mt-1.5 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-blue-300 inline-block" />
                  Demo: student@universidad.edu o tutor@universidad.edu
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-blue-900">
                    Contraseña
                  </label>
                  <a href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none transition bg-blue-50/50 text-blue-900 placeholder-blue-300 pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 hover:text-blue-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-blue-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="remember" className="text-sm text-blue-700">
                  Recordar sesión
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-700 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 active:bg-blue-900 transition-colors shadow-md shadow-blue-700/25"
              >
                Iniciar Sesión
              </button>
            </form>

            {/* Role chips */}
            <div className="mt-6 pt-5 border-t border-blue-100">
              <p className="text-xs text-center text-blue-400 mb-3">Acceso rápido demo</p>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEmail('student@universidad.edu'); setPassword('demo'); }}
                  className="flex-1 py-2 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  👨‍🎓 Alumno
                </button>
                <button
                  onClick={() => { setEmail('tutor@universidad.edu'); setPassword('demo'); }}
                  className="flex-1 py-2 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  👨‍🏫 Tutor
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

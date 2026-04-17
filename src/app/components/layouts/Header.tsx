import { Bell, GraduationCap } from 'lucide-react';
import { AlertBadge } from '../common/AlertBadge';

interface HeaderProps {
  userName: string;
  userPhoto: string;
  role: 'student' | 'tutor';
  notifications?: number;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ userName, userPhoto, role, notifications = 0, currentPage, onNavigate }: HeaderProps) {
  const studentLinks = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'curriculum', label: 'Malla Curricular' },
    { id: 'enrolled', label: 'Mis Materias' },
    { id: 'grades', label: 'Calificaciones' },
    { id: 'history', label: 'Historial' },
  ];

  const tutorLinks = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'students', label: 'Alumnos' },
    { id: 'alerts', label: 'Alertas' },
    { id: 'messages', label: 'Mensajes' },
    { id: 'reports', label: 'Reportes' }
  ];

  const links = role === 'student' ? studentLinks : tutorLinks;

  return (
    <header className="sticky top-0 z-50 bg-blue-900 h-16 shadow-lg shadow-blue-900/20">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white text-base tracking-wide">Sistema Académico</span>
          </div>
          <nav className="flex gap-1">
            {links.map(link => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`px-3 py-1.5 rounded-md text-sm transition-all duration-200 ${
                  currentPage === link.id
                    ? 'bg-blue-700 text-white font-medium shadow-sm'
                    : 'text-blue-200 hover:text-white hover:bg-blue-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative cursor-pointer group">
            {notifications > 0 && (
              <div className="absolute -top-1.5 -right-1.5 z-10">
                <AlertBadge count={notifications} />
              </div>
            )}
            <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-800 group-hover:bg-blue-700 transition-colors">
              <Bell className="w-5 h-5 text-blue-200" />
            </div>
          </div>
          <div className="flex items-center gap-2.5 pl-2 border-l border-blue-700">
            <img src={userPhoto} className="w-8 h-8 rounded-full ring-2 ring-blue-500" alt={userName} />
            <div>
              <p className="text-sm font-medium text-white leading-none">{userName}</p>
              <p className="text-xs text-blue-300 mt-0.5 capitalize">{role === 'student' ? 'Alumno' : 'Tutor'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

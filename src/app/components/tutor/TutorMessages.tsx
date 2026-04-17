import { useState } from 'react';
import { mockStudents, mockAlerts } from '../../data/mockData';
import type { Student } from '../../data/mockData';
import {
  Send, Search, Plus, X, AlertCircle, ChevronDown,
  Users, User, CheckCheck, Clock, Star, Paperclip,
  AlertTriangle, TrendingDown, BookOpen, Calendar,
  MailOpen, Mail, Sparkles, Filter
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type Priority = 'urgent' | 'normal' | 'info';
type Tab = 'inbox' | 'sent' | 'alerts';

interface TutorMessage {
  id: string;
  studentId: string | 'all';
  studentName: string;
  photo?: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
  priority: Priority;
  templateType?: string;
  direction: 'sent' | 'received';
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const initialMessages: TutorMessage[] = [
  {
    id: 'm1', studentId: '1', studentName: 'María González López',
    photo: 'https://i.pravatar.cc/150?img=1',
    subject: 'Seguimiento urgente de rendimiento',
    body: 'María, he notado que tu promedio actual está por debajo del mínimo requerido (6.5). Es importante que nos reunamos esta semana para diseñar un plan de recuperación. ¿Tienes disponibilidad el miércoles a las 3 PM?',
    date: '2026-04-10T10:30:00', read: false, priority: 'urgent', direction: 'sent', templateType: 'bajo_rendimiento',
  },
  {
    id: 'm2', studentId: '1', studentName: 'María González López',
    photo: 'https://i.pravatar.cc/150?img=1',
    subject: 'Re: Seguimiento urgente de rendimiento',
    body: 'Buenos días Dr. Martínez, sí puedo el miércoles a las 3 PM. Estaré en su oficina. Gracias por la atención.',
    date: '2026-04-10T11:15:00', read: true, priority: 'normal', direction: 'received',
  },
  {
    id: 'm3', studentId: '2', studentName: 'Juan Pérez Martínez',
    photo: 'https://i.pravatar.cc/150?img=2',
    subject: 'Plan de recuperación — materias reprobadas',
    body: 'Juan, de acuerdo con tu historial, tienes 3 materias reprobadas del semestre anterior. Es necesario que acudas a asesoría antes del 20 de abril para definir tu plan de regularización.',
    date: '2026-04-09T09:00:00', read: false, priority: 'urgent', direction: 'sent', templateType: 'plan_recuperacion',
  },
  {
    id: 'm4', studentId: '4', studentName: 'Carlos Ramírez Silva',
    photo: 'https://i.pravatar.cc/150?img=4',
    subject: 'Caída de calificación en Programación Web',
    body: 'Carlos, he detectado una caída de 1.5 puntos en tu calificación de Programación Web. ¿Hay algún inconveniente que esté afectando tu desempeño? Estoy disponible para apoyarte.',
    date: '2026-04-08T15:00:00', read: true, priority: 'normal', direction: 'sent', templateType: 'caida_calificacion',
  },
  {
    id: 'm5', studentId: 'all', studentName: 'Todos los alumnos',
    subject: 'Recordatorio: Periodo de exámenes finales',
    body: 'Estimados alumnos, les recuerdo que el periodo de exámenes finales inicia el 25 de abril. Por favor revisen sus horarios en el portal institucional y prepárense con anticipación. Éxito a todos.',
    date: '2026-04-07T08:00:00', read: true, priority: 'info', direction: 'sent', templateType: 'recordatorio',
  },
  {
    id: 'm6', studentId: '4', studentName: 'Carlos Ramírez Silva',
    photo: 'https://i.pravatar.cc/150?img=4',
    subject: 'Re: Caída de calificación en Programación Web',
    body: 'Dr. Martínez, he tenido problemas con el proyecto integrador. ¿Podríamos revisar el avance juntos esta semana?',
    date: '2026-04-08T17:30:00', read: false, priority: 'normal', direction: 'received',
  },
];

// ─── Templates ────────────────────────────────────────────────────────────────

const messageTemplates = [
  {
    id: 'bajo_rendimiento',
    label: 'Bajo rendimiento',
    icon: TrendingDown,
    color: 'text-red-600 bg-red-50 border-red-200',
    priority: 'urgent' as Priority,
    subject: 'Seguimiento urgente de rendimiento académico',
    body: (name: string) =>
      `${name}, he revisado tu desempeño académico actual y me preocupa que tu promedio se encuentra por debajo del mínimo requerido. Es fundamental que nos reunamos esta semana para analizar la situación y diseñar un plan de acción.\n\nPor favor confirma tu disponibilidad para una asesoría personalizada.\n\nAtt.\nDr. Martínez`,
  },
  {
    id: 'plan_recuperacion',
    label: 'Plan de recuperación',
    icon: BookOpen,
    color: 'text-amber-600 bg-amber-50 border-amber-200',
    priority: 'urgent' as Priority,
    subject: 'Plan de recuperación académica — acción requerida',
    body: (name: string) =>
      `${name}, de acuerdo con tu historial académico, es necesario que establezcamos un plan de recuperación para las materias en riesgo.\n\nTe solicito presentarte a asesoría a la brevedad posible. Juntos definiremos las estrategias más adecuadas para mejorar tu situación académica.\n\nAtt.\nDr. Martínez`,
  },
  {
    id: 'caida_calificacion',
    label: 'Caída de calificación',
    icon: AlertTriangle,
    color: 'text-orange-600 bg-orange-50 border-orange-200',
    priority: 'normal' as Priority,
    subject: 'Alerta: Caída en calificaciones detectada',
    body: (name: string) =>
      `${name}, hemos detectado una disminución significativa en tus calificaciones recientes. Quiero asegurarme de que cuentes con el apoyo necesario.\n\n¿Existe algún factor que esté afectando tu desempeño? Estoy disponible para apoyarte.\n\nAtt.\nDr. Martínez`,
  },
  {
    id: 'asesoria',
    label: 'Invitación a asesoría',
    icon: Calendar,
    color: 'text-blue-600 bg-blue-50 border-blue-200',
    priority: 'normal' as Priority,
    subject: 'Invitación a sesión de asesoría académica',
    body: (name: string) =>
      `${name}, me gustaría agendar una sesión de asesoría para dar seguimiento a tu avance académico del semestre.\n\nLas sesiones están disponibles de lunes a viernes de 2:00 PM a 5:00 PM en mi oficina. Por favor confirma tu asistencia.\n\nAtt.\nDr. Martínez`,
  },
  {
    id: 'recordatorio',
    label: 'Recordatorio grupal',
    icon: Users,
    color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    priority: 'info' as Priority,
    subject: 'Recordatorio importante — Grupo IS-5A',
    body: (_name: string) =>
      `Estimados alumnos del grupo IS-5A,\n\nLes comparto un recordatorio importante relacionado con el calendario académico del semestre actual. Por favor estén atentos a las fechas y cumplan con los requisitos solicitados.\n\nCualquier duda, estoy a sus órdenes.\n\nAtt.\nDr. Martínez`,
  },
  {
    id: 'felicitacion',
    label: 'Felicitación',
    icon: Star,
    color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    priority: 'info' as Priority,
    subject: 'Felicitación por tu desempeño académico',
    body: (name: string) =>
      `${name}, quiero felicitarte por el excelente desempeño que has demostrado este semestre. Tu dedicación y esfuerzo son un ejemplo para el grupo.\n\nSigue así y no dudes en acudir si necesitas orientación para continuar con tu trayectoria académica.\n\nAtt.\nDr. Martínez`,
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const priorityConfig: Record<Priority, { label: string; dot: string; badge: string }> = {
  urgent: { label: 'Urgente', dot: 'bg-red-500', badge: 'text-red-700 bg-red-50 border-red-200' },
  normal: { label: 'Normal', dot: 'bg-blue-500', badge: 'text-blue-700 bg-blue-50 border-blue-200' },
  info: { label: 'Informativo', dot: 'bg-gray-400', badge: 'text-gray-600 bg-gray-50 border-gray-200' },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diff = (now.getTime() - d.getTime()) / 1000;
  if (diff < 86400) return d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
}

function getInitials(name: string) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
}

// ─── Thread helpers ───────────────────────────────────────────────────────────

function groupByStudent(messages: TutorMessage[]) {
  const map = new Map<string, TutorMessage[]>();
  messages.forEach(m => {
    const key = m.studentId;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(m);
  });
  // Return unique threads sorted by latest message
  const threads: { key: string; studentId: string; studentName: string; photo?: string; messages: TutorMessage[] }[] = [];
  map.forEach((msgs, key) => {
    const sorted = [...msgs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    threads.push({ key, studentId: key, studentName: sorted[0].studentName, photo: sorted[0].photo, messages: sorted });
  });
  return threads.sort((a, b) => new Date(b.messages[0].date).getTime() - new Date(a.messages[0].date).getTime());
}

// ─── Compose Modal ────────────────────────────────────────────────────────────

function ComposeModal({
  preStudent,
  preTemplate,
  onClose,
  onSend,
}: {
  preStudent?: Student | null;
  preTemplate?: typeof messageTemplates[0] | null;
  onClose: () => void;
  onSend: (msg: Omit<TutorMessage, 'id' | 'read' | 'direction'>) => void;
}) {
  const [recipientType, setRecipientType] = useState<'individual' | 'group'>(preStudent ? 'individual' : 'individual');
  const [selectedStudentId, setSelectedStudentId] = useState(preStudent?.id ?? '');
  const [subject, setSubject] = useState(preTemplate?.subject ?? '');
  const [body, setBody] = useState(
    preTemplate ? preTemplate.body(preStudent?.name.split(' ')[0] ?? 'Estimado alumno') : ''
  );
  const [priority, setPriority] = useState<Priority>(preTemplate?.priority ?? 'normal');
  const [selectedTemplate, setSelectedTemplate] = useState(preTemplate?.id ?? '');
  const [showTemplates, setShowTemplates] = useState(!preTemplate);

  const recipient = recipientType === 'group'
    ? null
    : mockStudents.find(s => s.id === selectedStudentId);

  function applyTemplate(tpl: typeof messageTemplates[0]) {
    setSelectedTemplate(tpl.id);
    setSubject(tpl.subject);
    const name = recipient?.name.split(' ')[0] ?? 'Estimado alumno';
    setBody(tpl.body(name));
    setPriority(tpl.priority);
    setShowTemplates(false);
  }

  function handleSend() {
    if (!subject.trim() || !body.trim()) return;
    if (recipientType === 'individual' && !selectedStudentId) return;
    const target = recipientType === 'group' ? null : mockStudents.find(s => s.id === selectedStudentId);
    onSend({
      studentId: recipientType === 'group' ? 'all' : selectedStudentId,
      studentName: recipientType === 'group' ? 'Todos los alumnos' : (target?.name ?? ''),
      photo: target?.photo,
      subject,
      body,
      priority,
      date: new Date().toISOString(),
      templateType: selectedTemplate || undefined,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Nueva Notificación</h2>
            <p className="text-xs text-gray-500 mt-0.5">Envía un mensaje de seguimiento a uno o varios alumnos</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {/* Templates */}
          <div>
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              <Sparkles className="w-4 h-4" />
              {showTemplates ? 'Ocultar plantillas' : 'Usar plantilla'}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showTemplates ? 'rotate-180' : ''}`} />
            </button>
            {showTemplates && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3">
                {messageTemplates.map(tpl => {
                  const Icon = tpl.icon;
                  return (
                    <button
                      key={tpl.id}
                      onClick={() => applyTemplate(tpl)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left transition-all hover:shadow-sm ${
                        selectedTemplate === tpl.id ? tpl.color + ' ring-1 ring-current' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="text-xs font-medium text-gray-700">{tpl.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recipient */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-2 block">Destinatario</label>
            <div className="flex gap-2 mb-3">
              {(['individual', 'group'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setRecipientType(t)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    recipientType === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {t === 'individual' ? <User className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
                  {t === 'individual' ? 'Alumno individual' : 'Grupo completo'}
                </button>
              ))}
            </div>

            {recipientType === 'individual' ? (
              <div className="grid grid-cols-1 gap-2">
                {mockStudents.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStudentId(s.id)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border text-left transition-colors ${
                      selectedStudentId === s.id
                        ? 'border-blue-400 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={s.photo} alt={s.name} className="w-7 h-7 rounded-full object-cover border border-gray-200" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{s.name}</p>
                      <p className="text-xs text-gray-500">{s.career} · Prom. {s.average.toFixed(1)}</p>
                    </div>
                    {s.alerts > 0 && (
                      <span className="text-xs text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded-full font-medium">
                        {s.alerts} alerta{s.alerts > 1 ? 's' : ''}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-3 px-4 py-3 bg-indigo-50 border border-indigo-200 rounded-xl">
                <Users className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-medium text-indigo-900">Grupo IS-5A completo</p>
                  <p className="text-xs text-indigo-600">El mensaje se enviará a los 45 alumnos asignados</p>
                </div>
              </div>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-2 block">Prioridad</label>
            <div className="flex gap-2">
              {(Object.entries(priorityConfig) as [Priority, typeof priorityConfig[Priority]][]).map(([key, cfg]) => (
                <button
                  key={key}
                  onClick={() => setPriority(key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    priority === key
                      ? `${cfg.badge} ring-1 ring-current`
                      : 'border-gray-200 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1.5 block">Asunto</label>
            <input
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="Escribe el asunto del mensaje..."
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Body */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1.5 block">Mensaje</label>
            <textarea
              value={body}
              onChange={e => setBody(e.target.value)}
              rows={6}
              placeholder="Escribe tu mensaje aquí..."
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Paperclip className="w-3.5 h-3.5" />
            <span>Se guardará en el historial de conversaciones</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSend}
              disabled={!subject || !body || (recipientType === 'individual' && !selectedStudentId)}
              className="flex items-center gap-2 px-5 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed font-medium"
            >
              <Send className="w-4 h-4" /> Enviar mensaje
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function TutorMessages() {
  const [messages, setMessages] = useState<TutorMessage[]>(initialMessages);
  const [tab, setTab] = useState<Tab>('inbox');
  const [search, setSearch] = useState('');
  const [selectedThread, setSelectedThread] = useState<string | null>('1');
  const [showCompose, setShowCompose] = useState(false);
  const [composeStudent, setComposeStudent] = useState<Student | null>(null);
  const [composeTemplate, setComposeTemplate] = useState<typeof messageTemplates[0] | null>(null);

  // At-risk students
  const atRisk = mockStudents.filter(s => s.average < 7.5 || s.alerts > 0).sort((a, b) => a.average - b.average);

  // Filter messages
  const filteredMessages = messages.filter(m => {
    const q = search.toLowerCase();
    const matchSearch = !q || m.studentName.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q);
    if (tab === 'inbox') return matchSearch && m.direction === 'received';
    if (tab === 'sent') return matchSearch && m.direction === 'sent';
    if (tab === 'alerts') return matchSearch && m.priority === 'urgent';
    return matchSearch;
  });

  const threads = groupByStudent(messages.filter(m => {
    const q = search.toLowerCase();
    return !q || m.studentName.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q);
  }));

  const selectedThreadMsgs = selectedThread
    ? [...messages.filter(m => m.studentId === selectedThread)].sort((a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
      )
    : [];

  const selectedInfo = threads.find(t => t.key === selectedThread);

  function handleSend(msg: Omit<TutorMessage, 'id' | 'read' | 'direction'>) {
    const newMsg: TutorMessage = {
      ...msg,
      id: `m${Date.now()}`,
      read: true,
      direction: 'sent',
    };
    setMessages(prev => [...prev, newMsg]);
    setSelectedThread(msg.studentId);
  }

  function openComposeForStudent(student: Student, tpl?: typeof messageTemplates[0]) {
    setComposeStudent(student);
    setComposeTemplate(tpl ?? null);
    setShowCompose(true);
  }

  const unreadCount = messages.filter(m => !m.read && m.direction === 'received').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mensajes y Notificaciones</h1>
            <p className="text-sm text-gray-500 mt-0.5">Comunícate con tus alumnos y envía alertas de seguimiento</p>
          </div>
          <button
            onClick={() => { setComposeStudent(null); setComposeTemplate(null); setShowCompose(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" /> Nueva notificación
          </button>
        </div>

        {/* At-risk quick panel */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <p className="text-sm font-semibold text-red-800">Alumnos que requieren atención inmediata</p>
            <span className="text-xs text-red-600 bg-red-100 px-2 py-0.5 rounded-full">{atRisk.length} alumnos</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {atRisk.map(student => (
              <div key={student.id} className="flex items-center gap-2 bg-white border border-red-200 rounded-xl px-3 py-2">
                <img src={student.photo} alt={student.name} className="w-6 h-6 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-medium text-gray-900">{student.name.split(' ')[0]} {student.name.split(' ')[1]}</p>
                  <p className={`text-[10px] font-semibold ${student.average < 7 ? 'text-red-600' : 'text-amber-600'}`}>
                    Prom. {student.average.toFixed(1)}
                  </p>
                </div>
                <div className="flex gap-1 ml-1">
                  {messageTemplates.filter(t => ['bajo_rendimiento', 'asesoria', 'plan_recuperacion'].includes(t.id)).map(tpl => {
                    const Icon = tpl.icon;
                    return (
                      <button
                        key={tpl.id}
                        onClick={() => openComposeForStudent(student, tpl)}
                        title={tpl.label}
                        className={`p-1 rounded-lg border ${tpl.color} hover:opacity-80 transition-opacity`}
                      >
                        <Icon className="w-3 h-3" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main 3-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[540px]">

          {/* ── Thread list ── */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden">
            {/* Search + tabs */}
            <div className="p-4 border-b border-gray-100 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Buscar conversación..."
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-1">
                {([
                  { key: 'inbox', label: 'Recibidos', count: unreadCount },
                  { key: 'sent', label: 'Enviados', count: 0 },
                  { key: 'alerts', label: 'Urgentes', count: messages.filter(m => m.priority === 'urgent').length },
                ] as { key: Tab; label: string; count: number }[]).map(t => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {t.label}
                    {t.count > 0 && (
                      <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        tab === t.key ? 'bg-white/20 text-white' : 'bg-red-100 text-red-600'
                      }`}>{t.count}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Thread items */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
              {tab === 'inbox' || tab === 'alerts' ? (
                // Group view for inbox/alerts
                threads
                  .filter(t => {
                    if (tab === 'alerts') return t.messages.some(m => m.priority === 'urgent');
                    return t.messages.some(m => m.direction === 'received');
                  })
                  .map(thread => {
                    const latest = thread.messages[0];
                    const unread = thread.messages.some(m => !m.read && m.direction === 'received');
                    const urgent = thread.messages.some(m => m.priority === 'urgent');
                    return (
                      <button
                        key={thread.key}
                        onClick={() => setSelectedThread(thread.key)}
                        className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${selectedThread === thread.key ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''}`}
                      >
                        <div className="flex items-start gap-3">
                          {thread.photo ? (
                            <img src={thread.photo} alt={thread.studentName} className="w-9 h-9 rounded-full object-cover border border-gray-200 flex-shrink-0" />
                          ) : (
                            <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700 flex-shrink-0">
                              {getInitials(thread.studentName)}
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-0.5">
                              <p className={`text-sm truncate ${unread ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                                {thread.studentName}
                              </p>
                              <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">{formatDate(latest.date)}</span>
                            </div>
                            <p className="text-xs text-gray-500 truncate">{latest.subject}</p>
                            <div className="flex items-center gap-1.5 mt-1">
                              {unread && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                              {urgent && (
                                <span className="flex items-center gap-0.5 text-[10px] text-red-600 font-medium">
                                  <AlertCircle className="w-3 h-3" /> Urgente
                                </span>
                              )}
                              <span className="text-[10px] text-gray-400">{thread.messages.length} mensaje{thread.messages.length > 1 ? 's' : ''}</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })
              ) : (
                // Sent: flat list
                filteredMessages.map(msg => (
                  <button
                    key={msg.id}
                    onClick={() => setSelectedThread(msg.studentId)}
                    className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${selectedThread === msg.studentId ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      {msg.photo ? (
                        <img src={msg.photo} alt={msg.studentName} className="w-8 h-8 rounded-full object-cover border border-gray-200" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">
                          {getInitials(msg.studentName)}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-700 truncate">{msg.studentName}</p>
                          <span className="text-[10px] text-gray-400">{formatDate(msg.date)}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{msg.subject}</p>
                        <span className={`inline-flex items-center gap-1 mt-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full border ${priorityConfig[msg.priority].badge}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${priorityConfig[msg.priority].dot}`} />
                          {priorityConfig[msg.priority].label}
                        </span>
                      </div>
                    </div>
                  </button>
                ))
              )}

              {filteredMessages.length === 0 && threads.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                  <Mail className="w-10 h-10 mb-3 opacity-40" />
                  <p className="text-sm">Sin mensajes</p>
                </div>
              )}
            </div>
          </div>

          {/* ── Conversation thread ── */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden">
            {selectedThread && selectedInfo ? (
              <>
                {/* Thread header */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {selectedInfo.photo ? (
                      <img src={selectedInfo.photo} alt={selectedInfo.studentName} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-sm font-bold text-indigo-700">
                        {getInitials(selectedInfo.studentName)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">{selectedInfo.studentName}</p>
                      {selectedThread !== 'all' && (() => {
                        const st = mockStudents.find(s => s.id === selectedThread);
                        return st ? (
                          <p className="text-xs text-gray-500">{st.career} · Sem. {st.semester} · Prom. {st.average.toFixed(1)}</p>
                        ) : null;
                      })()}
                    </div>
                  </div>
                  {selectedThread !== 'all' && (() => {
                    const st = mockStudents.find(s => s.id === selectedThread);
                    return st ? (
                      <button
                        onClick={() => openComposeForStudent(st)}
                        className="flex items-center gap-1.5 px-3 py-1.5 border border-blue-200 text-blue-600 rounded-xl text-xs font-medium hover:bg-blue-50 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" /> Nuevo mensaje
                      </button>
                    ) : null;
                  })()}
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                  {selectedThreadMsgs.map(msg => {
                    const isSent = msg.direction === 'sent';
                    return (
                      <div key={msg.id} className={`flex gap-3 ${isSent ? 'flex-row-reverse' : ''}`}>
                        {!isSent && (
                          selectedInfo.photo ? (
                            <img src={selectedInfo.photo} alt="" className="w-8 h-8 rounded-full object-cover border border-gray-200 flex-shrink-0 mt-1" />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 flex-shrink-0 mt-1">
                              {getInitials(msg.studentName)}
                            </div>
                          )
                        )}
                        {isSent && (
                          <img src="https://i.pravatar.cc/150?img=12" alt="Tutor" className="w-8 h-8 rounded-full object-cover border border-gray-200 flex-shrink-0 mt-1" />
                        )}
                        <div className={`max-w-[72%] ${isSent ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                          {/* Priority badge on sent */}
                          {isSent && (
                            <span className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border ${priorityConfig[msg.priority].badge}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${priorityConfig[msg.priority].dot}`} />
                              {priorityConfig[msg.priority].label}
                            </span>
                          )}
                          <div className={`rounded-2xl px-4 py-3 ${
                            isSent
                              ? 'bg-blue-600 text-white rounded-tr-none'
                              : 'bg-gray-100 text-gray-800 rounded-tl-none'
                          }`}>
                            <p className={`text-xs font-semibold mb-1 ${isSent ? 'text-blue-100' : 'text-gray-500'}`}>
                              {msg.subject}
                            </p>
                            <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.body}</p>
                          </div>
                          <div className={`flex items-center gap-1.5 text-[10px] text-gray-400 ${isSent ? 'flex-row-reverse' : ''}`}>
                            <span>{new Date(msg.date).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                            {isSent && <CheckCheck className="w-3.5 h-3.5 text-blue-400" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick reply bar */}
                {selectedThread !== 'all' && (() => {
                  const st = mockStudents.find(s => s.id === selectedThread);
                  if (!st) return null;
                  return (
                    <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
                      <p className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        Respuesta rápida con plantilla:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {messageTemplates.filter(t => t.id !== 'recordatorio').map(tpl => {
                          const Icon = tpl.icon;
                          return (
                            <button
                              key={tpl.id}
                              onClick={() => openComposeForStudent(st, tpl)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium ${tpl.color} hover:opacity-80 transition-opacity`}
                            >
                              <Icon className="w-3 h-3" />
                              {tpl.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                <MailOpen className="w-14 h-14 mb-4 opacity-30" />
                <p className="text-base font-medium text-gray-500">Selecciona una conversación</p>
                <p className="text-sm mt-1">O crea un nuevo mensaje para notificar a un alumno</p>
                <button
                  onClick={() => { setComposeStudent(null); setComposeTemplate(null); setShowCompose(true); }}
                  className="flex items-center gap-2 mt-5 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" /> Nueva notificación
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Compose Modal */}
      {showCompose && (
        <ComposeModal
          preStudent={composeStudent}
          preTemplate={composeTemplate}
          onClose={() => setShowCompose(false)}
          onSend={handleSend}
        />
      )}
    </div>
  );
}

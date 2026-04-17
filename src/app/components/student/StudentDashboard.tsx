import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';
import {
  mockSubjects, mockMessages, semesterData,
  curriculumSubjects, CURRENT_SEMESTER,
} from '../../data/mockData';
import {
  BookOpen, TrendingUp, Award, MessageSquare,
  Calendar, AlertCircle, ChevronRight, CheckCircle2,
  Clock, Briefcase, GraduationCap, Lock, Star
} from 'lucide-react';

interface StudentDashboardProps {
  studentName: string;
  onNavigate: (page: string) => void;
}

// ─── Derived Data ─────────────────────────────────────────────────────────────

const currentSubjects = mockSubjects.filter(s => s.period === '2026-1');
const semAvg = parseFloat(
  (currentSubjects.reduce((sum, s) => sum + (s.average || 0), 0) / currentSubjects.length).toFixed(1)
);

// Credit computation from curriculum
const totalCurriculumCredits = curriculumSubjects.reduce((a, s) => a + s.credits, 0);
const approvedCredits = curriculumSubjects
  .filter(s => s.semester < CURRENT_SEMESTER)
  .reduce((a, s) => a + s.credits, 0);
const inProgressCredits = curriculumSubjects
  .filter(s => s.semester === CURRENT_SEMESTER)
  .reduce((a, s) => a + s.credits, 0);
const completionPct = Math.round((approvedCredits / totalCurriculumCredits) * 100);

// Eligibility rules
const SS_THRESHOLD = 0.70;   // Servicio Social: 70% créditos
const PP_THRESHOLD = 0.60;   // Prácticas Profesionales: 60% créditos + sem ≥ 6
const ssEligible = approvedCredits / totalCurriculumCredits >= SS_THRESHOLD;
const ppEligible =
  approvedCredits / totalCurriculumCredits >= PP_THRESHOLD && CURRENT_SEMESTER >= 6;
const ssCreditsPct = Math.min((approvedCredits / (totalCurriculumCredits * SS_THRESHOLD)) * 100, 100);
const ppCreditsPct = Math.min((approvedCredits / (totalCurriculumCredits * PP_THRESHOLD)) * 100, 100);

// Radar data (current subjects)
const radarData = currentSubjects.map(s => ({
  name: s.name.length > 12 ? s.name.slice(0, 12) + '…' : s.name,
  calificacion: s.average ?? 0,
}));

// Historical trend
const trendData = semesterData.map(d => ({ sem: d.semester, avg: d.average }));

// Reminders
const reminders = [
  { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50 border-red-100', label: 'Entrega proyecto · Programación Web', date: '15 Abr 2026' },
  { icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50 border-blue-100', label: 'Examen Final · Cálculo Avanzado', date: '20 Abr 2026' },
  { icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50 border-amber-100', label: 'Evaluación docente', date: '25 Abr 2026' },
];

const unreadMessages = mockMessages.filter(m => !m.read);

// ─── Sub-components ───────────────────────────────────────────────────────────

function EligibilityCard({
  icon: Icon,
  title,
  subtitle,
  eligible,
  creditsPct,
  creditsLabel,
  semesterOk,
  semesterLabel,
  onNavigate,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  eligible: boolean;
  creditsPct: number;
  creditsLabel: string;
  semesterOk: boolean;
  semesterLabel: string;
  onNavigate: (p: string) => void;
}) {
  return (
    <div className={`rounded-2xl border p-5 ${eligible
      ? 'bg-emerald-50 border-emerald-200'
      : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-xl ${eligible ? 'bg-emerald-100' : 'bg-gray-100'}`}>
          <Icon className={`w-5 h-5 ${eligible ? 'text-emerald-600' : 'text-gray-500'}`} />
        </div>
        {eligible ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" /> Elegible
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
            <Lock className="w-3.5 h-3.5" /> No disponible
          </span>
        )}
      </div>

      <p className="font-semibold text-gray-900">{title}</p>
      <p className="text-xs text-gray-500 mt-0.5 mb-4">{subtitle}</p>

      {/* Requirements */}
      <div className="space-y-3">
        {/* Credits bar */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600">{creditsLabel}</span>
            <span className={`font-medium ${creditsPct >= 100 ? 'text-emerald-600' : 'text-gray-700'}`}>
              {Math.round(creditsPct)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${creditsPct >= 100 ? 'bg-emerald-500' : 'bg-blue-400'}`}
              style={{ width: `${creditsPct}%` }}
            />
          </div>
        </div>

        {/* Semester condition */}
        <div className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg border ${
          semesterOk
            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
            : 'bg-gray-50 border-gray-200 text-gray-500'
        }`}>
          {semesterOk
            ? <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
            : <Lock className="w-3.5 h-3.5 flex-shrink-0" />}
          {semesterLabel}
        </div>
      </div>

      {eligible && (
        <button
          onClick={() => onNavigate('curriculum')}
          className="mt-4 w-full text-xs font-medium text-emerald-700 bg-emerald-100 hover:bg-emerald-200 rounded-lg py-2 transition-colors flex items-center justify-center gap-1"
        >
          Ver requisitos completos <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-lg text-sm">
        <p className="text-gray-500 mb-1">{label}</p>
        <p className="font-semibold text-blue-600">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

// ─── Main ─────────────────────────────────────────────────────────────────────

export function StudentDashboard({ studentName, onNavigate }: StudentDashboardProps) {
  const firstName = studentName.split(' ')[0];
  const today = new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* ── Welcome ── */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-blue-400 capitalize">{today}</p>
            <h1 className="text-2xl font-bold text-blue-900 mt-0.5">Hola, {firstName} 👋</h1>
            <p className="text-sm text-blue-400 mt-0.5">Semestre 5 · Ingeniería en Software · 2026-1</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onNavigate('messages')}
              className="relative flex items-center gap-2 px-4 py-2 text-sm bg-white border border-blue-200 text-blue-700 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Mensajes
              {unreadMessages.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {unreadMessages.length}
                </span>
              )}
            </button>
            <button
              onClick={() => onNavigate('curriculum')}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-700 text-white rounded-xl hover:bg-blue-800 transition-colors shadow-md shadow-blue-700/20"
            >
              <GraduationCap className="w-4 h-4" />
              Malla Curricular
            </button>
          </div>
        </div>

        {/* ── KPIs ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              value: semAvg,
              label: 'Promedio semestral',
              sub: semAvg >= 9 ? 'Excelente rendimiento' : semAvg >= 8 ? 'Buen rendimiento' : 'Requiere atención',
              icon: Star,
              color: 'bg-blue-100 text-blue-600',
              valueColor: semAvg >= 9 ? 'text-emerald-600' : semAvg >= 8 ? 'text-blue-600' : 'text-amber-600',
            },
            {
              value: currentSubjects.length,
              label: 'Materias en curso',
              sub: `${currentSubjects.reduce((a, s) => a + s.credits, 0)} créditos este semestre`,
              icon: BookOpen,
              color: 'bg-blue-100 text-blue-700',
              valueColor: 'text-blue-900',
            },
            {
              value: `${approvedCredits}`,
              label: 'Créditos aprobados',
              sub: `${completionPct}% de la carrera completado`,
              icon: Award,
              color: 'bg-emerald-50 text-emerald-600',
              valueColor: 'text-blue-900',
            },
            {
              value: CURRENT_SEMESTER,
              label: 'Semestre actual',
              sub: `${9 - CURRENT_SEMESTER} semestres restantes`,
              icon: TrendingUp,
              color: 'bg-violet-50 text-violet-600',
              valueColor: 'text-blue-900',
            },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="bg-white rounded-2xl border border-blue-100 p-5 flex flex-col gap-3 shadow-sm">
                <div className={`p-2 rounded-lg w-fit ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-3xl font-bold leading-none ${kpi.valueColor}`}>{kpi.value}</p>
                  <p className="text-sm text-blue-500 mt-1">{kpi.label}</p>
                </div>
                <p className="text-xs text-blue-300 border-t border-blue-50 pt-2">{kpi.sub}</p>
              </div>
            );
          })}
        </div>

        {/* ── Servicio / Prácticas ── */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-base font-semibold text-blue-900">Elegibilidad para Servicio y Prácticas</h2>
            <span className="text-xs text-blue-400 bg-blue-100 px-2 py-0.5 rounded-full">Calculado automáticamente</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <EligibilityCard
              icon={GraduationCap}
              title="Servicio Social"
              subtitle="Requisito para titulación. Mínimo 480 horas."
              eligible={ssEligible}
              creditsPct={ssCreditsPct}
              creditsLabel={`Créditos: ${approvedCredits} de ${Math.round(totalCurriculumCredits * SS_THRESHOLD)} requeridos (70%)`}
              semesterOk={CURRENT_SEMESTER >= 5}
              semesterLabel={CURRENT_SEMESTER >= 5 ? 'Semestre mínimo alcanzado (5°)' : 'Se requiere haber cursado al menos el 5° semestre'}
              onNavigate={onNavigate}
            />
            <EligibilityCard
              icon={Briefcase}
              title="Prácticas Profesionales"
              subtitle="Vinculación con empresas. Mínimo 240 horas."
              eligible={ppEligible}
              creditsPct={ppCreditsPct}
              creditsLabel={`Créditos: ${approvedCredits} de ${Math.round(totalCurriculumCredits * PP_THRESHOLD)} requeridos (60%)`}
              semesterOk={CURRENT_SEMESTER >= 6}
              semesterLabel={CURRENT_SEMESTER >= 6 ? 'Semestre mínimo alcanzado (6°)' : `Se requiere el 6° semestre — te falta ${6 - CURRENT_SEMESTER} semestre${6 - CURRENT_SEMESTER > 1 ? 's' : ''}`}
              onNavigate={onNavigate}
            />
          </div>
        </div>

        {/* ── Charts ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* Radar actual */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <h2 className="text-base font-semibold text-blue-900">Desempeño actual por materia</h2>
            <p className="text-xs text-blue-400 mt-0.5 mb-2">Semestre 2026-1</p>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                <PolarGrid stroke="#DBEAFE" />
                <PolarAngleAxis dataKey="name" tick={{ fontSize: 10, fill: '#6B7280' }} />
                <Radar
                  name="Calificación"
                  dataKey="calificacion"
                  stroke="#1d4ed8"
                  fill="#1d4ed8"
                  fillOpacity={0.12}
                  strokeWidth={2}
                  dot={{ fill: '#1d4ed8', r: 3 }}
                />
                <Tooltip
                  formatter={(v: number) => [v.toFixed(1), 'Promedio']}
                  contentStyle={{ borderRadius: 10, border: '1px solid #DBEAFE', fontSize: 12 }}
                />
              </RadarChart>
            </ResponsiveContainer>
            {/* Mini subject list */}
            <div className="space-y-1.5 mt-2 border-t border-blue-50 pt-3">
              {currentSubjects.map(s => (
                <div key={s.id} className="flex items-center justify-between text-xs">
                  <span className="text-blue-500 truncate max-w-[65%]">{s.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-blue-50 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${(s.average ?? 0) >= 9 ? 'bg-emerald-500' : (s.average ?? 0) >= 8 ? 'bg-blue-500' : 'bg-amber-500'}`}
                        style={{ width: `${((s.average ?? 0) / 10) * 100}%` }}
                      />
                    </div>
                    <span className={`font-semibold w-6 text-right ${(s.average ?? 0) >= 9 ? 'text-emerald-600' : (s.average ?? 0) >= 8 ? 'text-blue-600' : 'text-amber-600'}`}>
                      {(s.average ?? 0).toFixed(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trend line */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <h2 className="text-base font-semibold text-blue-900">Evolución de promedio semestral</h2>
            <p className="text-xs text-blue-400 mt-0.5 mb-2">Historial académico completo</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="sem" tick={{ fontSize: 11 }} stroke="#9CA3AF" axisLine={false} tickLine={false} />
                <YAxis domain={[7.8, 9.2]} tick={{ fontSize: 11 }} stroke="#9CA3AF" axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  dot={{ fill: '#2563EB', r: 5, strokeWidth: 0 }}
                  activeDot={{ r: 7 }}
                  name="Promedio"
                />
              </LineChart>
            </ResponsiveContainer>

            {/* Credit progress */}
            <div className="mt-4 pt-4 border-t border-blue-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-500">Avance total de créditos</span>
                <span className="text-sm font-semibold text-blue-900">{approvedCredits + inProgressCredits} / {totalCurriculumCredits}</span>
              </div>
              <div className="h-2.5 bg-blue-50 rounded-full overflow-hidden flex">
                <div className="bg-emerald-500 h-full transition-all duration-700" style={{ width: `${(approvedCredits / totalCurriculumCredits) * 100}%` }} />
                <div className="bg-blue-400 h-full transition-all duration-700" style={{ width: `${(inProgressCredits / totalCurriculumCredits) * 100}%` }} />
              </div>
              <div className="flex items-center gap-4 mt-1.5 text-xs text-blue-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Aprobados ({approvedCredits})</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> En curso ({inProgressCredits})</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Upcoming */}
          <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <h2 className="text-base font-semibold text-blue-900 mb-4">Próximas fechas</h2>
            <div className="space-y-2.5">
              {reminders.map((r, i) => {
                const Icon = r.icon;
                return (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${r.bg}`}>
                    <Icon className={`w-4 h-4 flex-shrink-0 ${r.color}`} />
                    <div className="min-w-0">
                      <p className="text-sm text-gray-800 truncate">{r.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{r.date}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Messages */}
          <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-blue-900">Mensajes recientes</h2>
              <button
                onClick={() => onNavigate('messages')}
                className="text-xs text-blue-600 hover:underline flex items-center gap-0.5"
              >
                Ver todos <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-3">
              {mockMessages.slice(0, 3).map(msg => (
                <div key={msg.id} className={`p-3 rounded-xl border ${msg.read ? 'bg-blue-50/40 border-blue-100' : 'bg-blue-50 border-blue-200'}`}>
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm truncate ${msg.read ? 'text-blue-600' : 'text-blue-900 font-medium'}`}>
                      {msg.subject}
                    </p>
                    {!msg.read && <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />}
                  </div>
                  <p className="text-xs text-blue-400 mt-0.5">{msg.from} · {new Date(msg.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <h2 className="text-base font-semibold text-blue-900 mb-4">Acceso rápido</h2>
            <div className="space-y-2">
              {[
                { icon: GraduationCap, label: 'Malla curricular', sub: `${completionPct}% completado`, page: 'curriculum', color: 'text-violet-500 bg-violet-50' },
                { icon: BookOpen, label: 'Mis materias', sub: 'Gestionar materias inscritas', page: 'enrolled', color: 'text-blue-500 bg-blue-50' },
                { icon: TrendingUp, label: 'Ver calificaciones', sub: 'Todos los parciales', page: 'grades', color: 'text-indigo-500 bg-indigo-50' },
                { icon: Award, label: 'Historial académico', sub: 'Todos los semestres', page: 'history', color: 'text-emerald-500 bg-emerald-50' },
              ].map((action, i) => {
                const Icon = action.icon;
                return (
                  <button
                    key={i}
                    onClick={() => onNavigate(action.page)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors group text-left"
                  >
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-blue-900">{action.label}</p>
                      <p className="text-xs text-blue-400">{action.sub}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-200 group-hover:text-blue-400 transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
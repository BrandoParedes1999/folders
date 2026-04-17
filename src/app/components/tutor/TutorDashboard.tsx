import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend
} from 'recharts';
import { gradeDistribution, mockAlerts, mockStudents, criticalSubjects } from '../../data/mockData';
import {
  AlertCircle, Users, TrendingUp, BookOpen, MessageSquare,
  FileText, Calendar, ChevronRight, ArrowUpRight, ArrowDownRight, Minus
} from 'lucide-react';

interface TutorDashboardProps {
  onNavigate: (page: string) => void;
}

const groupTrendData = [
  { sem: '2024-2', avg: 8.1 },
  { sem: '2025-1', avg: 8.2 },
  { sem: '2025-2', avg: 8.3 },
  { sem: '2026-1', avg: 8.3 },
];

const statusData = [
  { name: 'Excelentes (≥9)', value: 12, color: '#10B981' },
  { name: 'Regulares (7-8.9)', value: 30, color: '#3B82F6' },
  { name: 'En riesgo (<7)', value: 3, color: '#EF4444' },
];

const kpis = [
  {
    value: '45',
    label: 'Alumnos asignados',
    sub: '+2 respecto al semestre anterior',
    icon: Users,
    trend: 'up',
    color: 'blue',
  },
  {
    value: '8.3',
    label: 'Promedio grupal',
    sub: 'Sin cambio vs. semestre anterior',
    icon: TrendingUp,
    trend: 'neutral',
    color: 'indigo',
  },
  {
    value: '12',
    label: 'Alertas activas',
    sub: '+4 nuevas esta semana',
    icon: AlertCircle,
    trend: 'down',
    color: 'amber',
  },
  {
    value: '3',
    label: 'Alumnos críticos',
    sub: 'Promedio por debajo de 7.0',
    icon: BookOpen,
    trend: 'down',
    color: 'red',
  },
];

const colorMap: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600',
  indigo: 'bg-indigo-50 text-indigo-600',
  amber: 'bg-amber-50 text-amber-600',
  red: 'bg-red-50 text-red-600',
};

const TrendIcon = ({ trend }: { trend: string }) => {
  if (trend === 'up') return <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />;
  if (trend === 'down') return <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />;
  return <Minus className="w-3.5 h-3.5 text-gray-400" />;
};

const criticalStudents = mockStudents.filter(s => s.average < 7.5).sort((a, b) => a.average - b.average);
const urgentAlerts = mockAlerts.filter(a => !a.attended).slice(0, 3);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg text-sm">
        <p className="text-gray-600 mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }} className="font-medium">
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function TutorDashboard({ onNavigate }: TutorDashboardProps) {
  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">Dashboard del Tutor</h1>
            <p className="text-sm text-blue-400 mt-0.5">Semestre 2026-1 · Grupo IS-5A</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onNavigate('messages')}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-blue-200 text-blue-700 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Mensajes
            </button>
            <button
              onClick={() => onNavigate('reports')}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors shadow-md shadow-blue-700/20"
            >
              <FileText className="w-4 h-4" />
              Exportar reporte
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="bg-white rounded-xl border border-blue-100 p-5 flex flex-col gap-3 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className={`p-2 rounded-lg ${colorMap[kpi.color]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-blue-300">
                    <TrendIcon trend={kpi.trend} />
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-900 leading-none">{kpi.value}</p>
                  <p className="text-sm text-blue-500 mt-1">{kpi.label}</p>
                </div>
                <p className="text-xs text-blue-300 border-t border-blue-50 pt-2">{kpi.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Grade Distribution */}
          <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-blue-900">Distribución de calificaciones</h2>
              <p className="text-xs text-blue-400 mt-0.5">Alumnos por rango — semestre actual</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={gradeDistribution} barSize={32} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="range" stroke="#9CA3AF" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#9CA3AF" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Alumnos">
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-blue-50">
              {gradeDistribution.map((g, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: g.color }} />
                  {g.range} ({g.count})
                </div>
              ))}
            </div>
          </div>

          {/* Group Trend */}
          <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-blue-900">Evolución del promedio grupal</h2>
              <p className="text-xs text-blue-400 mt-0.5">Últimos 4 semestres</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={groupTrendData} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="sem" stroke="#9CA3AF" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[7.8, 8.6]} stroke="#9CA3AF" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  dot={{ fill: '#2563EB', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                  name="Promedio"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-blue-50 text-xs text-blue-400">
              <span className="w-3 h-0.5 bg-blue-600 rounded-full inline-block" />
              Promedio grupal · Actual: <span className="font-semibold text-blue-700 ml-1">8.3</span>
            </div>
          </div>

          {/* Status pie */}
          <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-blue-900">Estado del grupo</h2>
              <p className="text-xs text-blue-400 mt-0.5">45 alumnos en total</p>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value} alumnos`, '']}
                  contentStyle={{ borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-1">
              {statusData.map((s, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: s.color }} />
                    <span className="text-blue-500">{s.name}</span>
                  </div>
                  <span className="font-medium text-blue-900">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Critical subjects */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-blue-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-blue-900">Materias con mayor índice de reprobación</h2>
                <p className="text-xs text-blue-400 mt-0.5">% de alumnos reprobados este semestre</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart
                layout="vertical"
                data={criticalSubjects}
                margin={{ top: 0, right: 40, left: 8, bottom: 0 }}
                barSize={14}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                <XAxis type="number" domain={[0, 35]} tick={{ fontSize: 11 }} stroke="#9CA3AF" axisLine={false} tickLine={false} unit="%" />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" axisLine={false} tickLine={false} width={140} />
                <Tooltip
                  formatter={(v: number) => [`${v}%`, 'Reprobación']}
                  contentStyle={{ borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 12 }}
                  cursor={{ fill: 'rgba(0,0,0,0.04)' }}
                />
                <Bar dataKey="failRate" radius={[0, 6, 6, 0]} name="% Reprobación">
                  {criticalSubjects.map((_, i) => (
                    <Cell key={i} fill={_.failRate >= 25 ? '#EF4444' : _.failRate >= 20 ? '#F59E0B' : '#3B82F6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            {/* Urgent alerts */}
            <div className="bg-white rounded-xl border border-blue-100 p-5 flex-1 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-semibold text-blue-900">Alertas urgentes</h2>
                <button
                  onClick={() => onNavigate('alerts')}
                  className="text-xs text-blue-600 hover:underline flex items-center gap-0.5"
                >
                  Ver todas <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-2">
                {urgentAlerts.map(alert => (
                  <div
                    key={alert.id}
                    className={`flex items-start gap-2.5 p-3 rounded-lg text-sm ${
                      alert.type === 'critical'
                        ? 'bg-red-50 border border-red-100'
                        : 'bg-amber-50 border border-amber-100'
                    }`}
                  >
                    <AlertCircle
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        alert.type === 'critical' ? 'text-red-500' : 'text-amber-500'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 truncate">{alert.studentName}</p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{alert.message.split(' - ')[0]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-blue-900 mb-3">Acciones rápidas</h3>
              <div className="space-y-2">
                {[
                  { icon: MessageSquare, label: 'Mensaje grupal', page: 'messages', color: 'text-blue-500' },
                  { icon: FileText, label: 'Generar reporte', page: 'reports', color: 'text-indigo-500' },
                  { icon: Calendar, label: 'Agendar asesoría', page: '', color: 'text-emerald-500' },
                ].map((action, i) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => action.page && onNavigate(action.page)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-lg text-sm text-left hover:bg-blue-50 transition-colors group"
                    >
                      <div className={`p-1.5 rounded-md bg-blue-50 group-hover:bg-white ${action.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-blue-700">{action.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-blue-200 ml-auto group-hover:text-blue-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Students at risk table */}
        <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-blue-900">Alumnos que requieren atención</h2>
              <p className="text-xs text-blue-400 mt-0.5">Ordenados por promedio ascendente</p>
            </div>
            <button
              onClick={() => onNavigate('students')}
              className="text-xs text-blue-600 hover:underline flex items-center gap-0.5"
            >
              Ver lista completa <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-blue-50">
            {criticalStudents.map(student => (
              <div key={student.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <img
                    src={student.photo}
                    alt={student.name}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-100"
                  />
                  <div>
                    <p className="text-sm font-medium text-blue-900">{student.name}</p>
                    <p className="text-xs text-blue-400">{student.career} · Sem. {student.semester}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-right">
                    <p className="text-xs text-blue-400">Promedio</p>
                    <p className={`font-semibold ${student.average < 7 ? 'text-red-600' : 'text-amber-600'}`}>
                      {student.average.toFixed(1)}
                    </p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-blue-400">Alertas</p>
                    <p className="font-medium text-blue-700">{student.alerts}</p>
                  </div>
                  <div className="text-right hidden md:block">
                    <p className="text-xs text-blue-400">Créditos</p>
                    <p className="font-medium text-blue-700">{student.totalCredits}</p>
                  </div>
                  <button
                    onClick={() => onNavigate('students')}
                    className="px-3 py-1.5 text-xs bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
                  >
                    Ver detalle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
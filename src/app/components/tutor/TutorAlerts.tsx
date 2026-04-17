import { useState } from 'react';
import { mockAlerts } from '../../data/mockData';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface TutorAlertsProps {
  onViewStudent: (studentId: string) => void;
}

export function TutorAlerts({ onViewStudent }: TutorAlertsProps) {
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'attended'>('all');

  const filteredAlerts = mockAlerts.filter(alert => {
    const matchesPriority = priorityFilter === 'all' || alert.type === priorityFilter;
    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'active' && !alert.attended) ||
      (statusFilter === 'attended' && alert.attended);
    return matchesPriority && matchesStatus;
  });

  const criticalCount = mockAlerts.filter(a => a.type === 'critical' && !a.attended).length;
  const warningCount = mockAlerts.filter(a => a.type === 'warning' && !a.attended).length;
  const infoCount = mockAlerts.filter(a => a.type === 'info' && !a.attended).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-amber-50 border-amber-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-900">Centro de Alertas</h1>
        </div>

        <div className="mb-6 flex gap-4 flex-wrap">
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700"
          >
            <option value="all">Todas las prioridades</option>
            <option value="critical">Críticas</option>
            <option value="warning">Medias</option>
            <option value="info">Bajas</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700"
          >
            <option value="all">Todos los estados</option>
            <option value="active">Activas</option>
            <option value="attended">Atendidas</option>
          </select>

          <select className="px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
            <option>Última semana</option>
            <option>Último mes</option>
            <option>Todo el período</option>
          </select>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
            <div className="text-4xl font-bold text-red-600">{criticalCount}</div>
            <div className="text-sm text-blue-600 mt-2">Críticas</div>
            <div className="text-xs text-blue-400 mt-1">Promedio {'<'}7</div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
            <div className="text-4xl font-bold text-amber-600">{warningCount}</div>
            <div className="text-sm text-blue-600 mt-2">Medias</div>
            <div className="text-xs text-blue-400 mt-1">Promedio 7-8</div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
            <div className="text-4xl font-bold text-blue-600">{infoCount}</div>
            <div className="text-sm text-blue-600 mt-2">Bajas</div>
            <div className="text-xs text-blue-400 mt-1">Asistencia</div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-4">CRÍTICAS (Requieren atención inmediata)</h2>
            <div className="space-y-3">
              {filteredAlerts
                .filter(a => a.type === 'critical')
                .map(alert => (
                  <div
                    key={alert.id}
                    className={`bg-white rounded-xl border p-4 shadow-sm ${getBgColor(alert.type)}`}
                  >
                    <div className="flex items-start gap-3">
                      {getIcon(alert.type)}
                      <div className="flex-1">
                        <p className="font-medium text-blue-900">
                          {alert.studentName} - {alert.message.split(' - ')[0]}
                        </p>
                        {alert.message.includes(' - ') && (
                          <p className="text-sm text-blue-600 mt-1">
                            {alert.message.split(' - ')[1]}
                          </p>
                        )}
                        <p className="text-xs text-blue-400 mt-2">
                          Generada: {new Date(alert.date).toLocaleDateString('es-MX')}
                        </p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => onViewStudent(alert.studentId)}
                          className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-100 rounded-lg transition-colors font-medium"
                        >
                          Ver Detalle
                        </button>
                        <button className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-100 rounded-lg transition-colors font-medium">
                          Enviar Mensaje
                        </button>
                        <button className="px-3 py-1.5 text-sm text-blue-500 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200">
                          Marcar atendida
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {filteredAlerts.filter(a => a.type === 'warning').length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-blue-900 mb-4">MEDIAS (Monitorear)</h2>
              <div className="space-y-3">
                {filteredAlerts
                  .filter(a => a.type === 'warning')
                  .map(alert => (
                    <div
                      key={alert.id}
                      className={`bg-white rounded-xl border p-4 shadow-sm ${getBgColor(alert.type)}`}
                    >
                      <div className="flex items-start gap-3">
                        {getIcon(alert.type)}
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">
                            {alert.studentName} - {alert.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">
                            Generada: {new Date(alert.date).toLocaleDateString('es-MX')}
                          </p>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button
                            onClick={() => onViewStudent(alert.studentId)}
                            className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-100 rounded-lg transition-colors font-medium"
                          >
                            Ver Detalle
                          </button>
                          <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                            Marcar atendida
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-md font-bold text-gray-900 mb-4">Configurar Reglas de Alerta</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-gray-300" />
              <span className="text-sm text-gray-700">Generar alerta cuando promedio {'<'} 7.0 en cualquier materia</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-gray-300" />
              <span className="text-sm text-gray-700">Generar alerta cuando promedio semestral {'<'} 8.0</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-gray-300" />
              <span className="text-sm text-gray-700">Más de 3 faltas en un mes</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-gray-300" />
              <span className="text-sm text-gray-700">Calificación con caída {'>'} 1.0 punto vs. parcial anterior</span>
            </label>
          </div>
          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            Guardar Configuración
          </button>
        </div>
      </main>
    </div>
  );
}
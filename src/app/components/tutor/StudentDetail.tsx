import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { mockStudents, mockSubjects, semesterData } from '../../data/mockData';
import { AlertCircle, ArrowLeft, Mail, Calendar } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface StudentDetailProps {
  studentId: string;
  onBack: () => void;
}

export function StudentDetail({ studentId, onBack }: StudentDetailProps) {
  const student = mockStudents.find(s => s.id === studentId);

  if (!student) {
    return <div>Alumno no encontrado</div>;
  }

  const currentSubjects = mockSubjects.slice(0, 4);

  const subjectGrades = currentSubjects.map(s => ({
    name: s.name.split(' ')[0],
    grade: s.average || 0
  }));

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Volver a Lista de Alumnos
        </button>

        <div className="bg-white rounded-xl border border-blue-100 p-6 mb-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <img
                src={student.photo}
                alt={student.name}
                className="w-20 h-20 rounded-full ring-4 ring-blue-100"
              />
              <div>
                <h1 className="text-2xl font-bold text-blue-900">{student.name}</h1>
                <p className="text-blue-500 mt-1">
                  Matrícula: {student.matricula} | Semestre: {student.semester}to |
                  Promedio Global: <span className="font-bold text-blue-700">{student.average.toFixed(1)}</span>
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              {student.alerts > 0 && (
                <div className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium text-sm">
                  {student.alerts} Alertas Activas
                </div>
              )}
              <button className="px-4 py-2 border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center gap-2">
                <Mail size={16} />
                Enviar Mensaje
              </button>
              <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium flex items-center gap-2">
                <Calendar size={16} />
                Programar Asesoría
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-blue-900 mb-6">Métricas Clave</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-blue-400 mb-1">Promedio Actual</p>
                  <p className={`text-2xl font-bold ${
                    student.average < 7 ? 'text-red-600' : student.average < 8 ? 'text-amber-600' : 'text-emerald-600'
                  }`}>
                    {student.average.toFixed(1)}
                  </p>
                  <div className="mt-1 px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-medium inline-block">
                    Bajo
                  </div>
                </div>
                <div>
                  <p className="text-xs text-blue-400 mb-1">Créditos Cursados</p>
                  <p className="text-2xl font-bold text-blue-900">{student.totalCredits}/120</p>
                </div>
                <div>
                  <p className="text-xs text-blue-400 mb-1">Materias Reprobadas</p>
                  <p className="text-2xl font-bold text-blue-900">2</p>
                </div>
                <div>
                  <p className="text-xs text-blue-400 mb-1">% Asistencia</p>
                  <p className="text-2xl font-bold text-blue-900">85%</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-blue-900 mb-4">Materias Actuales</h2>
              <div className="overflow-hidden rounded-xl border border-blue-100">
                <table className="w-full">
                  <thead className="bg-blue-50 border-b border-blue-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-blue-700">Materia</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-blue-700">Calif.</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-blue-700">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50">
                    {currentSubjects.map(subject => (
                      <tr key={subject.id} className="hover:bg-blue-50/50">
                        <td className="px-4 py-3 text-sm text-blue-900">{subject.name}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-sm font-bold ${
                            (subject.average || 0) < 7 ? 'text-red-600' : 'text-blue-900'
                          }`}>
                            {subject.average?.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {(subject.average || 0) < 7 ? (
                            <AlertCircle className="w-4 h-4 text-red-500 mx-auto" />
                          ) : (
                            <span className="text-emerald-500">✓</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-blue-900 mb-6">Evolución de Rendimiento</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={semesterData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DBEAFE" />
                  <XAxis
                    dataKey="semester"
                    stroke="#93C5FD"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis
                    domain={[0, 10]}
                    stroke="#93C5FD"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #DBEAFE',
                      borderRadius: '8px',
                      padding: '8px 12px'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="average"
                    stroke="#1d4ed8"
                    strokeWidth={3}
                    dot={{ fill: '#1d4ed8', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-blue-900 mb-6">Calificaciones por Materia</h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={subjectGrades} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DBEAFE" />
                  <XAxis
                    dataKey="name"
                    stroke="#93C5FD"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis
                    domain={[0, 10]}
                    stroke="#93C5FD"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #DBEAFE',
                      borderRadius: '8px',
                      padding: '8px 12px'
                    }}
                  />
                  <Bar dataKey="grade" radius={[8, 8, 0, 0]}>
                    {subjectGrades.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.grade < 7 ? '#DC2626' : '#1d4ed8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-blue-900 mb-4">Alertas Activas</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-red-800">Calificación baja en Cálculo II</p>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-red-800">3 faltas en el mes</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-blue-900 mb-4">Última Interacción</h3>
              <div className="space-y-3 text-xs">
                <div>
                  <p className="text-blue-400">Mensaje enviado:</p>
                  <p className="font-medium text-blue-900">08 Abr 2026</p>
                </div>
                <div>
                  <p className="text-blue-400">Asesoría:</p>
                  <p className="font-medium text-blue-900">01 Abr 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-4">
          <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Ver Historial Completo
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            Generar Reporte Individual
          </button>
        </div>
      </main>
    </div>
  );
}
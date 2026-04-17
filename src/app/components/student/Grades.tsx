import { useState } from 'react';
import { StatusBadge } from '../common/StatusBadge';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface GradesProps {}

export function Grades({}: GradesProps) {
  const [expandedSemester, setExpandedSemester] = useState<string>('2026-1');

  const semesters = [
    {
      id: '2026-1',
      average: 8.7,
      credits: 24,
      subjects: [
        { name: 'Cálculo II', p1: 8.0, p2: 8.5, p3: 9.0, final: 8.5, avg: 8.5, status: 'in-progress' as const },
        { name: 'Programación Web', p1: 9.0, p2: 9.0, p3: 9.5, final: 9.0, avg: 9.0, status: 'in-progress' as const },
        { name: 'Bases de Datos', p1: 7.5, p2: 8.0, p3: 8.0, final: 7.8, avg: 7.8, status: 'in-progress' as const },
        { name: 'Arquitectura Software', p1: 8.5, p2: 8.0, p3: undefined, final: 8.2, avg: 8.2, status: 'in-progress' as const },
        { name: 'Ingeniería Software', p1: 9.0, p2: 9.5, p3: undefined, final: 9.2, avg: 9.2, status: 'in-progress' as const },
        { name: 'Redes de Computadoras', p1: 8.0, p2: 8.5, p3: undefined, final: 8.3, avg: 8.3, status: 'in-progress' as const }
      ]
    },
    {
      id: '2025-2',
      average: 8.4,
      credits: 22,
      subjects: [
        { name: 'Cálculo I', p1: 8.0, p2: 8.5, p3: 8.5, final: 8.3, avg: 8.3, status: 'approved' as const },
        { name: 'Programación Orientada a Objetos', p1: 9.0, p2: 9.0, p3: 9.0, final: 9.0, avg: 9.0, status: 'approved' as const },
        { name: 'Estructuras de Datos', p1: 7.8, p2: 8.0, p3: 8.2, final: 8.0, avg: 8.0, status: 'approved' as const },
        { name: 'Sistemas Operativos', p1: 8.5, p2: 8.0, p3: 8.5, final: 8.3, avg: 8.3, status: 'approved' as const },
        { name: 'Matemáticas Discretas', p1: 8.0, p2: 8.5, p3: 9.0, final: 8.5, avg: 8.5, status: 'approved' as const }
      ]
    },
    {
      id: '2025-1',
      average: 8.2,
      credits: 20,
      subjects: [
        { name: 'Fundamentos de Programación', p1: 8.0, p2: 8.5, p3: 8.5, final: 8.3, avg: 8.3, status: 'approved' as const },
        { name: 'Álgebra', p1: 7.5, p2: 8.0, p3: 8.0, final: 7.8, avg: 7.8, status: 'approved' as const },
        { name: 'Introducción a la Ingeniería', p1: 9.0, p2: 9.0, p3: 9.0, final: 9.0, avg: 9.0, status: 'approved' as const },
        { name: 'Física I', p1: 7.0, p2: 8.0, p3: 8.5, final: 7.8, avg: 7.8, status: 'approved' as const },
        { name: 'Química General', p1: 8.5, p2: 8.5, p3: 8.0, final: 8.3, avg: 8.3, status: 'approved' as const }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-900">Historial de Calificaciones</h1>
        </div>

        <div className="flex gap-4 mb-6">
          <select className="px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
            <option>Todos los semestres</option>
            <option>2026-1</option>
            <option>2025-2</option>
            <option>2025-1</option>
          </select>
          <select className="px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
            <option>Ordenar por: Materia</option>
            <option>Ordenar por: Calificación</option>
          </select>
        </div>

        <div className="space-y-4">
          {semesters.map(semester => (
            <div key={semester.id} className="bg-white rounded-xl border border-blue-100 overflow-hidden shadow-sm">
              <button
                onClick={() => setExpandedSemester(expandedSemester === semester.id ? '' : semester.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {expandedSemester === semester.id ? (
                    <ChevronDown className="w-5 h-5 text-blue-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-blue-500" />
                  )}
                  <span className="font-bold text-blue-900">Semestre {semester.id}</span>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <span className="text-blue-500">
                    Promedio: <span className="font-bold text-blue-700">{semester.average}</span>
                  </span>
                  <span className="text-blue-400">
                    {semester.credits} Créditos
                  </span>
                </div>
              </button>

              {expandedSemester === semester.id && (
                <div className="border-t border-blue-100">
                  <table className="w-full">
                    <thead className="bg-blue-50 border-b border-blue-100">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-medium text-blue-700">Materia</th>
                        <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">P1</th>
                        <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">P2</th>
                        <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">P3</th>
                        <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Final</th>
                        <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Promedio</th>
                        <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-50">
                      {semester.subjects.map((subject, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/50 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-blue-900">{subject.name}</td>
                          <td className="px-6 py-4 text-sm text-center text-blue-700">
                            {subject.p1 ? subject.p1.toFixed(1) : '-'}
                          </td>
                          <td className="px-6 py-4 text-sm text-center text-blue-700">
                            {subject.p2 ? subject.p2.toFixed(1) : '-'}
                          </td>
                          <td className="px-6 py-4 text-sm text-center text-blue-700">
                            {subject.p3 ? subject.p3.toFixed(1) : '-'}
                          </td>
                          <td className="px-6 py-4 text-sm text-center text-blue-700">
                            {subject.final ? subject.final.toFixed(1) : '-'}
                          </td>
                          <td className="px-6 py-4 text-sm text-center font-bold text-blue-900">
                            {subject.avg.toFixed(1)}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <StatusBadge status={subject.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="px-6 py-4 bg-blue-50 border-t border-blue-100">
                    <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                      Editar Calificaciones
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-semibold shadow-md shadow-blue-700/20">
            Descargar Historial PDF
          </button>
        </div>
      </main>
    </div>
  );
}
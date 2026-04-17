import { useState } from 'react';
import { mockStudents } from '../../data/mockData';
import { AlertBadge } from '../common/AlertBadge';
import { Search } from 'lucide-react';

interface StudentListProps {
  onViewStudent: (studentId: string) => void;
}

export function StudentList({ onViewStudent }: StudentListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [alertFilter, setAlertFilter] = useState('all');

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.matricula.includes(searchTerm);
    const matchesSemester = semesterFilter === 'all' || student.semester.toString() === semesterFilter;
    const matchesAlert = alertFilter === 'all' || (alertFilter === 'with-alerts' && student.alerts > 0);

    return matchesSearch && matchesSemester && matchesAlert;
  });

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-900">Mis Alumnos</h1>
        </div>

        <div className="mb-6 space-y-4">
          <div className="flex gap-4 flex-wrap">
            <select
              value={semesterFilter}
              onChange={(e) => setSemesterFilter(e.target.value)}
              className="px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700"
            >
              <option value="all">Todos los semestres</option>
              <option value="5">Semestre 5</option>
              <option value="4">Semestre 4</option>
              <option value="3">Semestre 3</option>
            </select>

            <select
              value={alertFilter}
              onChange={(e) => setAlertFilter(e.target.value)}
              className="px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700"
            >
              <option value="all">Todas las alertas</option>
              <option value="with-alerts">Con alertas</option>
            </select>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-300" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre o matrícula..."
              className="w-full pl-10 pr-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-900 placeholder-blue-300"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-blue-100 overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-blue-50 border-b border-blue-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-blue-700">Alumno</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-blue-700">Matrícula</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Semestre</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Promedio</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Alertas</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-blue-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={student.photo}
                        alt={student.name}
                        className="w-10 h-10 rounded-full ring-2 ring-blue-100"
                      />
                      <div>
                        <p className="text-sm font-medium text-blue-900">{student.name}</p>
                        <p className="text-xs text-blue-400">{student.career}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-blue-700">{student.matricula}</td>
                  <td className="px-6 py-4 text-sm text-center text-blue-700">{student.semester}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`text-sm font-bold ${
                        student.average < 7
                          ? 'text-red-600'
                          : student.average < 8
                          ? 'text-amber-600'
                          : 'text-emerald-600'
                      }`}
                    >
                      {student.average.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {student.alerts > 0 ? (
                        <AlertBadge count={student.alerts} />
                      ) : (
                        <span className="text-sm text-blue-200">-</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onViewStudent(student.id)}
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium px-3 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
                    >
                      Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="px-6 py-4 bg-blue-50 border-t border-blue-100 flex justify-between items-center">
            <p className="text-sm text-blue-500">
              Mostrando {filteredStudents.length} de {mockStudents.length} alumnos
            </p>
            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Exportar Lista
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
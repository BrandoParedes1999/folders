import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StatusBadge } from '../common/StatusBadge';
import { semesterData } from '../../data/mockData';

export function AcademicHistory() {
  const totalSemesters = 5;
  const totalSubjects = 28;
  const totalCredits = 112;
  const overallAverage = 8.5;

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-900">Historial Académico</h1>
          <p className="text-blue-400 mt-1">Evolución completa de tu rendimiento académico</p>
        </div>

        <div className="bg-white rounded-xl border border-blue-100 p-6 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-blue-900 mb-6">Evolución de Promedio Semestral</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={semesterData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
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
                  padding: '12px'
                }}
                labelStyle={{ fontWeight: 'bold', marginBottom: '4px', color: '#1e3a8a' }}
              />
              <Line
                type="monotone"
                dataKey="average"
                stroke="#1d4ed8"
                strokeWidth={3}
                dot={{ fill: '#1d4ed8', r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-blue-100 overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-blue-50 border-b border-blue-100">
            <h2 className="text-lg font-bold text-blue-900">Resumen Académico Completo</h2>
          </div>

          <table className="w-full">
            <thead className="bg-blue-50 border-b border-blue-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-blue-700">Semestre</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Materias</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Créditos</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Promedio</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-blue-700">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {semesterData.map((sem, idx) => (
                <tr key={sem.semester} className="hover:bg-blue-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-blue-900">{sem.semester}</td>
                  <td className="px-6 py-4 text-sm text-center text-blue-700">{sem.subjects}</td>
                  <td className="px-6 py-4 text-sm text-center text-blue-700">{sem.credits}</td>
                  <td className="px-6 py-4 text-sm text-center font-bold text-blue-900">
                    {sem.average.toFixed(1)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={idx === 4 ? 'active' : 'completed'} />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-blue-50 border-t-2 border-blue-200">
              <tr>
                <td className="px-6 py-4 text-sm font-bold text-blue-900">TOTALES</td>
                <td className="px-6 py-4 text-sm text-center font-bold text-blue-900">{totalSubjects}</td>
                <td className="px-6 py-4 text-sm text-center font-bold text-blue-900">{totalCredits}</td>
                <td className="px-6 py-4 text-sm text-center font-bold text-blue-700">
                  {overallAverage.toFixed(1)}
                </td>
                <td className="px-6 py-4"></td>
              </tr>
            </tfoot>
          </table>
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
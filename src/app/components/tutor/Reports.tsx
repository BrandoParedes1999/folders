import { useState } from 'react';
import { FileText, FileSpreadsheet, CheckCircle } from 'lucide-react';

export function Reports() {
  const [step, setStep] = useState(1);
  const [reportType, setReportType] = useState<'individual' | 'group' | 'comparative' | null>(null);
  const [format, setFormat] = useState<'pdf' | 'excel' | 'both'>('pdf');
  const [generated, setGenerated] = useState(false);

  const handleTypeSelect = (type: 'individual' | 'group' | 'comparative') => {
    setReportType(type);
    setStep(2);
  };

  const handleGenerate = () => {
    setTimeout(() => {
      setGenerated(true);
      setStep(4);
    }, 1500);
  };

  if (step === 4 && generated) {
    return (
      <div className="min-h-screen bg-[#f0f7ff]">
        <main className="max-w-4xl mx-auto px-6 py-8">
          <div className="bg-white rounded-xl border border-blue-100 p-12 text-center shadow-sm">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-blue-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Reporte generado exitosamente</h2>
            <p className="text-blue-400 mb-8">Tus archivos están listos para descargar</p>

            <div className="space-y-3 max-w-md mx-auto mb-8">
              {(format === 'pdf' || format === 'both') && (
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-red-500" />
                    <div className="text-left">
                      <p className="text-sm font-medium text-blue-900">Reporte_Grupal_2026-04-11.pdf</p>
                      <p className="text-xs text-blue-400">2.3 MB</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium text-sm">
                    Descargar
                  </button>
                </div>
              )}
              {(format === 'excel' || format === 'both') && (
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <FileSpreadsheet className="w-8 h-8 text-emerald-600" />
                    <div className="text-left">
                      <p className="text-sm font-medium text-blue-900">Reporte_Grupal_2026-04-11.xlsx</p>
                      <p className="text-xs text-blue-400">124 KB</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium text-sm">
                    Descargar
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setStep(1);
                setReportType(null);
                setGenerated(false);
              }}
              className="px-6 py-2 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Generar Otro Reporte
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900">Generación de Reportes</h1>
          <p className="text-blue-400 mt-1">Paso {step} de 3</p>
        </div>

        <div className="flex justify-between items-center mb-8">
          {[1, 2, 3].map(num => (
            <div key={num} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  num <= step
                    ? 'bg-blue-700 text-white'
                    : 'bg-blue-100 text-blue-300'
                }`}
              >
                {num}
              </div>
              {num < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded-full ${
                    num < step ? 'bg-blue-700' : 'bg-blue-100'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-blue-100 p-8 shadow-sm">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-blue-900 mb-6">Selecciona el Tipo de Reporte</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => handleTypeSelect('individual')}
                  className="p-6 border-2 border-blue-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="text-3xl mb-3">📊</div>
                  <h3 className="font-bold text-blue-900 mb-2">Individual</h3>
                  <p className="text-sm text-blue-400">
                    Detalle completo de un alumno específico
                  </p>
                </button>

                <button
                  onClick={() => handleTypeSelect('group')}
                  className="p-6 border-2 border-blue-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="text-3xl mb-3">📈</div>
                  <h3 className="font-bold text-blue-900 mb-2">Grupal</h3>
                  <p className="text-sm text-blue-400">
                    Estadísticas del grupo asignado
                  </p>
                </button>

                <button
                  onClick={() => handleTypeSelect('comparative')}
                  className="p-6 border-2 border-blue-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="text-3xl mb-3">📉</div>
                  <h3 className="font-bold text-blue-900 mb-2">Comparativo</h3>
                  <p className="text-sm text-blue-400">
                    Análisis entre semestres/grupos
                  </p>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-blue-900 mb-6">Configura los Parámetros</h2>
              <div className="space-y-6">
                {reportType === 'individual' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Alumno
                      </label>
                      <select className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
                        <option>Seleccionar alumno...</option>
                        <option>María González López</option>
                        <option>Juan Pérez Martínez</option>
                        <option>Ana Torres Rodríguez</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Periodo
                      </label>
                      <select className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
                        <option>Semestre actual</option>
                        <option>Últimos 2 semestres</option>
                        <option>Histórico completo</option>
                      </select>
                    </div>
                  </>
                )}

                {reportType === 'group' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Periodo
                      </label>
                      <select className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
                        <option>2026-1 (Actual)</option>
                        <option>2025-2</option>
                        <option>2025-1</option>
                      </select>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-800 mb-3">Incluir:</p>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded border-blue-300 text-blue-600" />
                          <span className="text-sm text-blue-700">Distribución de calificaciones</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded border-blue-300 text-blue-600" />
                          <span className="text-sm text-blue-700">Gráficos de tendencia</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded border-blue-300 text-blue-600" />
                          <span className="text-sm text-blue-700">Lista de alertas activas</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded border-blue-300 text-blue-600" />
                          <span className="text-sm text-blue-700">Detalle por alumno</span>
                        </label>
                      </div>
                    </div>
                  </>
                )}

                {reportType === 'comparative' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Comparar
                      </label>
                      <select className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
                        <option>Semestres</option>
                        <option>Grupos</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Desde
                        </label>
                        <select className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
                          <option>2025-1</option>
                          <option>2025-2</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-800 mb-2">
                          Hasta
                        </label>
                        <select className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-400 outline-none bg-white text-blue-700">
                          <option>2026-1</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex gap-4 mt-8 pt-6 border-t border-blue-100">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-2 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                >
                  Anterior
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-semibold"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-blue-900 mb-6">Formato de Exportación</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-3 p-4 border-2 border-blue-100 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                  <input
                    type="radio"
                    name="format"
                    value="pdf"
                    checked={format === 'pdf'}
                    onChange={() => setFormat('pdf')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div>
                    <p className="font-medium text-blue-900">PDF - Reporte imprimible con gráficos</p>
                    <p className="text-sm text-blue-400">Ideal para presentaciones y archivo</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-blue-100 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                  <input
                    type="radio"
                    name="format"
                    value="excel"
                    checked={format === 'excel'}
                    onChange={() => setFormat('excel')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div>
                    <p className="font-medium text-blue-900">Excel - Datos tabulares para análisis</p>
                    <p className="text-sm text-blue-400">Permite manipulación de datos</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-blue-100 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                  <input
                    type="radio"
                    name="format"
                    value="both"
                    checked={format === 'both'}
                    onChange={() => setFormat('both')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div>
                    <p className="font-medium text-blue-900">Ambos formatos</p>
                    <p className="text-sm text-blue-400">PDF y Excel incluidos</p>
                  </div>
                </label>

                <div className="pt-4 border-t border-blue-100">
                  <p className="text-sm font-medium text-gray-700 mb-3">Opciones adicionales:</p>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                      <span className="text-sm text-gray-700">Incluir logo institucional</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                      <span className="text-sm text-gray-700">Firma digital del tutor</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm text-gray-700">Enviar copia por email</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8 pt-6 border-t border-blue-100">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-2 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                >
                  Anterior
                </button>
                <button
                  onClick={handleGenerate}
                  className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-semibold"
                >
                  Generar Reporte
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
import { useState } from 'react';
import { mockSubjects, type Subject } from '../../data/mockData';
import {
  Edit3, Trash2, Save, X, BookOpen, Calendar, User,
  Clock, MapPin, Award, AlertCircle, CheckCircle2
} from 'lucide-react';

interface EnrolledSubjectsProps {
  onBack?: () => void;
}

export function EnrolledSubjects({ onBack }: EnrolledSubjectsProps) {
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Subject>>({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const currentSubjects = subjects.filter(s => s.period === '2026-1');
  const totalCredits = currentSubjects.reduce((sum, s) => sum + s.credits, 0);
  const avgGrade = currentSubjects.reduce((sum, s) => sum + (s.average || 0), 0) / currentSubjects.length;

  function handleEdit(subject: Subject) {
    setEditingId(subject.id);
    setEditForm({
      partial1: subject.partial1,
      partial2: subject.partial2,
      partial3: subject.partial3,
      final: subject.final,
    });
  }

  function handleSave() {
    if (!editingId) return;

    setSubjects(prev => prev.map(s => {
      if (s.id === editingId) {
        const p1 = editForm.partial1 || 0;
        const p2 = editForm.partial2 || 0;
        const p3 = editForm.partial3 || 0;
        const validGrades = [p1, p2, p3].filter(g => g > 0);
        const avg = validGrades.length > 0
          ? validGrades.reduce((sum, g) => sum + g, 0) / validGrades.length
          : 0;

        return {
          ...s,
          partial1: editForm.partial1,
          partial2: editForm.partial2,
          partial3: editForm.partial3,
          final: editForm.final,
          average: parseFloat(avg.toFixed(1)),
        };
      }
      return s;
    }));

    setEditingId(null);
    setEditForm({});
  }

  function handleCancel() {
    setEditingId(null);
    setEditForm({});
  }

  function handleDelete(id: string) {
    setSubjects(prev => prev.filter(s => s.id !== id));
    setShowDeleteConfirm(null);
  }

  function handleEditChange(field: keyof Subject, value: number | undefined) {
    setEditForm(prev => ({ ...prev, [field]: value }));
  }

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Mis Materias</h1>
          <p className="text-sm text-blue-400 mt-0.5">Gestiona tus materias inscritas, edita calificaciones o da de baja materias.</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 rounded-xl">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-900">{currentSubjects.length}</p>
                <p className="text-sm text-blue-400">Materias inscritas</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-50 rounded-xl">
                <Award className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-900">{totalCredits}</p>
                <p className="text-sm text-blue-400">Créditos totales</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-violet-50 rounded-xl">
                <Award className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-900">{avgGrade.toFixed(1)}</p>
                <p className="text-sm text-blue-400">Promedio semestral</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium">Periodo actual: 2026-1</p>
            <p className="text-blue-500 mt-0.5">Puedes editar calificaciones o dar de baja materias hasta el 30 de abril de 2026.</p>
          </div>
        </div>

        {/* Subjects list */}
        <div className="space-y-4">
          {currentSubjects.length === 0 ? (
            <div className="bg-white rounded-2xl border border-blue-100 p-12 text-center shadow-sm">
              <BookOpen className="w-12 h-12 text-blue-200 mx-auto mb-3" />
              <p className="text-blue-400">No tienes materias inscritas en este semestre.</p>
              <p className="text-sm text-blue-300 mt-1">Ve a la Malla Curricular para inscribir materias.</p>
            </div>
          ) : (
            currentSubjects.map(subject => {
              const isEditing = editingId === subject.id;

              return (
                <div key={subject.id} className="bg-white rounded-2xl border border-blue-100 overflow-hidden shadow-sm">
                  {/* Subject header */}
                  <div className="p-5 border-b border-blue-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-blue-900">{subject.name}</h3>
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                            {subject.code}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-blue-400">
                          <span className="flex items-center gap-1.5">
                            <User className="w-4 h-4" />
                            {subject.professor}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Award className="w-4 h-4" />
                            {subject.credits} créditos
                          </span>
                          {subject.schedule && (
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4" />
                              {subject.schedule}
                            </span>
                          )}
                          {subject.classroom && (
                            <span className="flex items-center gap-1.5">
                              <MapPin className="w-4 h-4" />
                              {subject.classroom}
                            </span>
                          )}
                        </div>
                      </div>

                      {!isEditing && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(subject)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
                          >
                            <Edit3 className="w-4 h-4" />
                            Editar
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(subject.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Dar de baja
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Grades section */}
                  <div className="p-5">
                    {isEditing ? (
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-3">Editar calificaciones</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <label className="block text-xs text-gray-500 mb-1.5">Parcial 1</label>
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.1"
                              value={editForm.partial1 ?? ''}
                              onChange={e => handleEditChange('partial1', e.target.value ? parseFloat(e.target.value) : undefined)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                              placeholder="0.0"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1.5">Parcial 2</label>
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.1"
                              value={editForm.partial2 ?? ''}
                              onChange={e => handleEditChange('partial2', e.target.value ? parseFloat(e.target.value) : undefined)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                              placeholder="0.0"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1.5">Parcial 3</label>
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.1"
                              value={editForm.partial3 ?? ''}
                              onChange={e => handleEditChange('partial3', e.target.value ? parseFloat(e.target.value) : undefined)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                              placeholder="0.0"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1.5">Final</label>
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.1"
                              value={editForm.final ?? ''}
                              onChange={e => handleEditChange('final', e.target.value ? parseFloat(e.target.value) : undefined)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                              placeholder="0.0"
                            />
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={handleCancel}
                            className="flex items-center gap-1.5 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <X className="w-4 h-4" />
                            Cancelar
                          </button>
                          <button
                            onClick={handleSave}
                            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            <Save className="w-4 h-4" />
                            Guardar cambios
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="text-center">
                          <p className="text-xs text-gray-500 mb-1">Parcial 1</p>
                          <p className={`text-xl font-bold ${subject.partial1 ? (subject.partial1 >= 7 ? 'text-emerald-600' : 'text-red-600') : 'text-gray-300'}`}>
                            {subject.partial1 ? subject.partial1.toFixed(1) : '—'}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-500 mb-1">Parcial 2</p>
                          <p className={`text-xl font-bold ${subject.partial2 ? (subject.partial2 >= 7 ? 'text-emerald-600' : 'text-red-600') : 'text-gray-300'}`}>
                            {subject.partial2 ? subject.partial2.toFixed(1) : '—'}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-500 mb-1">Parcial 3</p>
                          <p className={`text-xl font-bold ${subject.partial3 ? (subject.partial3 >= 7 ? 'text-emerald-600' : 'text-red-600') : 'text-gray-300'}`}>
                            {subject.partial3 ? subject.partial3.toFixed(1) : '—'}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-500 mb-1">Final</p>
                          <p className={`text-xl font-bold ${subject.final ? (subject.final >= 7 ? 'text-emerald-600' : 'text-red-600') : 'text-gray-300'}`}>
                            {subject.final ? subject.final.toFixed(1) : '—'}
                          </p>
                        </div>
                        <div className="text-center bg-gray-50 rounded-xl p-2">
                          <p className="text-xs text-gray-500 mb-1">Promedio</p>
                          <p className={`text-2xl font-bold ${(subject.average ?? 0) >= 7 ? 'text-emerald-600' : 'text-red-600'}`}>
                            {subject.average ? subject.average.toFixed(1) : '—'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

      </main>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setShowDeleteConfirm(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 mb-5">
              <div className="p-3 bg-red-100 rounded-xl">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Confirmar baja de materia</h2>
                <p className="text-sm text-gray-600 mt-1">
                  ¿Estás seguro de que deseas dar de baja esta materia? Esta acción no se puede deshacer.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-5">
              {(() => {
                const subject = subjects.find(s => s.id === showDeleteConfirm);
                if (!subject) return null;
                return (
                  <div>
                    <p className="font-medium text-gray-900">{subject.name}</p>
                    <p className="text-sm text-gray-500 mt-1">{subject.code} · {subject.credits} créditos</p>
                  </div>
                );
              })()}
            </div>

            <p className="text-xs text-gray-500 mb-5 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <strong>Advertencia:</strong> Al dar de baja esta materia, perderás todas las calificaciones registradas.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-semibold"
              >
                Confirmar baja
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
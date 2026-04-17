import { useState } from 'react';
import {
  curriculumSubjects,
  CURRENT_SEMESTER,
  TOTAL_SEMESTERS,
  type CurriculumSubject,
} from '../../data/mockData';
import {
  CheckCircle2, Clock, Sparkles, Lock, ChevronRight,
  BookOpen, Award, TrendingUp, X, Info, GraduationCap,
  Plus, Trash2, Check, AlertTriangle
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type SubjectStatus = 'approved' | 'in-progress' | 'available' | 'locked';

type FilterArea = 'all' | CurriculumSubject['area'];

// ─── Logic ───────────────────────────────────────────────────────────────────

const approvedIds = new Set(
  curriculumSubjects.filter(s => s.semester < CURRENT_SEMESTER).map(s => s.id)
);
const inProgressIds = new Set(
  curriculumSubjects.filter(s => s.semester === CURRENT_SEMESTER).map(s => s.id)
);

function getStatus(subject: CurriculumSubject): SubjectStatus {
  if (approvedIds.has(subject.id)) return 'approved';
  if (inProgressIds.has(subject.id)) return 'in-progress';
  // Available: subject is in next semester AND all prereqs are approved or in-progress
  if (subject.semester === CURRENT_SEMESTER + 1) {
    const allPrereqsMet = subject.prerequisites.every(
      p => approvedIds.has(p) || inProgressIds.has(p)
    );
    if (allPrereqsMet) return 'available';
  }
  return 'locked';
}

const totalCredits = curriculumSubjects.reduce((s, c) => s + c.credits, 0);
const approvedCredits = curriculumSubjects
  .filter(s => approvedIds.has(s.id))
  .reduce((s, c) => s + c.credits, 0);
const inProgressCredits = curriculumSubjects
  .filter(s => inProgressIds.has(s.id))
  .reduce((s, c) => s + c.credits, 0);
const availableSubjects = curriculumSubjects.filter(s => getStatus(s) === 'available');

// ─── Config ──────────────────────────────────────────────────────────────────

const areaColors: Record<CurriculumSubject['area'], string> = {
  matematicas: 'bg-violet-100 text-violet-700',
  programacion: 'bg-blue-100 text-blue-700',
  sistemas: 'bg-cyan-100 text-cyan-700',
  ingenieria: 'bg-indigo-100 text-indigo-700',
  humanidades: 'bg-rose-100 text-rose-700',
};

const areaLabels: Record<CurriculumSubject['area'], string> = {
  matematicas: 'Matemáticas',
  programacion: 'Programación',
  sistemas: 'Sistemas',
  ingenieria: 'Ingeniería',
  humanidades: 'Humanidades',
};

const statusConfig: Record<SubjectStatus, {
  bg: string; border: string; label: string; icon: React.ReactNode; text: string;
}> = {
  approved: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    label: 'Aprobada',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />,
    text: 'text-emerald-700',
  },
  'in-progress': {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    label: 'En curso',
    icon: <Clock className="w-3.5 h-3.5 text-blue-500" />,
    text: 'text-blue-700',
  },
  available: {
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    label: 'Disponible',
    icon: <Sparkles className="w-3.5 h-3.5 text-amber-500" />,
    text: 'text-amber-700',
  },
  locked: {
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    label: 'Bloqueada',
    icon: <Lock className="w-3.5 h-3.5 text-gray-400" />,
    text: 'text-gray-400',
  },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function SubjectCard({
  subject,
  onClick,
  filtered,
  isEnrolled,
  onEnroll,
  onUnenroll,
}: {
  subject: CurriculumSubject;
  onClick: (s: CurriculumSubject) => void;
  filtered: boolean;
  isEnrolled: boolean;
  onEnroll: (id: string) => void;
  onUnenroll: (id: string) => void;
}) {
  const status = getStatus(subject);
  const cfg = statusConfig[status];
  const isAvailable = status === 'available';

  if (filtered) {
    return (
      <div className={`rounded-lg border ${cfg.border} ${cfg.bg} p-2.5 opacity-30 cursor-default`}>
        <p className="text-xs text-gray-400 truncate">{subject.name}</p>
      </div>
    );
  }

  return (
    <div
      className={`
        rounded-lg border-2 ${cfg.border} ${cfg.bg} p-2.5 transition-all
        ${isAvailable ? 'ring-1 ring-amber-300 shadow-sm' : ''}
        ${isEnrolled ? 'ring-2 ring-emerald-400' : ''}
      `}
    >
      <button
        onClick={() => onClick(subject)}
        className="w-full text-left"
      >
        <div className="flex items-start justify-between gap-1 mb-1.5">
          <span className={`text-[10px] font-medium ${cfg.text} opacity-80`}>{subject.code}</span>
          {cfg.icon}
        </div>
        <p className={`text-xs leading-snug ${status === 'locked' ? 'text-gray-400' : 'text-gray-800'}`}>
          {subject.name}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${areaColors[subject.area]}`}>
            {areaLabels[subject.area]}
          </span>
          <span className={`text-[10px] font-medium ${status === 'locked' ? 'text-gray-400' : 'text-gray-600'}`}>
            {subject.credits} cr.
          </span>
        </div>
      </button>
      {isAvailable && (
        <div className="mt-2 pt-1.5 border-t border-amber-200">
          {isEnrolled ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUnenroll(subject.id);
              }}
              className="w-full text-[10px] text-emerald-700 bg-emerald-100 hover:bg-emerald-200 font-semibold py-1.5 px-2 rounded flex items-center justify-center gap-1 transition-colors"
            >
              <Check className="w-3 h-3" /> Inscrita
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEnroll(subject.id);
              }}
              className="w-full text-[10px] text-amber-700 bg-amber-100 hover:bg-amber-200 font-semibold py-1.5 px-2 rounded flex items-center justify-center gap-1 transition-colors"
            >
              <Plus className="w-3 h-3" /> Inscribir
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function DetailModal({
  subject,
  onClose,
}: {
  subject: CurriculumSubject;
  onClose: () => void;
}) {
  const status = getStatus(subject);
  const cfg = statusConfig[status];
  const prereqs = subject.prerequisites.map(pid => {
    const s = curriculumSubjects.find(c => c.id === pid);
    const st = s ? getStatus(s) : 'locked';
    return { subject: s, status: st };
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${areaColors[subject.area]}`}>
              {areaLabels[subject.area]}
            </span>
            <h2 className="text-lg font-bold text-gray-900 mt-2">{subject.name}</h2>
            <p className="text-sm text-gray-500">{subject.code} · Semestre {subject.semester}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status pill */}
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${cfg.border} ${cfg.bg} mb-5`}>
          {cfg.icon}
          <span className={`text-sm font-medium ${cfg.text}`}>{cfg.label}</span>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Créditos</p>
            <p className="text-xl font-bold text-gray-900">{subject.credits}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Semestre</p>
            <p className="text-xl font-bold text-gray-900">{subject.semester} / {TOTAL_SEMESTERS}</p>
          </div>
        </div>

        {/* Prerequisites */}
        {prereqs.length > 0 ? (
          <div className="mb-5">
            <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-gray-400" /> Prerrequisitos
            </p>
            <div className="space-y-2">
              {prereqs.map(({ subject: ps, status: pst }) => {
                if (!ps) return null;
                const pc = statusConfig[pst];
                return (
                  <div
                    key={ps.id}
                    className={`flex items-center justify-between p-2.5 rounded-lg border ${pc.border} ${pc.bg}`}
                  >
                    <div className="flex items-center gap-2">
                      {pc.icon}
                      <div>
                        <p className="text-xs font-medium text-gray-800">{ps.name}</p>
                        <p className="text-[10px] text-gray-500">{ps.code} · Sem. {ps.semester}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-medium ${pc.text}`}>{pc.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mb-5 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Sin prerrequisitos — materia de acceso directo
          </div>
        )}

        {/* Available CTA */}
        {status === 'available' && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">Lista para inscribir</p>
              <p className="text-xs text-amber-600 mt-0.5">
                Todos tus prerrequisitos están cubiertos. Podrás inscribir esta materia en el semestre 2026-2.
              </p>
            </div>
          </div>
        )}

        {status === 'locked' && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-start gap-3">
            <Lock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-gray-700">Materia bloqueada</p>
              <p className="text-xs text-gray-500 mt-0.5">
                Debes completar los prerrequisitos indicados antes de poder cursar esta materia.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function CurriculumGrid() {
  const [selectedSubject, setSelectedSubject] = useState<CurriculumSubject | null>(null);
  const [filterArea, setFilterArea] = useState<FilterArea>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [enrolledSubjects, setEnrolledSubjects] = useState<Set<string>>(new Set());
  const [showEnrollConfirm, setShowEnrollConfirm] = useState(false);

  const completionPct = Math.round((approvedCredits / totalCredits) * 100);
  const progressPct = Math.round(((approvedCredits + inProgressCredits) / totalCredits) * 100);

  const semesters = Array.from({ length: TOTAL_SEMESTERS }, (_, i) => i + 1);

  const MAX_CREDITS_PER_SEMESTER = 40;

  const enrolledSubjectsList = curriculumSubjects.filter(s => enrolledSubjects.has(s.id));
  const enrolledCredits = enrolledSubjectsList.reduce((sum, s) => sum + s.credits, 0);

  function isFiltered(subject: CurriculumSubject) {
    return filterArea !== 'all' && subject.area !== filterArea;
  }

  function handleEnroll(id: string) {
    const subject = curriculumSubjects.find(s => s.id === id);
    if (!subject) return;

    if (enrolledCredits + subject.credits > MAX_CREDITS_PER_SEMESTER) {
      alert(`No puedes inscribir más de ${MAX_CREDITS_PER_SEMESTER} créditos por semestre. Actualmente tienes ${enrolledCredits} créditos seleccionados.`);
      return;
    }

    setEnrolledSubjects(prev => new Set([...prev, id]));
  }

  function handleUnenroll(id: string) {
    setEnrolledSubjects(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  }

  function handleConfirmEnrollment() {
    if (enrolledSubjects.size === 0) {
      alert('No has seleccionado ninguna materia para inscribir.');
      return;
    }
    setShowEnrollConfirm(true);
  }

  function handleFinalizeEnrollment() {
    alert(`¡Inscripción exitosa! Has inscrito ${enrolledSubjects.size} materias (${enrolledCredits} créditos) para el semestre 2026-2.`);
    setEnrolledSubjects(new Set());
    setShowEnrollConfirm(false);
  }

  const areas: FilterArea[] = ['all', 'matematicas', 'programacion', 'sistemas', 'ingenieria', 'humanidades'];

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-sm text-blue-400 mb-1">
            <GraduationCap className="w-4 h-4" />
            <span>Ingeniería en Software · Plan 2024</span>
          </div>
          <h1 className="text-2xl font-bold text-blue-900">Malla Curricular</h1>
          <p className="text-sm text-blue-400 mt-0.5">Visualiza tu avance y las materias que puedes inscribir el próximo semestre.</p>
        </div>

        {/* Progress bar + KPIs */}
        <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-sm text-blue-400">Progreso general de la carrera</p>
              <p className="text-3xl font-bold text-blue-900 mt-0.5">{completionPct}% <span className="text-base text-blue-300 font-normal">completado</span></p>
            </div>
            <div className="flex gap-5 flex-wrap">
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-600">{approvedCredits}</p>
                <p className="text-xs text-blue-400">Créditos aprobados</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{inProgressCredits}</p>
                <p className="text-xs text-blue-400">En curso</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-200">{totalCredits - approvedCredits - inProgressCredits}</p>
                <p className="text-xs text-blue-400">Pendientes</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-900">{totalCredits}</p>
                <p className="text-xs text-blue-400">Créditos totales</p>
              </div>
            </div>
          </div>

          {/* Stacked bar */}
          <div className="h-3 bg-blue-50 rounded-full overflow-hidden flex">
            <div
              className="bg-emerald-500 h-full transition-all duration-700"
              style={{ width: `${completionPct}%` }}
            />
            <div
              className="bg-blue-400 h-full transition-all duration-700"
              style={{ width: `${progressPct - completionPct}%` }}
            />
          </div>
          <div className="flex items-center gap-4 mt-2 text-xs text-blue-400">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Aprobado ({completionPct}%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> En curso ({progressPct - completionPct}%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-100 inline-block" /> Pendiente</span>
          </div>
        </div>

        {/* Available next semester banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-100 rounded-xl">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-amber-900">
                {availableSubjects.length} materias disponibles para el próximo semestre (2026-2)
              </p>
              <p className="text-sm text-amber-700 mt-0.5">
                Cumples todos los prerrequisitos para las siguientes materias. Haz clic en cada una para ver detalles.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {availableSubjects.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSubject(s)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-amber-300 rounded-lg text-sm text-amber-800 hover:bg-amber-100 transition-colors shadow-sm"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {s.name}
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filters + Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-blue-400">Área:</span>
            {areas.map(area => (
              <button
                key={area}
                onClick={() => setFilterArea(area)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  filterArea === area
                    ? 'bg-blue-900 text-white'
                    : 'bg-white border border-blue-200 text-blue-600 hover:border-blue-400'
                }`}
              >
                {area === 'all' ? 'Todas' : areaLabels[area]}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 flex-wrap">
            {(Object.entries(statusConfig) as [SubjectStatus, typeof statusConfig[SubjectStatus]][]).map(([key, cfg]) => (
              <span key={key} className="flex items-center gap-1.5 text-xs text-blue-500">
                {cfg.icon} {cfg.label}
              </span>
            ))}
          </div>
        </div>

        {/* Semester Grid */}
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {semesters.map(sem => {
              const semSubjects = curriculumSubjects.filter(s => s.semester === sem);
              const semCredits = semSubjects.reduce((a, s) => a + s.credits, 0);
              const isCurrent = sem === CURRENT_SEMESTER;
              const isNext = sem === CURRENT_SEMESTER + 1;
              const isPast = sem < CURRENT_SEMESTER;

              return (
                <div key={sem} className="w-52 flex-shrink-0">
                  {/* Semester header */}
                  <div className={`
                    rounded-xl mb-3 px-3 py-2.5 text-center border
                    ${isCurrent ? 'bg-blue-700 border-blue-700 text-white' :
                      isNext ? 'bg-amber-500 border-amber-500 text-white' :
                      isPast ? 'bg-emerald-600 border-emerald-600 text-white' :
                      'bg-blue-100 border-blue-100 text-blue-400'}
                  `}>
                    <p className="text-xs font-medium opacity-80">Semestre</p>
                    <p className="text-xl font-bold leading-none mt-0.5">{sem}</p>
                    <p className="text-[10px] mt-1 opacity-80">{semCredits} créditos</p>
                    {isCurrent && <p className="text-[10px] font-semibold mt-0.5 bg-white/20 rounded px-1">EN CURSO</p>}
                    {isNext && <p className="text-[10px] font-semibold mt-0.5 bg-white/20 rounded px-1">PRÓXIMO</p>}
                    {isPast && <p className="text-[10px] font-semibold mt-0.5 bg-white/20 rounded px-1">COMPLETADO</p>}
                  </div>

                  {/* Subjects */}
                  <div className="space-y-2">
                    {semSubjects.map(subject => (
                      <SubjectCard
                        key={subject.id}
                        subject={subject}
                        onClick={setSelectedSubject}
                        filtered={isFiltered(subject)}
                        isEnrolled={enrolledSubjects.has(subject.id)}
                        onEnroll={handleEnroll}
                        onUnenroll={handleUnenroll}
                      />
                    ))}
                  </div>

                  {/* Semester summary */}
                  <div className={`mt-3 px-2 py-1.5 rounded-lg text-center text-xs ${
                    isPast ? 'text-emerald-600' :
                    isCurrent ? 'text-blue-600' :
                    isNext ? 'text-amber-600' : 'text-blue-300'
                  }`}>
                    {isPast && (
                      <span className="flex items-center justify-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        {semSubjects.length} aprobadas
                      </span>
                    )}
                    {isCurrent && (
                      <span className="flex items-center justify-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {semSubjects.length} en curso
                      </span>
                    )}
                    {isNext && (
                      <span className="flex items-center justify-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        {availableSubjects.length} disponibles
                      </span>
                    )}
                    {!isPast && !isCurrent && !isNext && (
                      <span className="flex items-center justify-center gap-1">
                        <Lock className="w-3.5 h-3.5" />
                        {semSubjects.length} por cursar
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Enrollment panel - Fixed bottom */}
        {enrolledSubjects.size > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-40">
            <div className="bg-white rounded-2xl border-2 border-emerald-300 shadow-2xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-600" />
                    Materias seleccionadas para inscripción
                  </h3>
                  <p className="text-sm text-gray-500 mt-0.5">Semestre 2026-2</p>
                </div>
                <button
                  onClick={() => setEnrolledSubjects(new Set())}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Subjects list */}
              <div className="space-y-1.5 mb-4 max-h-32 overflow-y-auto">
                {enrolledSubjectsList.map(s => (
                  <div key={s.id} className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 border border-emerald-100">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-emerald-700">{s.code}</span>
                      <span className="text-sm text-gray-800">{s.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600">{s.credits} cr.</span>
                      <button
                        onClick={() => handleUnenroll(s.id)}
                        className="p-1 rounded hover:bg-emerald-200 text-emerald-600 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Credits summary */}
              <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm text-gray-600">Créditos totales</p>
                  <p className="text-2xl font-bold text-gray-900">{enrolledCredits} <span className="text-sm text-gray-500">/ {MAX_CREDITS_PER_SEMESTER}</span></p>
                </div>
                {enrolledCredits > MAX_CREDITS_PER_SEMESTER && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-medium">Límite excedido</span>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setEnrolledSubjects(new Set())}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium text-sm"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmEnrollment}
                  disabled={enrolledCredits > MAX_CREDITS_PER_SEMESTER}
                  className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Confirmar inscripción
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Detail Modal */}
      {selectedSubject && (
        <DetailModal
          subject={selectedSubject}
          onClose={() => setSelectedSubject(null)}
        />
      )}

      {/* Confirmation Modal */}
      {showEnrollConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setShowEnrollConfirm(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 mb-5">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Confirmar inscripción</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Estás a punto de inscribir {enrolledSubjects.size} materias ({enrolledCredits} créditos) para el semestre 2026-2.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-5">
              <p className="text-xs text-gray-500 mb-2 font-medium">Materias a inscribir:</p>
              <div className="space-y-1">
                {enrolledSubjectsList.map(s => (
                  <div key={s.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-800">{s.name}</span>
                    <span className="text-gray-500">{s.credits} cr.</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-gray-500 mb-5 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <strong>Nota:</strong> Una vez confirmada la inscripción, podrás gestionar tus materias desde el apartado "Mis Materias".
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowEnrollConfirm(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleFinalizeEnrollment}
                className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-semibold"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
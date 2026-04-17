export interface Student {
  id: string;
  name: string;
  matricula: string;
  semester: number;
  career: string;
  email: string;
  phone: string;
  average: number;
  totalCredits: number;
  alerts: number;
  photo: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  professor: string;
  credits: number;
  semester: string;
  period: string;
  schedule?: string;
  classroom?: string;
  partial1?: number;
  partial2?: number;
  partial3?: number;
  final?: number;
  average?: number;
  status: 'approved' | 'in-progress' | 'failed';
}

export interface Alert {
  id: string;
  studentId: string;
  studentName: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  date: string;
  attended: boolean;
}

export interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  content: string;
  date: string;
  read: boolean;
  important: boolean;
}

// Mock Students Data
export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'María González López',
    matricula: '20240101',
    semester: 5,
    career: 'Ingeniería en Software',
    email: 'maria.gonzalez@universidad.edu',
    phone: '555-0101',
    average: 6.5,
    totalCredits: 96,
    alerts: 2,
    photo: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: '2',
    name: 'Juan Pérez Martínez',
    matricula: '20240102',
    semester: 5,
    career: 'Ingeniería en Software',
    email: 'juan.perez@universidad.edu',
    phone: '555-0102',
    average: 8.8,
    totalCredits: 102,
    alerts: 0,
    photo: 'https://i.pravatar.cc/150?img=2'
  },
  {
    id: '3',
    name: 'Ana Torres Rodríguez',
    matricula: '20240103',
    semester: 5,
    career: 'Ingeniería en Sistemas',
    email: 'ana.torres@universidad.edu',
    phone: '555-0103',
    average: 9.1,
    totalCredits: 108,
    alerts: 0,
    photo: 'https://i.pravatar.cc/150?img=3'
  },
  {
    id: '4',
    name: 'Carlos Ramírez Silva',
    matricula: '20240104',
    semester: 5,
    career: 'Ingeniería en Redes',
    email: 'carlos.ramirez@universidad.edu',
    phone: '555-0104',
    average: 7.8,
    totalCredits: 98,
    alerts: 1,
    photo: 'https://i.pravatar.cc/150?img=4'
  },
  {
    id: '5',
    name: 'Laura Sánchez Hernández',
    matricula: '20240105',
    semester: 5,
    career: 'Ciberseguridad',
    email: 'laura.sanchez@universidad.edu',
    phone: '555-0105',
    average: 8.5,
    totalCredits: 100,
    alerts: 0,
    photo: 'https://i.pravatar.cc/150?img=5'
  }
];

// Mock Subjects for Student
export const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Cálculo II',
    code: 'MAT202',
    professor: 'Dr. García',
    credits: 6,
    semester: '5',
    period: '2026-1',
    schedule: 'Lun-Mie 8:00-10:00',
    classroom: 'A-301',
    partial1: 8.0,
    partial2: 8.5,
    partial3: 9.0,
    final: 8.5,
    average: 8.5,
    status: 'in-progress'
  },
  {
    id: '2',
    name: 'Programación Web',
    code: 'CS301',
    professor: 'Ing. López',
    credits: 8,
    semester: '5',
    period: '2026-1',
    schedule: 'Mar-Jue 10:00-12:00',
    classroom: 'B-201',
    partial1: 9.0,
    partial2: 9.0,
    partial3: 9.5,
    final: 9.0,
    average: 9.0,
    status: 'in-progress'
  },
  {
    id: '3',
    name: 'Bases de Datos',
    code: 'CS302',
    professor: 'Mtra. Ruiz',
    credits: 6,
    semester: '5',
    period: '2026-1',
    schedule: 'Vie 8:00-12:00',
    classroom: 'C-105',
    partial1: 7.5,
    partial2: 8.0,
    partial3: 8.0,
    final: 7.8,
    average: 7.8,
    status: 'in-progress'
  },
  {
    id: '4',
    name: 'Arquitectura de Software',
    code: 'CS303',
    professor: 'Dr. Morales',
    credits: 6,
    semester: '5',
    period: '2026-1',
    schedule: 'Lun-Mie 14:00-16:00',
    classroom: 'A-205',
    partial1: 8.5,
    partial2: 8.0,
    final: 8.2,
    average: 8.2,
    status: 'in-progress'
  },
  {
    id: '5',
    name: 'Ingeniería de Software',
    code: 'CS304',
    professor: 'Ing. Castro',
    credits: 8,
    semester: '5',
    period: '2026-1',
    schedule: 'Mar-Jue 14:00-16:00',
    classroom: 'B-301',
    partial1: 9.0,
    partial2: 9.5,
    final: 9.2,
    average: 9.2,
    status: 'in-progress'
  },
  {
    id: '6',
    name: 'Redes de Computadoras',
    code: 'CS305',
    professor: 'Mtra. Flores',
    credits: 6,
    semester: '5',
    period: '2026-1',
    schedule: 'Vie 14:00-18:00',
    classroom: 'C-201',
    partial1: 8.0,
    partial2: 8.5,
    final: 8.3,
    average: 8.3,
    status: 'in-progress'
  }
];

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'María González',
    type: 'critical',
    message: 'Promedio semestral 6.5 - Materias en riesgo: Cálculo II (6.5), Bases de Datos (7.0)',
    date: '2026-04-10',
    attended: false
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Juan Pérez',
    type: 'critical',
    message: '3 materias reprobadas en semestre anterior - Requiere plan de recuperación',
    date: '2026-04-09',
    attended: false
  },
  {
    id: '3',
    studentId: '4',
    studentName: 'Carlos Ramírez',
    type: 'warning',
    message: 'Calificación con caída de 1.5 puntos en Programación Web',
    date: '2026-04-08',
    attended: false
  }
];

// Mock Messages
export const mockMessages: Message[] = [
  {
    id: '1',
    from: 'Dr. Martínez',
    to: 'María González',
    subject: 'Seguimiento de Rendimiento',
    content: 'Hola María, he notado que has mostrado mejora en Cálculo II durante los últimos parciales. Te felicito por el esfuerzo. Sin embargo, me gustaría agendar una sesión de asesoría para revisar tu estrategia de estudio en Bases de Datos. ¿Tienes disponibilidad esta semana?',
    date: '2026-04-10T10:30:00',
    read: true,
    important: false
  },
  {
    id: '2',
    from: 'Dr. Martínez',
    to: 'María González',
    subject: 'Recordatorio de Asesoría',
    content: 'Te recuerdo nuestra sesión del viernes a las 3:00 PM en mi oficina. Por favor trae tus apuntes de Bases de Datos para revisarlos juntos.',
    date: '2026-04-08T15:15:00',
    read: false,
    important: false
  },
  {
    id: '3',
    from: 'Dr. Martínez',
    to: 'María González',
    subject: 'Alerta de Calificación',
    content: 'Tu calificación en Bases de Datos requiere atención. He observado que tienes dificultades con las consultas SQL complejas. Te recomiendo asistir a las asesorías grupales los martes y jueves de 5:00 PM a 6:00 PM.',
    date: '2026-04-05T09:00:00',
    read: true,
    important: true
  }
];

// Historical data for charts
export const semesterData = [
  { semester: '2024-1', average: 8.2, credits: 20, subjects: 5 },
  { semester: '2024-2', average: 8.4, credits: 22, subjects: 5 },
  { semester: '2025-1', average: 8.5, credits: 24, subjects: 6 },
  { semester: '2025-2', average: 8.7, credits: 22, subjects: 5 },
  { semester: '2026-1', average: 8.5, credits: 24, subjects: 6 }
];

// Distribution data for tutor dashboard
export const gradeDistribution = [
  { range: '9-10', count: 12, color: '#10B981' },
  { range: '8-8.9', count: 18, color: '#3B82F6' },
  { range: '7-7.9', count: 12, color: '#F59E0B' },
  { range: '<7', count: 3, color: '#DC2626' }
];

// Career statistics
export const careerStats = [
  { career: 'Ingeniería Software', average: 8.5, students: 78 },
  { career: 'Sistemas', average: 8.3, students: 65 },
  { career: 'Redes', average: 8.1, students: 52 },
  { career: 'Ciberseguridad', average: 8.0, students: 50 }
];

// Critical subjects
export const criticalSubjects = [
  { name: 'Cálculo Diferencial', failRate: 28, average: 6.8 },
  { name: 'Estructuras de Datos', failRate: 24, average: 7.0 },
  { name: 'Física II', failRate: 22, average: 7.2 },
  { name: 'Algoritmos', failRate: 18, average: 7.4 },
  { name: 'Matemáticas Discretas', failRate: 16, average: 7.5 }
];

// ─── Malla Curricular ────────────────────────────────────────────────────────

export interface CurriculumSubject {
  id: string;
  code: string;
  name: string;
  credits: number;
  semester: number;
  prerequisites: string[];
  area: 'matematicas' | 'programacion' | 'sistemas' | 'ingenieria' | 'humanidades';
}

export const CURRENT_SEMESTER = 5;
export const TOTAL_SEMESTERS = 9;

export const curriculumSubjects: CurriculumSubject[] = [
  // ── Semestre 1 ──
  { id: 'MAT101', code: 'MAT101', name: 'Cálculo Diferencial', credits: 6, semester: 1, prerequisites: [], area: 'matematicas' },
  { id: 'MAT102', code: 'MAT102', name: 'Álgebra Lineal', credits: 6, semester: 1, prerequisites: [], area: 'matematicas' },
  { id: 'CS101', code: 'CS101', name: 'Fundamentos de Programación', credits: 8, semester: 1, prerequisites: [], area: 'programacion' },
  { id: 'CS102', code: 'CS102', name: 'Introducción a Ing. Software', credits: 4, semester: 1, prerequisites: [], area: 'ingenieria' },
  { id: 'HUM101', code: 'HUM101', name: 'Comunicación y Escritura', credits: 4, semester: 1, prerequisites: [], area: 'humanidades' },

  // ── Semestre 2 ──
  { id: 'MAT201', code: 'MAT201', name: 'Cálculo Integral', credits: 6, semester: 2, prerequisites: ['MAT101'], area: 'matematicas' },
  { id: 'MAT202', code: 'MAT202', name: 'Probabilidad y Estadística', credits: 6, semester: 2, prerequisites: ['MAT101'], area: 'matematicas' },
  { id: 'CS201', code: 'CS201', name: 'Prog. Orientada a Objetos', credits: 8, semester: 2, prerequisites: ['CS101'], area: 'programacion' },
  { id: 'CS202', code: 'CS202', name: 'Arquitectura de Computadoras', credits: 6, semester: 2, prerequisites: ['CS101'], area: 'sistemas' },
  { id: 'ING101', code: 'ING101', name: 'Inglés I', credits: 4, semester: 2, prerequisites: [], area: 'humanidades' },

  // ── Semestre 3 ──
  { id: 'MAT301', code: 'MAT301', name: 'Matemáticas Discretas', credits: 6, semester: 3, prerequisites: ['MAT102'], area: 'matematicas' },
  { id: 'CS301', code: 'CS301', name: 'Estructuras de Datos', credits: 8, semester: 3, prerequisites: ['CS201'], area: 'programacion' },
  { id: 'CS302', code: 'CS302', name: 'Sistemas Operativos', credits: 6, semester: 3, prerequisites: ['CS202'], area: 'sistemas' },
  { id: 'CS303', code: 'CS303', name: 'Ingeniería de Requerimientos', credits: 6, semester: 3, prerequisites: ['CS201'], area: 'ingenieria' },
  { id: 'ING201', code: 'ING201', name: 'Inglés II', credits: 4, semester: 3, prerequisites: ['ING101'], area: 'humanidades' },

  // ── Semestre 4 ──
  { id: 'MAT401', code: 'MAT401', name: 'Métodos Numéricos', credits: 6, semester: 4, prerequisites: ['MAT201', 'MAT301'], area: 'matematicas' },
  { id: 'CS401', code: 'CS401', name: 'Redes de Computadoras I', credits: 6, semester: 4, prerequisites: ['CS302'], area: 'sistemas' },
  { id: 'CS402', code: 'CS402', name: 'Bases de Datos I', credits: 8, semester: 4, prerequisites: ['CS301'], area: 'programacion' },
  { id: 'CS403', code: 'CS403', name: 'Diseño de Software', credits: 6, semester: 4, prerequisites: ['CS303'], area: 'ingenieria' },
  { id: 'ING301', code: 'ING301', name: 'Inglés III', credits: 4, semester: 4, prerequisites: ['ING201'], area: 'humanidades' },

  // ── Semestre 5 (EN CURSO) ──
  { id: 'MAT501', code: 'MAT501', name: 'Cálculo Avanzado', credits: 6, semester: 5, prerequisites: ['MAT401'], area: 'matematicas' },
  { id: 'CS501', code: 'CS501', name: 'Programación Web', credits: 8, semester: 5, prerequisites: ['CS402'], area: 'programacion' },
  { id: 'CS502', code: 'CS502', name: 'Bases de Datos II', credits: 6, semester: 5, prerequisites: ['CS402'], area: 'programacion' },
  { id: 'CS503', code: 'CS503', name: 'Arquitectura de Software', credits: 6, semester: 5, prerequisites: ['CS403'], area: 'ingenieria' },
  { id: 'CS504', code: 'CS504', name: 'Ingeniería de Software', credits: 8, semester: 5, prerequisites: ['CS403'], area: 'ingenieria' },
  { id: 'CS505', code: 'CS505', name: 'Redes de Computadoras II', credits: 6, semester: 5, prerequisites: ['CS401'], area: 'sistemas' },

  // ── Semestre 6 (DISPONIBLE PRÓXIMO) ──
  { id: 'CS601', code: 'CS601', name: 'Inteligencia Artificial', credits: 8, semester: 6, prerequisites: ['MAT501', 'CS504'], area: 'programacion' },
  { id: 'CS602', code: 'CS602', name: 'Desarrollo Móvil', credits: 6, semester: 6, prerequisites: ['CS501'], area: 'programacion' },
  { id: 'CS603', code: 'CS603', name: 'Admin. de Bases de Datos', credits: 6, semester: 6, prerequisites: ['CS502'], area: 'programacion' },
  { id: 'CS604', code: 'CS604', name: 'Gestión de Proyectos TI', credits: 6, semester: 6, prerequisites: ['CS503', 'CS504'], area: 'ingenieria' },
  { id: 'CS605', code: 'CS605', name: 'Seguridad Informática', credits: 6, semester: 6, prerequisites: ['CS505'], area: 'sistemas' },

  // ── Semestre 7 ──
  { id: 'CS701', code: 'CS701', name: 'Machine Learning', credits: 8, semester: 7, prerequisites: ['CS601'], area: 'programacion' },
  { id: 'CS702', code: 'CS702', name: 'Desarrollo Full Stack', credits: 6, semester: 7, prerequisites: ['CS602'], area: 'programacion' },
  { id: 'CS703', code: 'CS703', name: 'Cloud Computing', credits: 6, semester: 7, prerequisites: ['CS605'], area: 'sistemas' },
  { id: 'CS704', code: 'CS704', name: 'Calidad de Software', credits: 6, semester: 7, prerequisites: ['CS604'], area: 'ingenieria' },
  { id: 'CS705', code: 'CS705', name: 'Sistemas Distribuidos', credits: 6, semester: 7, prerequisites: ['CS603'], area: 'sistemas' },

  // ── Semestre 8 ──
  { id: 'CS801', code: 'CS801', name: 'Proyecto Terminal I', credits: 8, semester: 8, prerequisites: ['CS701', 'CS702', 'CS704'], area: 'ingenieria' },
  { id: 'CS802', code: 'CS802', name: 'Tópicos Avanzados de IA', credits: 6, semester: 8, prerequisites: ['CS701'], area: 'programacion' },
  { id: 'CS803', code: 'CS803', name: 'Arquitectura de Microservicios', credits: 6, semester: 8, prerequisites: ['CS703', 'CS705'], area: 'sistemas' },
  { id: 'CS804', code: 'CS804', name: 'Emprendimiento Tecnológico', credits: 4, semester: 8, prerequisites: ['CS604'], area: 'humanidades' },

  // ── Semestre 9 ──
  { id: 'CS901', code: 'CS901', name: 'Proyecto Terminal II', credits: 10, semester: 9, prerequisites: ['CS801'], area: 'ingenieria' },
  { id: 'CS902', code: 'CS902', name: 'Estadía Profesional', credits: 10, semester: 9, prerequisites: ['CS801'], area: 'ingenieria' },
  { id: 'HUM901', code: 'HUM901', name: 'Ética Profesional', credits: 4, semester: 9, prerequisites: ['CS801'], area: 'humanidades' },
];
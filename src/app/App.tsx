import { useState } from 'react';
import { Login } from './components/auth/Login';
import { Header } from './components/layouts/Header';

import { StudentDashboard } from './components/student/StudentDashboard';
import { SubjectRegistration } from './components/student/SubjectRegistration';
import { Grades } from './components/student/Grades';
import { AcademicHistory } from './components/student/AcademicHistory';
import { StudentMessages } from './components/student/StudentMessages';
import { CurriculumGrid } from './components/student/CurriculumGrid';
import { EnrolledSubjects } from './components/student/EnrolledSubjects';

import { TutorDashboard } from './components/tutor/TutorDashboard';
import { StudentList } from './components/tutor/StudentList';
import { StudentDetail } from './components/tutor/StudentDetail';
import { TutorAlerts } from './components/tutor/TutorAlerts';
import { Reports } from './components/tutor/Reports';
import { TutorMessages } from './components/tutor/TutorMessages';

type UserRole = 'student' | 'tutor' | null;
type Page = 'dashboard' | 'subjects' | 'grades' | 'history' | 'messages' | 'curriculum' | 'enrolled' | 'students' | 'student-detail' | 'alerts' | 'reports';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const handleLogin = (role: 'student' | 'tutor') => {
    setUserRole(role);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('dashboard');
    setSelectedStudentId(null);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    if (page !== 'student-detail') {
      setSelectedStudentId(null);
    }
  };

  const handleViewStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
    setCurrentPage('student-detail');
  };

  const handleBackToStudents = () => {
    setSelectedStudentId(null);
    setCurrentPage('students');
  };

  if (!userRole) {
    return <Login onLogin={handleLogin} />;
  }

  const studentData = {
    name: 'María González',
    photo: 'https://i.pravatar.cc/150?img=1'
  };

  const tutorData = {
    name: 'Dr. Martínez',
    photo: 'https://i.pravatar.cc/150?img=12'
  };

  const userData = userRole === 'student' ? studentData : tutorData;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        userName={userData.name}
        userPhoto={userData.photo}
        role={userRole}
        notifications={userRole === 'student' ? 3 : 12}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {userRole === 'student' && (
        <>
          {currentPage === 'dashboard' && (
            <StudentDashboard
              studentName={studentData.name}
              onNavigate={handleNavigate}
            />
          )}
          {currentPage === 'subjects' && (
            <SubjectRegistration onBack={() => handleNavigate('dashboard')} />
          )}
          {currentPage === 'enrolled' && <EnrolledSubjects />}
          {currentPage === 'grades' && <Grades />}
          {currentPage === 'history' && <AcademicHistory />}
          {currentPage === 'messages' && <StudentMessages />}
          {currentPage === 'curriculum' && <CurriculumGrid />}
        </>
      )}

      {userRole === 'tutor' && (
        <>
          {currentPage === 'dashboard' && (
            <TutorDashboard onNavigate={handleNavigate} />
          )}
          {currentPage === 'students' && (
            <StudentList onViewStudent={handleViewStudent} />
          )}
          {currentPage === 'student-detail' && selectedStudentId && (
            <StudentDetail
              studentId={selectedStudentId}
              onBack={handleBackToStudents}
            />
          )}
          {currentPage === 'alerts' && (
            <TutorAlerts onViewStudent={handleViewStudent} />
          )}
          {currentPage === 'messages' && <TutorMessages />}
          {currentPage === 'reports' && <Reports />}
        </>
      )}
    </div>
  );
}
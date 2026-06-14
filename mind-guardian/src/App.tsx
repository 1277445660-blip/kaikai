// ============================================================
// 心灵守护站 - 主应用入口
// ============================================================
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentHome from './pages/StudentHome';
import AIChat from './pages/AIChat';
import Assessment from './pages/Assessment';
import AssessmentTake from './pages/AssessmentTake';
import AssessmentResult from './pages/AssessmentResult';
import Appointment from './pages/Appointment';
import Knowledge from './pages/Knowledge';
import SelfHelp from './pages/SelfHelp';
import AdminDashboard from './pages/AdminDashboard';
import TeacherOverview from './pages/TeacherOverview';

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/student/home" element={<StudentHome />} />
            <Route path="/student/chat" element={<AIChat />} />
            <Route path="/student/assessment" element={<Assessment />} />
            <Route path="/student/assessment/:id/take" element={<AssessmentTake />} />
            <Route path="/student/assessment/:id/result" element={<AssessmentResult />} />
            <Route path="/student/appointment" element={<Appointment />} />
            <Route path="/student/knowledge" element={<Knowledge />} />
            <Route path="/student/selfhelp" element={<SelfHelp />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/teacher/overview" element={<TeacherOverview />} />
          </Routes>
        </div>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;

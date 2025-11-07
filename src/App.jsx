import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { TeacherLoginPage } from './components/TeacherLoginPage';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { Button } from "./components/ui/Button";
import './styles/globals.css';
import './styles/components/Sidebar.css';



export default function App() {
  const [userType, setUserType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);



  const handleLogin = () => {
    setIsLoggedIn(true);
  };



  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
  };



  const handleUserTypeSelection = (type) => {
    setUserType(type);
  };



  // User type selection screen
  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-4xl text-gray-800 mb-2">Project Submission</h1>
              <h2 className="text-3xl text-[#b91c1c] mb-6">Portal</h2>
            </div>
            <p className="text-gray-600 mb-8">Please select your user type to continue</p>
          </div>
          
          <div className="space-y-4">
            <Button 
              onClick={() => handleUserTypeSelection('student')}
              className="w-full h-16 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Student Login
              </span>
            </Button>
            
            <Button 
              onClick={() => handleUserTypeSelection('teacher')}
              className="w-full h-16 bg-gradient-to-r from-[#b91c1c] to-[#991b1b] hover:from-[#991b1b] hover:to-[#7f1d1d] text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Teacher/Admin Login
              </span>
            </Button>
          </div>
          
          <div className="text-center text-sm text-gray-500 pt-4">
            <p>© 2025 Project Submission Portal. All rights reserved.</p>
          </div>
        </div>
      </div>
    );
  }



  // Render appropriate interface based on user type and login status
  if (isLoggedIn) {
    return userType === 'teacher' ? (
      <TeacherDashboard onLogout={handleLogout} />
    ) : (
      <StudentDashboard onLogout={handleLogout} />
    );
  }



  return (
    <div className="size-full">
      {userType === 'teacher' ? (
        <TeacherLoginPage onLogin={handleLogin} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

import { useState } from 'react';
import { TeacherSidebar } from './TeacherSidebar';
import { TeacherDashboardHeader } from './TeacherDashboardHeader';
import { TeacherDashboardView } from './TeacherDashboardView';



export function TeacherDashboard({ onLogout }) {
  const [activeView, setActiveView] = useState('dashboard');



  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <TeacherDashboardView />;
      case 'students':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Manage Students</h2>
              <p className="text-gray-600 mb-6">Student management, enrollment, and profile administration features.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Student management interface will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'submissions':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Project Submissions</h2>
              <p className="text-gray-600 mb-6">Review and manage all student project submissions.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Project submissions list will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'evaluations':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Evaluations</h2>
              <p className="text-gray-600 mb-6">Grade and evaluate student projects and assignments.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Evaluation tools will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'mentorship':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Mentorship</h2>
              <p className="text-gray-600 mb-6">Manage mentorship assignments and track student progress.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Mentorship management interface will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Reports & Analytics</h2>
              <p className="text-gray-600 mb-6">Comprehensive analytics and performance reports.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Analytics dashboard will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'grades':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Grade Management</h2>
              <p className="text-gray-600 mb-6">Manage final grades, certificates, and academic records.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Grade management system will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Notifications</h2>
              <p className="text-gray-600 mb-6">Send announcements and manage system notifications.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Notification management interface will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'data-export':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Data Export</h2>
              <p className="text-gray-600 mb-6">Export student data, grades, and reports in various formats.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Data export tools will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'archives':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">Archives</h2>
              <p className="text-gray-600 mb-6">Access archived projects, submissions, and historical data.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Archive browser will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'system-settings':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">System Settings</h2>
              <p className="text-gray-600 mb-6">Configure system parameters, deadlines, and portal settings.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">System configuration interface will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'user-management':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h2 className="text-3xl text-gray-800 mb-2">User Management</h2>
              <p className="text-gray-600 mb-6">Manage user accounts, permissions, and access control.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">User management interface will be available here.</p>
              </div>
            </div>
          </div>
        );
      default:
        return <TeacherDashboardView />;
    }
  };



  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <TeacherSidebar activeView={activeView} onViewChange={setActiveView} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TeacherDashboardHeader onLogout={onLogout} />
        
        <main className="flex-1 overflow-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

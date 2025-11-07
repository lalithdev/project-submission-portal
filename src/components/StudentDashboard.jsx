import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { DashboardHeader } from './DashboardHeader';
import { OverviewView } from './OverviewView';
import { ProfileView } from './ProfileView';



export function StudentDashboard({ onLogout }) {
  const [activeView, setActiveView] = useState('overview');



  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return <OverviewView />;
      case 'profile':
        return <ProfileView />;
      case 'mentor':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h2 className="text-3xl text-gray-800 mb-2">Mentor Information</h2>
              <p className="text-gray-600 mb-6">Connect with your assigned mentor and track your progress.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Mentor details and communication features will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'daily-reports':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h2 className="text-3xl text-gray-800 mb-2">Daily Reports</h2>
              <p className="text-gray-600 mb-6">Submit and view your daily internship reports here.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Daily report submission form will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'final-report':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h2 className="text-3xl text-gray-800 mb-2">Final Report</h2>
              <p className="text-gray-600 mb-6">Upload and manage your final internship report.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Final report submission form will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'problem-statement':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h2 className="text-3xl text-gray-800 mb-2">Problem Statement</h2>
              <p className="text-gray-600 mb-6">View and work on your assigned problem statement.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Problem statement details will be available here.</p>
              </div>
            </div>
          </div>
        );
      case 'change-password':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h2 className="text-3xl text-gray-800 mb-2">Change Password</h2>
              <p className="text-gray-600 mb-6">Update your account password and security settings.</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <p className="text-gray-500">Password change form will be available here.</p>
              </div>
            </div>
          </div>
        );
      default:
        return <OverviewView />;
    }
  };



  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader onLogout={onLogout} />
        
        <main className="flex-1 overflow-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

import { 
  User, 
  BarChart3, 
  FileText, 
  Users, 
  ClipboardList, 
  AlertTriangle, 
  Lock,
  Home
} from 'lucide-react';



const navigationItems = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'mentor', label: 'Mentor', icon: Users },
  { id: 'daily-reports', label: 'Daily Reports', icon: BarChart3 },
  { id: 'final-report', label: 'Final Report', icon: FileText },
  { id: 'problem-statement', label: 'Problem Statement', icon: AlertTriangle },
  { id: 'change-password', label: 'Change Password', icon: Lock },
];



export function Sidebar({ activeView, onViewChange }) {
  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-2xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#b91c1c] to-[#991b1b] p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <Home className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg">Student Portal</h2>
          </div>
        </div>
        <p className="text-xs text-white/70">Welcome back!</p>
      </div>



      {/* Navigation */}
      <nav className="mt-6 px-3 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-200 group
                ${isActive 
                  ? 'bg-gradient-to-r from-[#b91c1c] to-[#991b1b] text-white shadow-lg scale-105' 
                  : 'text-gray-300 hover:bg-white/5 hover:text-white hover:translate-x-1'
                }
              `}
            >
              <Icon className={`w-5 h-5 mr-3 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="text-sm">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>
              )}
            </button>
          );
        })}
      </nav>



      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-900/50 border-t border-white/10">
        <p className="text-xs text-gray-400 text-center">Student Dashboard v2.0</p>
      </div>
    </div>
  );
}

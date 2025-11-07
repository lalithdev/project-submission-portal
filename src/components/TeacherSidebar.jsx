import { 
  Users, 
  BarChart3, 
  FileText, 
  ClipboardList, 
  Settings, 
  Shield,
  Home,
  CheckSquare,
  UserCheck,
  FileSpreadsheet,
  Bell,
  Archive,
  Award,
  Database
} from 'lucide-react';



const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'students', label: 'Manage Students', icon: Users },
  { id: 'submissions', label: 'Project Submissions', icon: FileText },
  { id: 'evaluations', label: 'Evaluations', icon: CheckSquare },
  { id: 'mentorship', label: 'Mentorship', icon: UserCheck },
  { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
  { id: 'grades', label: 'Grade Management', icon: Award },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'data-export', label: 'Data Export', icon: FileSpreadsheet },
  { id: 'archives', label: 'Archives', icon: Archive },
  { id: 'system-settings', label: 'System Settings', icon: Settings },
  { id: 'user-management', label: 'User Management', icon: Shield },
];



export function TeacherSidebar({ activeView, onViewChange }) {
  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-2xl flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#b91c1c] to-[#991b1b] p-6 shadow-lg flex-shrink-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg">Admin Portal</h2>
          </div>
        </div>
        <p className="text-xs text-white/70">Teacher/Administrator</p>
      </div>



      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto mt-4 px-3 space-y-1 pb-4">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                w-full flex items-center px-4 py-2.5 rounded-lg text-left transition-all duration-200 group
                ${isActive 
                  ? 'bg-gradient-to-r from-[#b91c1c] to-[#991b1b] text-white shadow-lg scale-105' 
                  : 'text-gray-300 hover:bg-white/5 hover:text-white hover:translate-x-1'
                }
              `}
            >
              <Icon className={`w-4 h-4 mr-3 flex-shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="text-sm truncate">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse flex-shrink-0"></div>
              )}
            </button>
          );
        })}
      </nav>



      {/* Footer */}
      <div className="p-4 bg-slate-900/50 border-t border-white/10 flex-shrink-0">
        <p className="text-xs text-gray-400 text-center">Admin Dashboard v2.0</p>
      </div>
    </div>
  );
}

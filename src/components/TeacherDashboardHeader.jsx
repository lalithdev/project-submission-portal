import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Bell, Settings, LogOut, Shield } from 'lucide-react';



export function TeacherDashboardHeader({ onLogout }) {
  return (
    <div className="bg-gradient-to-r from-[#b91c1c] to-[#991b1b] text-white p-5 flex justify-between items-center shadow-lg">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-3">
            <span className="text-base">DR. RAJESH KUMAR</span>
            <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 shadow-md px-3">
              Administrator
            </Badge>
          </div>
          <span className="text-xs opacity-80">Faculty ID: T001 | Department: Computer Science</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative p-2.5 hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-xs rounded-full w-5 h-5 flex items-center justify-center text-gray-900 shadow-md">
            5
          </span>
        </button>
        
        {/* Settings */}
        <button className="p-2.5 hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm">
          <Settings className="w-5 h-5" />
        </button>
        
        {/* Logout */}
        <Button 
          onClick={onLogout}
          variant="outline" 
          size="sm"
          className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-[#b91c1c] backdrop-blur-sm transition-all duration-300 shadow-md hover:shadow-lg ml-2"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}

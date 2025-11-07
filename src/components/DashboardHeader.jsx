import { Button } from './ui/button';
import { LogOut, User } from 'lucide-react';



export function DashboardHeader({ onLogout }) {
  return (
    <div className="bg-gradient-to-r from-[#b91c1c] to-[#991b1b] text-white p-5 flex justify-between items-center shadow-lg">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <User className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-base">LALITH ADITYA SINGURAPU</span>
          </div>
          <span className="text-xs opacity-80">ID: 240003810 | Student</span>
        </div>
      </div>
      
      <Button 
        onClick={onLogout}
        variant="outline" 
        size="sm"
        className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-[#b91c1c] backdrop-blur-sm transition-all duration-300 shadow-md hover:shadow-lg"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </div>
  );
}

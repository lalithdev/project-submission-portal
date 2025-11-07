import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";


import { 
  Users, 
  FileText, 
  CheckSquare, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  Award,
  Calendar,
  BookOpen,
  UserCheck,
  ArrowRight
} from 'lucide-react';



export function TeacherDashboardView() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-md border border-gray-100 p-6">
        <h1 className="text-3xl text-gray-800 mb-1">Welcome, Dr. Rajesh Kumar</h1>
        <p className="text-gray-600">Administrator Dashboard - Project Submission Portal</p>
      </div>



      {/* Quick Stats Grid */}
      <div>
        <h3 className="text-xl text-gray-800 mb-4">Overview Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Students */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-white group cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Total Students</CardTitle>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-blue-900 mb-1">247</div>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +12 this semester
              </p>
            </CardContent>
          </Card>



          {/* Pending Submissions */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-orange-50 to-white group cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Pending Reviews</CardTitle>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-orange-900 mb-1">23</div>
              <p className="text-xs text-orange-600">Requires attention</p>
            </CardContent>
          </Card>



          {/* Completed Projects */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-white group cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Completed Projects</CardTitle>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <CheckSquare className="h-5 w-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-green-900 mb-1">189</div>
              <p className="text-xs text-green-600">76% completion rate</p>
            </CardContent>
          </Card>



          {/* Average Grade */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-white group cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Average Grade</CardTitle>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-purple-900 mb-1">B+</div>
              <p className="text-xs text-purple-600">82.4 average score</p>
            </CardContent>
          </Card>
        </div>
      </div>



      {/* Recent Activity and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Submissions */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="w-5 h-5 text-blue-600" />
              Recent Submissions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            {[
              { name: 'LALITH ADITYA SINGURAPU', id: '240003810', project: 'Smart Agriculture System', time: '2 hours ago', status: 'pending' },
              { name: 'PRIYA SHARMA', id: '240003811', project: 'E-Learning Platform', time: '4 hours ago', status: 'reviewed' },
              { name: 'ARJUN REDDY', id: '240003812', project: 'Healthcare Management', time: '6 hours ago', status: 'pending' },
              { name: 'SNEHA PATEL', id: '240003813', project: 'Financial Analytics', time: '1 day ago', status: 'approved' },
            ].map((submission, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200 group cursor-pointer">
                <div className="flex-1">
                  <p className="text-sm text-gray-900 group-hover:text-[#b91c1c] transition-colors">{submission.name}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{submission.id} • {submission.project}</p>
                  <p className="text-xs text-gray-500 mt-1">{submission.time}</p>
                </div>
                <Badge 
                  className={
                    submission.status === 'approved' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white border-0' :
                    submission.status === 'reviewed' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0' : 
                    'bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0'
                  }
                >
                  {submission.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>



        {/* System Alerts */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              System Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="p-4 bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-red-700" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-red-900 mb-1">Submission Deadline Approaching</p>
                  <p className="text-xs text-red-700">
                    Final project deadline is in 3 days. 23 students haven't submitted yet.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-amber-50 to-amber-100 border-2 border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-amber-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-amber-700" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-amber-900 mb-1">Pending Evaluations</p>
                  <p className="text-xs text-amber-700">
                    23 project submissions are waiting for your review.
                  </p>
                </div>
              </div>
            </div>



            <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-4 h-4 text-blue-700" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-blue-900 mb-1">Mentorship Sessions</p>
                  <p className="text-xs text-blue-700">
                    5 students have requested mentorship sessions this week.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>



      {/* Quick Actions */}
      <Card className="border-0 shadow-xl">
        <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button className="h-24 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <CheckSquare className="w-6 h-6" />
              <span className="text-sm">Review Submissions</span>
            </Button>
            
            <Button className="h-24 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <Award className="w-6 h-6" />
              <span className="text-sm">Grade Projects</span>
            </Button>
            
            <Button className="h-24 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <Users className="w-6 h-6" />
              <span className="text-sm">Manage Students</span>
            </Button>
            
            <Button className="h-24 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <TrendingUp className="w-6 h-6" />
              <span className="text-sm">View Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>



      {/* Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* This Week Stats */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="border-b-2 border-[#b91c1c] bg-gradient-to-r from-gray-50 to-white">
            <CardTitle className="text-lg text-[#b91c1c]">
              This Week
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">New Submissions</span>
              <span className="text-lg text-gray-900">15</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Projects Reviewed</span>
              <span className="text-lg text-gray-900">28</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Grades Assigned</span>
              <span className="text-lg text-gray-900">22</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Mentorship Sessions</span>
              <span className="text-lg text-gray-900">8</span>
            </div>
          </CardContent>
        </Card>



        {/* Performance Metrics */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="border-b-2 border-[#b91c1c] bg-gradient-to-r from-gray-50 to-white">
            <CardTitle className="text-lg text-[#b91c1c]">
              Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Avg. Review Time</span>
              <span className="text-lg text-gray-900">2.4 days</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Student Satisfaction</span>
              <span className="text-lg text-green-600">94%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">On-time Submissions</span>
              <span className="text-lg text-gray-900">87%</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Grade Distribution</span>
              <span className="text-sm text-gray-900">A: 23%, B: 45%</span>
            </div>
          </CardContent>
        </Card>



        {/* Upcoming Events */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="border-b-2 border-[#b91c1c] bg-gradient-to-r from-gray-50 to-white">
            <CardTitle className="text-lg text-[#b91c1c]">
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">Final Presentations</p>
                <p className="text-xs text-gray-600 mt-0.5">March 15-17, 2024</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <BookOpen className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">Grade Submission Deadline</p>
                <p className="text-xs text-gray-600 mt-0.5">March 20, 2024</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <Users className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">Faculty Meeting</p>
                <p className="text-xs text-gray-600 mt-0.5">March 22, 2024</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

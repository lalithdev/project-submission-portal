import { Alert, AlertDescription } from "./ui/Alert";
import { Button } from "./ui/Button";

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { AlertTriangle, Download, Calendar, User, BarChart, FileText, Trophy, Award } from 'lucide-react';



export function OverviewView() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-md border border-gray-100 p-6">
        <h1 className="text-3xl text-gray-800 mb-1">Welcome, LALITH ADITYA SINGURAPU</h1>
        <p className="text-gray-600">Student Dashboard - Track your internship progress</p>
      </div>



      {/* Important Notice */}
      <Alert className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
          </div>
          <AlertDescription className="flex-1">
            <div className="mb-3">
              <h3 className="text-lg text-amber-900 mb-2">Important Notice - Social Internship Closure</h3>
            </div>
            <div className="space-y-2 text-sm text-amber-800">
              <p>
                This is to inform you that the Social Internship process will be officially closed on <strong>18-07-2025</strong>.
              </p>
              <p>
                All students (whether they have completed their Social Internship or not) are requested to visit the SAC Office for any queries or issues.
              </p>
              <p>
                Kindly ensure that you receive your concerns between <strong>16-07-2025 and 17-07-2025</strong>.
              </p>
              <p className="text-red-700 pt-2">
                <strong>⚠ No queries will be entertained after the mentioned dates.</strong>
              </p>
            </div>
          </AlertDescription>
        </div>
      </Alert>



      {/* Stats Grid */}
      <div>
        <h3 className="text-xl text-gray-800 mb-4">Internship Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Selected Domain */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Selected Domain</CardTitle>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <User className="h-5 w-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-blue-900">Agriculture</div>
            </CardContent>
          </Card>



          {/* Days Completed */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Days Completed</CardTitle>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-5 w-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-green-900">7/7</div>
              <p className="text-xs text-green-600 mt-1">100% Complete</p>
            </CardContent>
          </Card>



          {/* Faculty Mentor ID */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-purple-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Faculty Mentor ID</CardTitle>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <User className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-purple-900">3661</div>
            </CardContent>
          </Card>
        </div>
      </div>



      {/* Performance Grid */}
      <div>
        <h3 className="text-xl text-gray-800 mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Internal Marks */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-indigo-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Internal Marks</CardTitle>
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <BarChart className="h-5 w-5 text-indigo-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-indigo-900">59/60</div>
              <p className="text-xs text-indigo-600 mt-1">98.3% Score</p>
            </CardContent>
          </Card>



          {/* Final Report */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-teal-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Final Report</CardTitle>
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-teal-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-teal-900">25/25</div>
              <p className="text-xs text-teal-600 mt-1">Perfect Score</p>
            </CardContent>
          </Card>



          {/* Final Presentation */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-orange-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Final Presentation</CardTitle>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Trophy className="h-5 w-5 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-orange-900">14/10</div>
              <p className="text-xs text-orange-600 mt-1">Outstanding!</p>
            </CardContent>
          </Card>
        </div>
      </div>



      {/* Final Results Grid */}
      <div>
        <h3 className="text-xl text-gray-800 mb-4">Final Results</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Marks */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-gray-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Total Marks</CardTitle>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <BarChart className="h-5 w-5 text-gray-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-gray-900">98/100</div>
              <p className="text-xs text-gray-600 mt-1">Excellent Performance</p>
            </CardContent>
          </Card>



          {/* Grade */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-emerald-50 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Grade</CardTitle>
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Award className="h-5 w-5 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg text-emerald-900 mb-1">Certificate of Excellence</div>
              <div className="text-4xl text-emerald-600">(A)</div>
            </CardContent>
          </Card>



          {/* Download Certificate */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-[#b91c1c]/10 to-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm text-gray-600 uppercase tracking-wide">Certificate</CardTitle>
              <div className="w-10 h-10 bg-[#b91c1c]/10 rounded-lg flex items-center justify-center">
                <Download className="h-5 w-5 text-[#b91c1c]" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 mb-4">
                Your certificate is ready! Download, print, and get it signed by the Director SAC.
              </p>
              <Button className="w-full bg-gradient-to-r from-[#b91c1c] to-[#991b1b] hover:from-[#991b1b] hover:to-[#7f1d1d] text-white shadow-md hover:shadow-lg transition-all duration-300">
                <Download className="w-4 h-4 mr-2" />
                Download Certificate
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>



      {/* Footer Note */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
        <p className="text-sm text-gray-600 text-center">
          <strong>Note:</strong> This is a demo version. Please contact the SAC Department for official reports and certificates.
        </p>
      </div>
    </div>
  );
}

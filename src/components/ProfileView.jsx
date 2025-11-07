import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from "./ui/Button";

import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { User, Phone, Home, Edit } from 'lucide-react';



export function ProfileView() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8 bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-md border border-gray-100 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[#b91c1c] to-[#991b1b] rounded-2xl flex items-center justify-center shadow-lg">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl text-gray-800 mb-1">Profile</h1>
            <p className="text-gray-600">Manage your personal information</p>
          </div>
        </div>
      </div>



      {/* Tabs */}
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-white shadow-md border border-gray-200 rounded-xl">
          <TabsTrigger 
            value="personal" 
            className="flex items-center gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#b91c1c] data-[state=active]:to-[#991b1b] data-[state=active]:text-white rounded-lg transition-all"
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Personal Information</span>
            <span className="sm:hidden">Personal</span>
          </TabsTrigger>
          <TabsTrigger 
            value="contact" 
            className="flex items-center gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#b91c1c] data-[state=active]:to-[#991b1b] data-[state=active]:text-white rounded-lg transition-all"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Contact Information</span>
            <span className="sm:hidden">Contact</span>
          </TabsTrigger>
          <TabsTrigger 
            value="accommodation" 
            className="flex items-center gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#b91c1c] data-[state=active]:to-[#991b1b] data-[state=active]:text-white rounded-lg transition-all"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Accommodation Details</span>
            <span className="sm:hidden">Home</span>
          </TabsTrigger>
        </TabsList>



        <TabsContent value="personal" className="mt-8">
          <Card className="border-0 shadow-xl">
            <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <CardTitle className="text-xl text-[#b91c1c] flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-gray-700">Full Name</Label>
                  <Input 
                    id="name" 
                    value="LALITH ADITYA SINGURAPU" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="id" className="text-gray-700">ID Number</Label>
                  <Input 
                    id="id" 
                    value="240003810" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3">
                  <Label htmlFor="gender" className="text-gray-700">Gender</Label>
                  <Input 
                    id="gender" 
                    value="Male" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3">
                  <Label htmlFor="branch" className="text-gray-700">Branch</Label>
                  <Input 
                    id="branch" 
                    value="B.Tech CSE" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3">
                  <Label htmlFor="year" className="text-gray-700">Year</Label>
                  <Input 
                    id="year" 
                    value="2nd Year" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3">
                  <Label htmlFor="section" className="text-gray-700">Section</Label>
                  <Input 
                    id="section" 
                    value="A" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>
              </div>



              <div className="flex justify-end pt-6 border-t border-gray-100">
                <Button className="bg-gradient-to-r from-[#b91c1c] to-[#991b1b] hover:from-[#991b1b] hover:to-[#7f1d1d] text-white px-8 shadow-md hover:shadow-lg transition-all duration-300">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>



        <TabsContent value="contact" className="mt-8">
          <Card className="border-0 shadow-xl">
            <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <CardTitle className="text-xl text-[#b91c1c] flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-gray-700">Email Address</Label>
                  <Input 
                    id="email" 
                    value="lalith.aditya@example.com" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-gray-700">Phone Number</Label>
                  <Input 
                    id="phone" 
                    value="+91 9876543210" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3">
                  <Label htmlFor="emergency" className="text-gray-700">Emergency Contact</Label>
                  <Input 
                    id="emergency" 
                    value="+91 9876543211" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3">
                  <Label htmlFor="parent" className="text-gray-700">Parent/Guardian</Label>
                  <Input 
                    id="parent" 
                    value="Mr. Ravi Singurapu" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>



        <TabsContent value="accommodation" className="mt-8">
          <Card className="border-0 shadow-xl">
            <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <CardTitle className="text-xl text-[#b91c1c] flex items-center gap-2">
                <Home className="w-5 h-5" />
                Accommodation Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="hostel" className="text-gray-700">Hostel Name</Label>
                  <Input 
                    id="hostel" 
                    value="Kaveri Hostel" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="room" className="text-gray-700">Room Number</Label>
                  <Input 
                    id="room" 
                    value="K-204" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3 md:col-span-2">
                  <Label htmlFor="address" className="text-gray-700">Home Address</Label>
                  <Input 
                    id="address" 
                    value="123, MG Road, Hyderabad, Telangana - 500001" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>



                <div className="space-y-3">
                  <Label htmlFor="pincode" className="text-gray-700">PIN Code</Label>
                  <Input 
                    id="pincode" 
                    value="500001" 
                    readOnly 
                    className="border-0 border-b-2 border-gray-200 rounded-none bg-transparent focus:border-[#b91c1c] transition-colors px-0 h-12"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>



      {/* Footer */}
      <div className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <span>© 2025 Smart Village Revolution. All Rights Reserved.</span>
          <span>Designed and Developed by Purani Kartik (22691) | GeoCats CodeClub</span>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Eye, EyeOff, Smartphone, X, Shield } from 'lucide-react';



export function TeacherLoginPage({ onLogin }) {
  const [teacherId, setTeacherId] = useState('T001');
  const [password, setPassword] = useState('admin123');
  const [captcha, setCaptcha] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(true);
  const [codeSent, setCodeSent] = useState(false);
  const [step, setStep] = useState(1); // 1: credentials, 2: verification



  const handleSendCode = () => {
    if (teacherId && password && captcha) {
      setCodeSent(true);
      setStep(2);
      // Simulate sending SMS
      setTimeout(() => {
        alert('Verification code sent to your registered mobile number: +91 9876543210');
      }, 500);
    }
  };



  const handleVerifyAndLogin = () => {
    if (verificationCode === '123456') { // Mock verification
      onLogin();
    } else {
      alert('Invalid verification code. Please try again.');
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Success notification */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 max-w-sm">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <span>Logged out successfully</span>
            <button 
              onClick={() => setShowSuccess(false)}
              className="ml-auto flex-shrink-0 hover:bg-green-700 rounded p-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}



      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="mb-8">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-gradient-to-br from-[#b91c1c] to-[#7f1d1d] p-4 rounded-2xl shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-4xl text-gray-800 mb-2">Project Submission</h1>
              <h2 className="text-3xl text-[#b91c1c]">Portal</h2>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#b91c1c] text-white px-4 py-2 rounded-full text-sm">
              <Shield className="w-4 h-4" />
              <span>Teacher/Admin Access</span>
            </div>
          </div>



          {/* Login Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 space-y-6">
            {step === 1 ? (
              <>
                {/* Teacher ID */}
                <div className="space-y-2">
                  <label className="block text-sm text-gray-700 mb-2">Teacher/Admin ID</label>
                  <Input
                    type="text"
                    value={teacherId}
                    onChange={(e) => setTeacherId(e.target.value)}
                    className="w-full h-12 bg-blue-50 border-blue-100 text-center transition-all focus:bg-blue-100 focus:border-blue-300"
                    placeholder="Enter your ID"
                  />
                </div>



                {/* Password */}
                <div className="space-y-2">
                  <label className="block text-sm text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 bg-gray-50 border-gray-200 text-center pr-12 transition-all focus:bg-gray-100 focus:border-gray-300"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>



                {/* CAPTCHA */}
                <div className="space-y-2">
                  <label className="block text-sm text-gray-700 mb-2">Security Verification</label>
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-6 py-3 border-2 border-[#b91c1c] rounded-lg select-none tracking-widest">
                      A B 3 X 9 K
                    </div>
                    <Input
                      type="text"
                      value={captcha}
                      onChange={(e) => setCaptcha(e.target.value)}
                      className="flex-1 h-12 border-gray-200 transition-all focus:border-[#b91c1c]"
                      placeholder="Enter code"
                    />
                  </div>
                </div>



                {/* Two-Factor Authentication Notice */}
                <div className="bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Smartphone className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-amber-900">Two-Factor Authentication Enabled</p>
                      <p className="text-xs text-amber-700 mt-1">You'll receive a verification code on your registered mobile number.</p>
                    </div>
                  </div>
                </div>



                {/* Send Verification Code Button */}
                <div className="space-y-3 pt-2">
                  <Button 
                    onClick={handleSendCode}
                    className="w-full h-12 bg-gradient-to-r from-[#b91c1c] to-[#991b1b] hover:from-[#991b1b] hover:to-[#7f1d1d] text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Smartphone className="w-4 h-4 mr-2" />
                    Send Verification Code
                  </Button>
                </div>
              </>
            ) : (
              <>
                {/* Verification Step */}
                <div className="text-center space-y-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 p-6 rounded-xl">
                    <div className="inline-flex p-4 bg-white rounded-full mb-4 shadow-md">
                      <Smartphone className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-gray-800 mb-2">Verification Code Sent!</p>
                    <p className="text-sm text-gray-600">
                      Enter the 6-digit code sent to
                    </p>
                    <p className="text-sm text-gray-900 mt-1">
                      +91 9876543210
                    </p>
                  </div>



                  <div className="space-y-2">
                    <label className="block text-sm text-gray-700 mb-2">Enter Verification Code</label>
                    <Input
                      type="text"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      className="w-full h-14 bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-amber-300 text-center text-xl tracking-[0.5em] focus:border-amber-400 focus:bg-amber-100 transition-all"
                      placeholder="000000"
                      maxLength={6}
                    />
                  </div>



                  <div className="flex gap-3">
                    <Button 
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="flex-1 h-12 border-2 border-gray-300 hover:bg-gray-50"
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={handleVerifyAndLogin}
                      className="flex-1 h-12 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Verify & Login
                    </Button>
                  </div>



                  <button
                    onClick={handleSendCode}
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                  >
                    Didn't receive code? Resend
                  </button>
                </div>
              </>
            )}



            {/* Footer link */}
            <div className="text-center pt-2 border-t border-gray-100">
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors">
                Need help accessing your account?
              </a>
            </div>
          </div>



          {/* Footer */}
          <div className="text-center text-sm text-gray-500">
            <p>Secured with two-factor authentication</p>
          </div>
        </div>
      </div>
    </div>
  );
}

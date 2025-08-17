import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Separator } from "@/components/ui/separator";
import { Heart, Upload, User, Phone, Mail, MapPin, Calendar, Shield, CheckCircle2, Chrome } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "login" | "signup";
  onSwitchMode: (mode: "login" | "signup") => void;
  onAuthSuccess?: () => void;
}

export const AuthModal = ({ isOpen, onClose, mode, onSwitchMode, onAuthSuccess }: AuthModalProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    bloodGroup: "",
    age: "",
    weight: "",
    address: "",
    aadharNumber: "",
    profilePhoto: null as File | null
  });
  const [otpCode, setOtpCode] = useState("");
  const [phoneOtpCode, setPhoneOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, profilePhoto: file }));
      toast({
        title: "Photo uploaded successfully",
        description: "Your profile photo has been selected.",
      });
    }
  };

  const handleGoogleLogin = () => {
    toast({
      title: "Google Login",
      description: "Redirecting to Google authentication...",
    });
    // Here you would integrate with Google OAuth
    setTimeout(() => {
      toast({
        title: "Login Successful",
        description: "Welcome to Rakt-Daan!",
      });
      onAuthSuccess?.();
      onClose();
    }, 2000);
  };

  const sendPhoneOTP = () => {
    if (formData.phone.length === 10) {
      setPhoneOtpSent(true);
      toast({
        title: "OTP Sent",
        description: `Verification code sent to ${formData.phone}`,
      });
      console.log(`Sending OTP to phone: ${formData.phone}`);
    } else {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid 10-digit phone number.",
        variant: "destructive"
      });
    }
  };

  const verifyPhoneOTP = () => {
    if (phoneOtpCode.length === 6) {
      toast({
        title: "Phone Verified",
        description: "Your phone number has been verified successfully.",
      });
      setStep(2);
    } else {
      toast({
        title: "Invalid OTP",
        description: "Please enter the correct 6-digit OTP.",
        variant: "destructive"
      });
    }
  };

  const sendAadharOTP = () => {
    if (formData.aadharNumber.length === 12) {
      setOtpSent(true);
      toast({
        title: "Aadhar OTP Sent",
        description: "Verification code sent to your registered mobile number.",
      });
      console.log(`Sending Aadhar OTP for: ${formData.aadharNumber}`);
    } else {
      toast({
        title: "Invalid Aadhar Number",
        description: "Please enter a valid 12-digit Aadhar number.",
        variant: "destructive"
      });
    }
  };

  const verifyAadharOTP = () => {
    if (otpCode.length === 6) {
      toast({
        title: "Aadhar Verified",
        description: "Your Aadhar has been verified successfully.",
      });
      setStep(3);
    } else {
      toast({
        title: "Invalid OTP",
        description: "Please enter the correct 6-digit OTP.",
        variant: "destructive"
      });
    }
  };

  const handleLogin = () => {
    if (formData.email && formData.password) {
      toast({
        title: "Login Successful",
        description: "Welcome back to Rakt-Daan!",
      });
      onAuthSuccess?.();
      onClose();
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        bloodGroup: "",
        age: "",
        weight: "",
        address: "",
        aadharNumber: "",
        profilePhoto: null
      });
    } else {
      toast({
        title: "Login Failed",
        description: "Please enter valid email and password.",
        variant: "destructive"
      });
    }
  };

  const handleSignup = () => {
    toast({
      title: "Registration Successful",
      description: "Welcome to Rakt-Daan! Your profile has been created.",
    });
    onAuthSuccess?.();
    onClose();
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      bloodGroup: "",
      age: "",
      weight: "",
      address: "",
      aadharNumber: "",
      profilePhoto: null
    });
    setStep(1);
    setOtpSent(false);
    setPhoneOtpSent(false);
    setOtpCode("");
    setPhoneOtpCode("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md sm:max-w-lg lg:max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-red-50 to-white">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-center space-x-2 text-2xl">
            <Heart className="h-6 w-6 text-red-600" />
            <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              {mode === "login" ? "Welcome Back" : "Join Rakt-Daan"}
            </span>
          </DialogTitle>
        </DialogHeader>

        <Tabs value={mode} onValueChange={(value) => onSwitchMode(value as "login" | "signup")} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
            <TabsTrigger value="login" className="text-sm sm:text-base data-[state=active]:bg-red-600 data-[state=active]:text-white">Login</TabsTrigger>
            <TabsTrigger value="signup" className="text-sm sm:text-base data-[state=active]:bg-red-600 data-[state=active]:text-white">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="shadow-lg border-red-100">
              <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg">
                <CardTitle className="text-center">Sign In to Your Account</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                {/* Google Login Button */}
                <Button
                  onClick={handleGoogleLogin}
                  variant="outline"
                  className="w-full border-2 border-gray-300 hover:border-red-300 hover:bg-red-50 py-3 text-gray-700 font-medium"
                >
                  <Chrome className="h-5 w-5 mr-3 text-blue-600" />
                  Continue with Google
                </Button>

                <div className="relative">
                  <Separator />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white px-3 text-sm text-gray-500">or sign in with email</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-email" className="text-gray-700 font-medium">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="border-2 border-gray-200 focus:border-red-400 py-3"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password" className="text-gray-700 font-medium">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="border-2 border-gray-200 focus:border-red-400 py-3"
                  />
                </div>
                <Button onClick={handleLogin} className="w-full bg-red-600 hover:bg-red-700 py-3 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                  Sign In
                </Button>
                <div className="text-center text-sm text-gray-600">
                  Don't have an account?{" "}
                  <button
                    onClick={() => onSwitchMode("signup")}
                    className="text-red-600 hover:underline font-medium"
                  >
                    Sign up here
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="signup">
            {step === 1 && (
              <Card className="shadow-lg border-red-100">
                <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg">
                  <CardTitle className="text-center">Create Your Profile</CardTitle>
                  <div className="flex justify-center">
                    <Badge variant="secondary" className="text-xs bg-white/20">Step 1 of 3: Basic Information & Phone Verification</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                  {/* Google Signup Button */}
                  <Button
                    onClick={handleGoogleLogin}
                    variant="outline"
                    className="w-full border-2 border-gray-300 hover:border-red-300 hover:bg-red-50 py-3 text-gray-700 font-medium"
                  >
                    <Chrome className="h-5 w-5 mr-3 text-blue-600" />
                    Continue with Google
                  </Button>

                  <div className="relative">
                    <Separator />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-white px-3 text-sm text-gray-500">or create account manually</span>
                    </div>
                  </div>

                  {/* Profile Photo Upload */}
                  <div className="flex flex-col items-center space-y-4">
                    <Avatar className="h-24 w-24 border-4 border-red-200">
                      <AvatarImage src={formData.profilePhoto ? URL.createObjectURL(formData.profilePhoto) : ""} />
                      <AvatarFallback className="bg-red-100 text-red-600 text-2xl">
                        <User className="h-10 w-10" />
                      </AvatarFallback>
                    </Avatar>
                    <Label htmlFor="photo-upload" className="cursor-pointer">
                      <div className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-md hover:shadow-lg">
                        <Upload className="h-4 w-4" />
                        <span className="text-sm font-medium">Upload Profile Photo</span>
                      </div>
                      <Input
                        id="photo-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoUpload}
                      />
                    </Label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* ... keep existing code (form fields) */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-700 font-medium">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="border-2 border-gray-200 focus:border-red-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-700 font-medium">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="border-2 border-gray-200 focus:border-red-400"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="phone" className="text-gray-700 font-medium">Mobile Number *</Label>
                      <div className="flex space-x-2">
                        <Input
                          id="phone"
                          placeholder="Enter 10-digit mobile number"
                          maxLength={10}
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value.replace(/\D/g, ''))}
                          disabled={phoneOtpSent}
                          className="border-2 border-gray-200 focus:border-red-400"
                        />
                        {!phoneOtpSent ? (
                          <Button
                            onClick={sendPhoneOTP}
                            className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap font-medium"
                            disabled={formData.phone.length !== 10}
                          >
                            Send OTP
                          </Button>
                        ) : (
                          <Button
                            onClick={() => {
                              setPhoneOtpSent(false);
                              setPhoneOtpCode("");
                            }}
                            variant="outline"
                            className="whitespace-nowrap border-2"
                          >
                            Change
                          </Button>
                        )}
                      </div>
                    </div>

                    {phoneOtpSent && (
                      <div className="space-y-4 sm:col-span-2">
                        <div className="text-center bg-blue-50 p-4 rounded-lg">
                          <p className="text-sm text-blue-800 mb-4 font-medium">
                            Enter the 6-digit OTP sent to {formData.phone}
                          </p>
                          <div className="flex justify-center">
                            <InputOTP value={phoneOtpCode} onChange={setPhoneOtpCode} maxLength={6}>
                              <InputOTPGroup>
                                <InputOTPSlot index={0} className="border-2 border-blue-300" />
                                <InputOTPSlot index={1} className="border-2 border-blue-300" />
                                <InputOTPSlot index={2} className="border-2 border-blue-300" />
                                <InputOTPSlot index={3} className="border-2 border-blue-300" />
                                <InputOTPSlot index={4} className="border-2 border-blue-300" />
                                <InputOTPSlot index={5} className="border-2 border-blue-300" />
                              </InputOTPGroup>
                            </InputOTP>
                          </div>
                        </div>
                        <Button
                          onClick={verifyPhoneOTP}
                          className="w-full bg-green-600 hover:bg-green-700 font-medium"
                          disabled={phoneOtpCode.length !== 6}
                        >
                          Verify Phone Number
                        </Button>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="bloodGroup" className="text-gray-700 font-medium">Blood Group *</Label>
                      <select
                        id="bloodGroup"
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-md focus:outline-none focus:border-red-400"
                        value={formData.bloodGroup}
                        onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                      >
                        <option value="">Select Blood Group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="age" className="text-gray-700 font-medium">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        placeholder="Enter your age"
                        value={formData.age}
                        onChange={(e) => handleInputChange("age", e.target.value)}
                        className="border-2 border-gray-200 focus:border-red-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="weight" className="text-gray-700 font-medium">Weight (kg) *</Label>
                      <Input
                        id="weight"
                        type="number"
                        placeholder="Enter your weight"
                        value={formData.weight}
                        onChange={(e) => handleInputChange("weight", e.target.value)}
                        className="border-2 border-gray-200 focus:border-red-400"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-gray-700 font-medium">Address *</Label>
                    <Input
                      id="address"
                      placeholder="Enter your complete address"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className="border-2 border-gray-200 focus:border-red-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-gray-700 font-medium">Password *</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Create password"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        className="border-2 border-gray-200 focus:border-red-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-gray-700 font-medium">Confirm Password *</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        className="border-2 border-gray-200 focus:border-red-400"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card className="shadow-lg border-red-100">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                  <CardTitle className="text-center">Aadhar Verification</CardTitle>
                  <div className="flex justify-center">
                    <Badge variant="secondary" className="text-xs bg-white/20">Step 2 of 3: Identity Verification</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                  <div className="text-center">
                    <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600 text-sm">
                      We need to verify your identity for secure blood donation transactions
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="aadhar" className="text-gray-700 font-medium">Aadhar Number *</Label>
                      <Input
                        id="aadhar"
                        placeholder="Enter 12-digit Aadhar number"
                        maxLength={12}
                        value={formData.aadharNumber}
                        onChange={(e) => handleInputChange("aadharNumber", e.target.value.replace(/\D/g, ''))}
                        className="border-2 border-gray-200 focus:border-blue-400"
                      />
                    </div>

                    {!otpSent ? (
                      <Button
                        onClick={sendAadharOTP}
                        className="w-full bg-blue-600 hover:bg-blue-700 font-medium"
                        disabled={formData.aadharNumber.length !== 12}
                      >
                        Send OTP for Verification
                      </Button>
                    ) : (
                      <div className="space-y-4">
                        <div className="text-center bg-blue-50 p-4 rounded-lg">
                          <p className="text-sm text-blue-800 mb-4 font-medium">
                            Enter the 6-digit OTP sent to your registered mobile number
                          </p>
                          <div className="flex justify-center">
                            <InputOTP value={otpCode} onChange={setOtpCode} maxLength={6}>
                              <InputOTPGroup>
                                <InputOTPSlot index={0} className="border-2 border-blue-300" />
                                <InputOTPSlot index={1} className="border-2 border-blue-300" />
                                <InputOTPSlot index={2} className="border-2 border-blue-300" />
                                <InputOTPSlot index={3} className="border-2 border-blue-300" />
                                <InputOTPSlot index={4} className="border-2 border-blue-300" />
                                <InputOTPSlot index={5} className="border-2 border-blue-300" />
                              </InputOTPGroup>
                            </InputOTP>
                          </div>
                        </div>
                        <Button
                          onClick={verifyAadharOTP}
                          className="w-full bg-green-600 hover:bg-green-700 font-medium"
                          disabled={otpCode.length !== 6}
                        >
                          Verify OTP
                        </Button>
                        <Button
                          onClick={() => setOtpSent(false)}
                          variant="outline"
                          className="w-full border-2"
                        >
                          Resend OTP
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 3 && (
              <Card className="shadow-lg border-green-200">
                <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
                  <CardTitle className="text-center">Registration Complete!</CardTitle>
                  <div className="flex justify-center">
                    <Badge variant="secondary" className="text-xs bg-white/20">Step 3 of 3: Confirmation</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                  <div className="text-center">
                    <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">
                      Your profile has been created successfully! You can now start saving lives through blood donation.
                    </p>
                  </div>

                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-800 mb-3">What's Next?</h3>
                    <ul className="text-sm text-green-700 space-y-2">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                        Complete eligibility assessment before donation
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                        Explore nearby blood banks and hospitals
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                        Earn digital rewards for your donations
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                        Join our community of life-savers
                      </li>
                    </ul>
                  </div>

                  <Button onClick={handleSignup} className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-lg py-4 font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                    Start Your Journey as a Life Saver
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};


import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, UserPlus, Search, Phone, Heart, CheckCircle, Info, ArrowLeft } from "lucide-react";
import { BloodDonationBenefits } from "./BloodDonatationBenefits";
import { MembershipForm } from "./MembershipForm";
import { AuthModal } from "./AuthModal";
import { useToast } from "@/hooks/use-toast";

export const DonorFlowChart = () => {
  const [showBenefits, setShowBenefits] = useState(false);
  const [showMembership, setShowMembership] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  const { toast } = useToast();

  if (showBenefits) {
    return <BloodDonationBenefits onBack={() => setShowBenefits(false)} />;
  }

  if (showMembership) {
    return (
      <div>
        <Button 
          variant="ghost" 
          onClick={() => setShowMembership(false)}
          className="mb-4 hover:bg-red-50 text-red-600"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Flow Chart
        </Button>
        <MembershipForm />
      </div>
    );
  }

  const handleStartSearching = () => {
    toast({
      title: "Get Started! 🚀",
      description: "Create an account to start searching for donors",
    });
    setAuthMode("signup");
    setShowAuth(true);
  };

  const steps = [
    {
      id: 1,
      title: "Register",
      description: "Quick signup",
      icon: UserPlus,
      color: "bg-gradient-to-r from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      id: 2,
      title: "Get Membership",
      description: "₹199 instant access",
      icon: Search,
      color: "bg-gradient-to-r from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-700"
    },
    {
      id: 3,
      title: "AI Matching",
      description: "Find compatible donors",
      icon: CheckCircle,
      color: "bg-gradient-to-r from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-700"
    },
    {
      id: 4,
      title: "Contact & Donate",
      description: "Direct connection",
      icon: Heart,
      color: "bg-gradient-to-r from-red-500 to-red-600",
      bgColor: "bg-red-50",
      textColor: "text-red-700"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-3">
          How to Find Blood Donors
        </h2>
        <p className="text-gray-600 text-lg">Simple 4-step process in Kanpur</p>
      </div>

      {/* Compact Flow Chart */}
      <Card className="mb-8 overflow-hidden border-0 shadow-lg bg-gradient-to-br from-white to-gray-50">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                <div className={`${step.bgColor} rounded-xl p-4 text-center transition-all duration-300 hover:scale-105 hover:shadow-md`}>
                  <div className={`${step.color} text-white p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center shadow-lg`}>
                    <step.icon className="h-6 w-6" />
                  </div>
                  <h3 className={`font-bold ${step.textColor} text-sm mb-1`}>
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-xs">{step.description}</p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-5 w-5 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6 text-center">
            <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-red-800 mb-2">Need Blood Urgently?</h3>
            <p className="text-red-700 text-sm mb-4">
              Join thousands in Kanpur finding donors instantly
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-red-600 mb-4">
              <p><strong>✓</strong> Free for donors</p>
              <p><strong>✓</strong> AI matching</p>
              <p><strong>✓</strong> 24/7 support</p>
              <p><strong>✓</strong> Quick process</p>
            </div>
            <Button 
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg transform hover:scale-105 transition-all duration-200"
              onClick={handleStartSearching}
            >
              Start Searching Donors 🚀
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6 text-center">
            <Info className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-blue-800 mb-2">Learn More</h3>
            <p className="text-blue-700 text-sm mb-4">
              Discover the benefits of blood donation
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-blue-600 mb-4">
              <p><strong>✓</strong> Free health reports</p>
              <p><strong>✓</strong> Reward points</p>
              <p><strong>✓</strong> Gift cards</p>
              <p><strong>✓</strong> Health benefits</p>
            </div>
            <Button 
              variant="outline" 
              className="w-full border-blue-300 text-blue-700 hover:bg-blue-50 transform hover:scale-105 transition-all duration-200"
              onClick={() => setShowBenefits(true)}
            >
              <Info className="h-4 w-4 mr-2" />
              Benefits of Donation
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Stats Section */}
      <Card className="bg-gradient-to-r from-gray-50 to-white border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-red-600">5000+</div>
              <div className="text-sm text-gray-600">Active Donors</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">1200+</div>
              <div className="text-sm text-gray-600">Lives Saved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">AI</div>
              <div className="text-sm text-gray-600">Matching</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        mode={authMode}
        onSwitchMode={setAuthMode}
        onAuthSuccess={() => {
          setShowAuth(false);
          setShowMembership(true);
          toast({
            title: "Welcome! 🎉",
            description: "Account created successfully. Let's get your membership!",
          });
        }}
      />
    </div>
  );
};

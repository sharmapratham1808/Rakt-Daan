
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Zap, Users, Award, ArrowLeft, Phone, MessageCircle, FileText, Dna } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BloodDonationBenefitsProps {
  onBack: () => void;
}

export const BloodDonationBenefits = ({ onBack }: BloodDonationBenefitsProps) => {
  const { toast } = useToast();

  const handleBookAppointment = () => {
    toast({
      title: "Appointment Booking",
      description: "Redirecting to appointment booking system...",
    });
    // Simulate booking process
    setTimeout(() => {
      toast({
        title: "Appointment Confirmed",
        description: "Your blood donation appointment has been scheduled!",
      });
    }, 2000);
  };

  const handleCallSupport = () => {
    toast({
      title: "Calling Support",
      description: "Connecting you to our 24/7 support team at +91-9876543210...",
    });
  };

  const handleChat = () => {
    toast({
      title: "Live Chat Started",
      description: "You are now connected with our support representative!",
    });
  };

  const handleHealthReport = () => {
    toast({
      title: "Free Health Report",
      description: "Register as a donor to receive your comprehensive health report!",
    });
  };

  const handleStemCellInfo = () => {
    toast({
      title: "Stem Cell Donation",
      description: "Learn more about joining our stem cell donor registry with DKMS India!",
    });
  };

  const benefits = [
    {
      icon: Heart,
      title: "Health Benefits",
      description: "Regular blood donation helps maintain healthy iron levels and may reduce the risk of heart disease.",
      color: "text-red-500"
    },
    {
      icon: FileText,
      title: "Free Health Report",
      description: "Get comprehensive health screening including hemoglobin, blood pressure, weight, and complete blood analysis.",
      color: "text-green-500"
    },
    {
      icon: Shield,
      title: "Free Health Checkup",
      description: "Complete mini health screening with every donation - monitoring your vital health parameters.",
      color: "text-blue-500"
    },
    {
      icon: Dna,
      title: "Stem Cell Registry",
      description: "Join our movement with DKMS India to register as a stem cell donor and help fight blood cancer.",
      color: "text-purple-500"
    },
    {
      icon: Zap,
      title: "Boosts Energy",
      description: "Regular donation stimulates blood cell production, making you feel more energetic and healthier.",
      color: "text-yellow-500"
    },
    {
      icon: Users,
      title: "Save Lives",
      description: "One donation can save up to 3 lives. Be a hero in someone's story and fight blood cancer.",
      color: "text-green-600"
    },
    {
      icon: Award,
      title: "Rewards & Recognition",
      description: "Earn points, receive certificates, and redeem gift cards for your noble contribution to society.",
      color: "text-orange-500"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 hover:bg-red-50"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Flow Chart
        </Button>
        
        <div className="text-center mb-8">
          <Heart className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Blood Donation</h1>
          <p className="text-lg text-gray-600 mb-4">
            Discover how donating blood benefits both you and those in need
          </p>
          
          {/* Stem Cell Movement Banner */}
          <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200 mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <Dna className="h-6 w-6 text-purple-600" />
                <Badge className="bg-purple-600 text-white">DKMS India Partnership</Badge>
              </div>
              <h3 className="text-lg font-bold text-purple-800 mb-2">Join the Stem Cell Donor Movement</h3>
              <p className="text-purple-700 text-sm">
                We're collaborating with DKMS India to build the largest stem cell donor database. 
                Help us save lives from blood cancer - the biggest challenge facing our society today.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {benefits.map((benefit, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <benefit.icon className={`h-8 w-8 ${benefit.color}`} />
                <span className="text-xl">{benefit.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{benefit.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200 mb-6">
        <CardContent className="p-8 text-center">
          <h3 className="text-2xl font-bold text-red-800 mb-4">Ready to Donate?</h3>
          <p className="text-red-700 mb-6">
            Join our community of heroes and start making a difference today!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-sm text-red-600 mb-6">
            <div className="flex items-center justify-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Safe & Hygienic</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Heart className="h-4 w-4" />
              <span>Quick Process</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Free Health Report</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Award className="h-4 w-4" />
              <span>Earn Rewards</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={handleBookAppointment}
            >
              Book Donation
            </Button>
            <Button 
              variant="outline" 
              className="border-green-300 text-green-700 hover:bg-green-50"
              onClick={handleHealthReport}
            >
              <FileText className="h-4 w-4 mr-2" />
              Get Health Report
            </Button>
            <Button 
              variant="outline" 
              className="border-purple-300 text-purple-700 hover:bg-purple-50"
              onClick={handleStemCellInfo}
            >
              <Dna className="h-4 w-4 mr-2" />
              Stem Cell Info
            </Button>
            <Button 
              variant="outline" 
              className="border-blue-300 text-blue-700 hover:bg-blue-50"
              onClick={handleCallSupport}
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Support
            </Button>
          </div>
          
          <Button 
            variant="outline" 
            className="border-green-300 text-green-700 hover:bg-green-50"
            onClick={handleChat}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Live Chat Support
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

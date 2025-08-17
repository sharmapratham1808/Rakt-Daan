
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, CreditCard, Smartphone, Building2, Award, Dna, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


export const PaymentSection = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    toast({
      title: "Amount Selected",
      description: `₹${amount} selected for donation`,
    });
  };

  const handlePayment = (method: string) => {
    if (!selectedAmount) {
      toast({
        title: "Select Amount",
        description: "Please select a donation amount first",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    toast({
      title: "Processing Payment",
      description: `Redirecting to ${method} for ₹${selectedAmount}...`,
    });

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Payment Successful!",
        description: `Your donation of ₹${selectedAmount} helps save lives! You've earned 50 reward points.`,
      });
      setSelectedAmount(null);
    }, 2000);
  };

  return (
    <section className="py-8 sm:py-16">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Support Blood Donation in Kanpur</h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mb-4">
          Your financial support helps us maintain our platform, reward donors, and expand our reach to save more lives.
        </p>
        
        {/* Stem Cell Movement Banner */}
        <Card className="max-w-3xl mx-auto bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <Dna className="h-6 w-6 text-purple-600" />
              <Badge className="bg-purple-600 text-white">DKMS India Partnership</Badge>
            </div>
            <h3 className="text-lg font-bold text-purple-800 mb-2">Join the Stem Cell Donor Movement</h3>
            <p className="text-purple-700 text-sm">
              We're collecting data of stem cell donors in collaboration with DKMS India - tackling society's biggest challenge: saving lives from blood cancer.
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="space-y-6">
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="text-center">
              <div className="bg-green-600 text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <IndianRupee className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl text-green-800">Traditional Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 text-center mb-6">
                Support our mission with secure traditional payment methods
              </p>
              
              <div className="grid grid-cols-3 gap-3 mb-6">
                <Button 
                  variant={selectedAmount === 100 ? "default" : "outline"} 
                  className={selectedAmount === 100 ? "bg-green-600 text-white" : "border-green-300 text-green-700 hover:bg-green-50"}
                  onClick={() => handleAmountSelect(100)}
                >
                  ₹100
                </Button>
                <Button 
                  variant={selectedAmount === 500 ? "default" : "outline"} 
                  className={selectedAmount === 500 ? "bg-green-600 text-white" : "border-green-300 text-green-700 hover:bg-green-50"}
                  onClick={() => handleAmountSelect(500)}
                >
                  ₹500
                </Button>
                <Button 
                  variant={selectedAmount === 1000 ? "default" : "outline"} 
                  className={selectedAmount === 1000 ? "bg-green-600 text-white" : "border-green-300 text-green-700 hover:bg-green-50"}
                  onClick={() => handleAmountSelect(1000)}
                >
                  ₹1000
                </Button>
              </div>
              
              <div className="space-y-3">
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                  onClick={() => handlePayment("Card/UPI")}
                  disabled={isProcessing}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  {isProcessing ? "Processing..." : "Pay with Card/UPI"}
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full border-blue-300 text-blue-700 hover:bg-blue-50 py-3"
                  onClick={() => handlePayment("PhonePe/GPay")}
                  disabled={isProcessing}
                >
                  <Smartphone className="h-4 w-4 mr-2" />
                  Pay with PhonePe/GPay
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full border-purple-300 text-purple-700 hover:bg-purple-50 py-3"
                  onClick={() => handlePayment("Net Banking")}
                  disabled={isProcessing}
                >
                  <Building2 className="h-4 w-4 mr-2" />
                  Net Banking
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">How Your Donation Helps</h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-red-50 rounded-lg">
              <div className="bg-red-600 text-white p-2 rounded-full flex-shrink-0">
                <IndianRupee className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">₹100 - Basic Support</h4>
                <p className="text-sm text-gray-600">Maintains platform for one day + health reports</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-600 text-white p-2 rounded-full flex-shrink-0">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">₹500 - Health Reports</h4>
                <p className="text-sm text-gray-600">Free health reports for 20 blood donors</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
              <div className="bg-purple-600 text-white p-2 rounded-full flex-shrink-0">
                <Dna className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">₹1000 - Stem Cell Registry</h4>
                <p className="text-sm text-gray-600">Supports stem cell donor database with DKMS India</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
              <div className="bg-blue-600 text-white p-2 rounded-full flex-shrink-0">
                <Award className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">₹2000+ - Reward System</h4>
                <p className="text-sm text-gray-600">Funds gift cards and rewards for active donors</p>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <div className="flex items-center space-x-2 mb-2">
              <Badge className="bg-yellow-600 text-white">Tax Benefit</Badge>
            </div>
            <p className="text-sm text-yellow-800">
              Donations are eligible for tax deduction under Section 80G. All transactions are securely processed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

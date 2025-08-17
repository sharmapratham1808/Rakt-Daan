
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, Search, Heart, Shield, Users, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const MembershipForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    emergencyContact: "",
    acceptTerms: false,
    acceptDonation: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptTerms) {
      toast({
        title: "Terms Required",
        description: "Please accept the terms and conditions to proceed.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate payment processing
    setTimeout(() => {
      toast({
        title: "Membership Activated!",
        description: "Welcome to Rakt-Daan Premium! You can now search donors instantly.",
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
          <Search className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Quick Donor Search Membership</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Get instant access to our premium donor search with priority matching for just ₹199
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Membership Benefits */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-red-50 to-white border-red-200">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center">
                <Badge className="bg-red-600 text-white mr-2">Premium</Badge>
                Membership Benefits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Instant Donor Search</h4>
                  <p className="text-sm text-gray-600">Get matched with available donors within minutes</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Priority Support</h4>
                  <p className="text-sm text-gray-600">24/7 dedicated support for urgent cases</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Advanced Matching</h4>
                  <p className="text-sm text-gray-600">AI-powered donor compatibility analysis</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Location Tracking</h4>
                  <p className="text-sm text-gray-600">Real-time donor location and availability</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card className="bg-gradient-to-br from-green-50 to-white border-green-200">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <IndianRupee className="h-8 w-8 text-green-600" />
                <span className="text-4xl font-bold text-green-800">199</span>
                <span className="text-gray-600">one-time</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                This fee helps us maintain our platform and support underprivileged patients through our social foundation
              </p>
              <Badge className="bg-green-100 text-green-800">Lifetime Access</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Membership Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2 text-red-600" />
              Membership Registration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="emergency">Emergency Contact</Label>
                <Input
                  id="emergency"
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="space-y-3 pt-4 border-t">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.acceptTerms}
                    onCheckedChange={(checked) => handleInputChange("acceptTerms", checked)}
                  />
                  <Label htmlFor="terms" className="text-sm leading-relaxed">
                    I accept the <strong>Terms & Conditions</strong>. I understand that this ₹199 fee helps 
                    support underprivileged patients and maintains our platform through Step2gether Social Foundation.
                  </Label>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="donation"
                    checked={formData.acceptDonation}
                    onCheckedChange={(checked) => handleInputChange("acceptDonation", checked)}
                  />
                  <Label htmlFor="donation" className="text-sm leading-relaxed">
                    I would also like to contribute additionally to help more patients (Optional)
                  </Label>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Processing Payment..."
                ) : (
                  <>
                    <IndianRupee className="h-4 w-4 mr-2" />
                    Pay ₹199 & Activate Membership
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Important Notice */}
      <Card className="mt-8 bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-blue-900">Important Notice</h4>
              <p className="text-sm text-blue-800 mt-1">
                <strong>Donors don't need membership!</strong> Anyone can join as a donor for free. 
                This membership is only for those who need to search for donors quickly during emergencies.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

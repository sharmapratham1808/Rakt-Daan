
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FlaskConical, Home, Clock, FileText, MapPin, Phone, IndianRupee, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TestPackage {
  id: string;
  name: string;
  price: number;
  tests: string[];
  sampleType: string;
  reportTime: string;
}

export const PathologyServices = () => {
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    selectedPackage: "",
    preferredDate: "",
    preferredTime: "",
    instructions: ""
  });
  const [isBooking, setIsBooking] = useState(false);
  const { toast } = useToast();

  const testPackages: TestPackage[] = [
    {
      id: "basic",
      name: "Basic Health Checkup",
      price: 899,
      tests: ["Complete Blood Count", "Blood Sugar", "Lipid Profile", "Liver Function"],
      sampleType: "Blood",
      reportTime: "6 hours"
    },
    {
      id: "comprehensive",
      name: "Comprehensive Health Package",
      price: 1599,
      tests: ["CBC", "Diabetes Panel", "Thyroid Profile", "Kidney Function", "Vitamin D", "Vitamin B12"],
      sampleType: "Blood, Urine",
      reportTime: "12 hours"
    },
    {
      id: "cardiac",
      name: "Cardiac Risk Assessment",
      price: 1299,
      tests: ["Lipid Profile", "Troponin", "ECG", "Echo", "Stress Test"],
      sampleType: "Blood",
      reportTime: "8 hours"
    },
    {
      id: "diabetes",
      name: "Diabetes Monitoring",
      price: 699,
      tests: ["HbA1c", "Fasting Glucose", "Post Meal Glucose", "Microalbumin"],
      sampleType: "Blood, Urine",
      reportTime: "4 hours"
    }
  ];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.selectedPackage || !bookingForm.name || !bookingForm.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to book your test.",
        variant: "destructive"
      });
      return;
    }

    setIsBooking(true);
    
    setTimeout(() => {
      toast({
        title: "Booking Confirmed!",
        description: "Our team will contact you shortly to confirm your appointment.",
      });
      setIsBooking(false);
      setBookingForm({
        name: "", phone: "", email: "", address: "", selectedPackage: "",
        preferredDate: "", preferredTime: "", instructions: ""
      });
    }, 2000);
  };

  const selectedPackage = testPackages.find(pkg => pkg.id === bookingForm.selectedPackage);

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
          <FlaskConical className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Pathology Services</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Professional diagnostic services at your doorstep in Kanpur. Sample collection, testing, and reports delivered to your home.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Service Features */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
              <Home className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Home Collection</h3>
              <p className="text-gray-600">Professional sample collection at your convenient time and location</p>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
              <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick Reports</h3>
              <p className="text-gray-600">Fast and accurate test results delivered digitally within hours</p>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
              <FileText className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Digital Reports</h3>
              <p className="text-gray-600">Secure online access to all your test reports anytime, anywhere</p>
            </Card>
          </div>
        </div>

        {/* Test Packages */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Test Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testPackages.map((pkg) => (
              <Card key={pkg.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{pkg.name}</CardTitle>
                    <div className="text-right">
                      <div className="flex items-center">
                        <IndianRupee className="h-4 w-4 text-green-600" />
                        <span className="text-2xl font-bold text-green-600">{pkg.price}</span>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800 mt-1">{pkg.reportTime}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Tests Included:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {pkg.tests.map((test, index) => (
                          <li key={index} className="flex items-center">
                            <CheckCircle className="h-3 w-3 text-green-600 mr-2 flex-shrink-0" />
                            {test}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-sm text-gray-600">
                        <strong>Sample:</strong> {pkg.sampleType}
                      </p>
                    </div>
                    <Button
                      onClick={() => setBookingForm(prev => ({ ...prev, selectedPackage: pkg.id }))}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      Select Package
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-purple-600" />
                Book Home Collection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <Label htmlFor="package">Select Package *</Label>
                  <Select
                    value={bookingForm.selectedPackage}
                    onValueChange={(value) => setBookingForm(prev => ({ ...prev, selectedPackage: value }))}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Choose test package" />
                    </SelectTrigger>
                    <SelectContent>
                      {testPackages.map((pkg) => (
                        <SelectItem key={pkg.id} value={pkg.id}>
                          {pkg.name} - ₹{pkg.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, phone: e.target.value }))}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="address">Complete Address *</Label>
                  <Textarea
                    id="address"
                    value={bookingForm.address}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, address: e.target.value }))}
                    rows={3}
                    className="mt-1"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={bookingForm.preferredDate}
                      onChange={(e) => setBookingForm(prev => ({ ...prev, preferredDate: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="time">Preferred Time</Label>
                    <Select
                      value={bookingForm.preferredTime}
                      onValueChange={(value) => setBookingForm(prev => ({ ...prev, preferredTime: value }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning (8AM-12PM)</SelectItem>
                        <SelectItem value="afternoon">Afternoon (12PM-4PM)</SelectItem>
                        <SelectItem value="evening">Evening (4PM-8PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="instructions">Special Instructions</Label>
                  <Textarea
                    id="instructions"
                    value={bookingForm.instructions}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, instructions: e.target.value }))}
                    rows={2}
                    placeholder="Any special requirements or medical conditions to note..."
                    className="mt-1"
                  />
                </div>

                {selectedPackage && (
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-purple-900 mb-2">Package Summary</h4>
                    <p className="text-purple-800">{selectedPackage.name}</p>
                    <p className="text-purple-700 text-sm">Report in {selectedPackage.reportTime}</p>
                    <div className="flex items-center mt-2">
                      <IndianRupee className="h-4 w-4 text-purple-600" />
                      <span className="text-xl font-bold text-purple-600">{selectedPackage.price}</span>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3"
                  disabled={isBooking}
                >
                  {isBooking ? (
                    "Booking Appointment..."
                  ) : (
                    <>
                      <Phone className="h-4 w-4 mr-2" />
                      Book Home Collection
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">Need Help? Contact Us</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-blue-800">
              <div>
                <Phone className="h-5 w-5 mx-auto mb-2" />
                <p className="font-semibold">Call Us</p>
                <p>+91-9999-888-777</p>
              </div>
              <div>
                <Clock className="h-5 w-5 mx-auto mb-2" />
                <p className="font-semibold">Service Hours</p>
                <p>6:00 AM - 10:00 PM</p>
              </div>
              <div>
                <MapPin className="h-5 w-5 mx-auto mb-2" />
                <p className="font-semibold">Service Area</p>
                <p>All Kanpur Districts</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

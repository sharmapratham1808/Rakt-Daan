
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Users, Brain, Droplets, Award, ExternalLink, ArrowLeft } from "lucide-react";

interface BloodDonationAwarenessProps {
  onBack?: () => void;
}

export const BloodDonationAwareness = ({ onBack }: BloodDonationAwarenessProps) => {
  const handleDKMSRegistration = () => {
    window.open("https://www.dkms-india.org/register-now?utm_source=google&utm_medium=cpc&utm_campaign=google_non_brand_keywords&gad_source=1&gad_campaignid=22474923569&gclid=CjwKCAjw4K3DBhBqEiwAYtG_9ECS-HMseR5R8pvzNqnBTmW7eJY6bmDg0rUkPv22fA-zgdGZQvBx0RoCqXQQAvD_BwE", "_blank");
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      {onBack && (
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 hover:bg-red-50 text-red-600"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
      )}

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-4">
          Blood & Stem Cell Donation Awareness
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Learn about the life-saving impact of blood and stem cell donation, and discover how you can become a hero in Kanpur
        </p>
      </div>

      {/* Blood Donation Facts */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Blood Donation Facts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-red-50 to-white border-red-200 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <CardTitle className="text-center text-red-800">Every 2 Seconds</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-gray-700">
                Someone in India needs blood every 2 seconds. Your donation can be the difference between life and death.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-200 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle className="text-center text-blue-800">1 Donation = 3 Lives</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                <video 
                  className="w-full h-48 object-cover"
                  autoPlay 
                  loop 
                  muted
                  playsInline
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4 text-white">
                    <h4 className="font-bold text-lg">Save Families</h4>
                    <p className="text-sm">Your donation saves multiple lives</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                <p className="text-center text-sm text-gray-700 font-medium">
                  💝 Your one donation = Happiness of an entire family
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-white border-green-200 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <CardTitle className="text-center text-green-800">Safe Process</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-gray-700">
                Blood donation is completely safe with sterile, single-use equipment. No risk of infection to donors.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stem Cell Donation Awareness */}
      <section className="mb-12 bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-purple-800 mb-4">Stem Cell Donation with DKMS India</h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto">
            Join the global movement to eliminate blood cancer. DKMS India is the leading stem cell donor registry, 
            helping patients find their genetic twin for life-saving transplants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-white border-purple-200 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <CardTitle className="text-center text-purple-800">What is Stem Cell Donation?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Stem cell donation provides healthy blood-forming cells to patients with blood cancer, 
                immune system disorders, and other life-threatening diseases.
              </p>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Badge className="bg-purple-100 text-purple-800 mr-2">✓</Badge>
                  <span className="text-sm">80% of donors donate through blood stream</span>
                </div>
                <div className="flex items-center">
                  <Badge className="bg-purple-100 text-purple-800 mr-2">✓</Badge>
                  <span className="text-sm">Simple cheek swab for registration</span>
                </div>
                <div className="flex items-center">
                  <Badge className="bg-purple-100 text-purple-800 mr-2">✓</Badge>
                  <span className="text-sm">Free health check-ups</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-red-200 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <Users className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <CardTitle className="text-center text-red-800">DKMS India Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                DKMS India has registered over 150,000 potential donors and facilitated numerous 
                life-saving transplants across the country.
              </p>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Badge className="bg-red-100 text-red-800 mr-2">📊</Badge>
                  <span className="text-sm">150,000+ registered donors</span>
                </div>
                <div className="flex items-center">
                  <Badge className="bg-red-100 text-red-800 mr-2">💝</Badge>
                  <span className="text-sm">Hundreds of lives saved</span>
                </div>
                <div className="flex items-center">
                  <Badge className="bg-red-100 text-red-800 mr-2">🌍</Badge>
                  <span className="text-sm">Global donor network</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            onClick={handleDKMSRegistration}
          >
            <ExternalLink className="h-5 w-5 mr-2" />
            Register as DKMS Stem Cell Donor - FREE
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Benefits of Donation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-green-50 to-white border-green-200">
            <CardHeader>
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <CardTitle className="text-center text-green-800">Health Benefits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center">
                <Badge className="bg-green-100 text-green-800 mr-2">✓</Badge>
                <span>Free comprehensive health check-up</span>
              </div>
              <div className="flex items-center">
                <Badge className="bg-green-100 text-green-800 mr-2">✓</Badge>
                <span>Early detection of health issues</span>
              </div>
              <div className="flex items-center">
                <Badge className="bg-green-100 text-green-800 mr-2">✓</Badge>
                <span>Improved cardiovascular health</span>
              </div>
              <div className="flex items-center">
                <Badge className="bg-green-100 text-green-800 mr-2">✓</Badge>
                <span>Reduced risk of heart disease</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-200">
            <CardHeader>
              <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle className="text-center text-blue-800">Rewards & Recognition</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center">
                <Badge className="bg-blue-100 text-blue-800 mr-2">🏆</Badge>
                <span>Digital certificates for donations</span>
              </div>
              <div className="flex items-center">
                <Badge className="bg-blue-100 text-blue-800 mr-2">💰</Badge>
                <span>Digital rewards & recognition</span>
              </div>
              <div className="flex items-center">
                <Badge className="bg-blue-100 text-blue-800 mr-2">🎁</Badge>
                <span>Gift cards and vouchers</span>
              </div>
              <div className="flex items-center">
                <Badge className="bg-blue-100 text-blue-800 mr-2">🌟</Badge>
                <span>Community recognition</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Myths vs Facts */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Myths vs Facts</h2>
        <div className="space-y-6">
          <Card className="border-l-4 border-l-red-500">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-red-600 text-lg mb-2">❌ MYTH</h4>
                  <p className="text-gray-700">"Blood donation makes you weak and anemic"</p>
                </div>
                <div>
                  <h4 className="font-bold text-green-600 text-lg mb-2">✅ FACT</h4>
                  <p className="text-gray-700">Your body replaces the donated blood within 24-48 hours. Regular donation actually improves your health.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-red-600 text-lg mb-2">❌ MYTH</h4>
                  <p className="text-gray-700">"You can get infected from donating blood"</p>
                </div>
                <div>
                  <h4 className="font-bold text-green-600 text-lg mb-2">✅ FACT</h4>
                  <p className="text-gray-700">All equipment is sterile and single-use. There's absolutely no risk of infection to donors.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-red-600 text-lg mb-2">❌ MYTH</h4>
                  <p className="text-gray-700">"Stem cell donation is painful and risky"</p>
                </div>
                <div>
                  <h4 className="font-bold text-green-600 text-lg mb-2">✅ FACT</h4>
                  <p className="text-gray-700">80% of stem cell donations are done through blood stream, similar to blood donation. It's safe and well-tolerated.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Save Lives?</h2>
        <p className="text-xl mb-8 text-red-100">
          Join thousands of heroes in Kanpur making a difference every day
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            className="bg-white text-red-600 hover:bg-red-50 px-8 py-3"
          >
            <Heart className="h-5 w-5 mr-2" />
            Start Blood Donation Journey
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-3"
            onClick={handleDKMSRegistration}
          >
            <ExternalLink className="h-5 w-5 mr-2" />
            Register for Stem Cell Donation
          </Button>
        </div>
      </section>
    </div>
  );
};

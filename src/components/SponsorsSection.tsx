
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Shield, Award } from "lucide-react";

// Enhanced sponsor data with more sponsors
const mockSponsors = {
  platinum: [
    { name: "Apollo Hospitals", logo: "🏥", description: "Leading healthcare provider" },
    { name: "Tata Trust", logo: "🏢", description: "Philanthropic organization" },
    { name: "Avalanche Foundation", logo: "⛰️", description: "Blockchain technology partner" }
  ],
  gold: [
    { name: "HDFC Bank", logo: "🏦", description: "Banking partner" },
    { name: "Reliance Industries", logo: "⛽", description: "Corporate sponsor" },
    { name: "Infosys Foundation", logo: "💻", description: "Technology partner" },
    { name: "Microsoft Azure", logo: "☁️", description: "Cloud infrastructure" },
    { name: "Amazon Web Services", logo: "🚀", description: "Cloud services partner" }
  ],
  silver: [
    { name: "Zomato", logo: "🍽️", description: "Food delivery partner" },
    { name: "Uber", logo: "🚗", description: "Transportation partner" },
    { name: "BookMyShow", logo: "🎬", description: "Entertainment partner" },
    { name: "Big Bazaar", logo: "🛒", description: "Retail partner" },
    { name: "Flipkart", logo: "📦", description: "E-commerce partner" },
    { name: "Paytm", logo: "💳", description: "Payment solutions" },
    { name: "Ola", logo: "🛺", description: "Mobility partner" },
    { name: "Swiggy", logo: "🍕", description: "Food delivery service" }
  ]
};

interface SponsorsSectionProps {
  showTitle?: boolean;
  compact?: boolean;
}

export const SponsorsSection = ({ showTitle = true, compact = false }: SponsorsSectionProps) => {
  return (
    <section className={compact ? "py-8" : "py-16"}>
      {showTitle && (
        <div className="text-center mb-12">
          <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Proud Sponsors</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Thanks to our amazing sponsors who support the mission of saving lives through blood donation.
          </p>
        </div>
      )}

      <div className="space-y-12">
        {/* Platinum Sponsors */}
        <div>
          <div className="flex items-center justify-center mb-6">
            <Award className="h-6 w-6 text-purple-600 mr-2" />
            <h3 className="text-xl font-bold text-gray-900">Platinum Partners</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {mockSponsors.platinum.map((sponsor, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-purple-200">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4 animate-pulse">{sponsor.logo}</div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{sponsor.name}</h4>
                  <p className="text-gray-600">{sponsor.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Gold Sponsors */}
        <div>
          <div className="flex items-center justify-center mb-6">
            <Award className="h-6 w-6 text-yellow-600 mr-2" />
            <h3 className="text-xl font-bold text-gray-900">Gold Partners</h3>
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            {mockSponsors.gold.map((sponsor, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-yellow-200">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3">{sponsor.logo}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{sponsor.name}</h4>
                  <p className="text-sm text-gray-600">{sponsor.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Silver Sponsors */}
        <div>
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-6 w-6 text-gray-600 mr-2" />
            <h3 className="text-xl font-bold text-gray-900">Silver Partners</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {mockSponsors.silver.map((sponsor, index) => (
              <Card key={index} className="hover:shadow-md transition-all duration-300 transform hover:scale-105 border-gray-200">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">{sponsor.logo}</div>
                  <h4 className="text-sm font-bold text-gray-900 mb-1">{sponsor.name}</h4>
                  <p className="text-xs text-gray-600">{sponsor.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="text-center mt-12">
          <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200 max-w-2xl mx-auto transform hover:scale-105 transition-transform duration-300">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-red-900 mb-4">Become a Sponsor</h3>
              <p className="text-red-700 mb-6">
                Join our mission to save lives and make a difference in your community. 
                Partner with Rakt Daan today.
              </p>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors transform hover:scale-105">
                Partner With Us
              </button>
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
};

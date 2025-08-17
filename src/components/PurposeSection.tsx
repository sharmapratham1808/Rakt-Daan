
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Shield, Award, ArrowRight } from "lucide-react";

export const PurposeSection = () => {
  const stats = [
    { number: "1", label: "Life saved every 2 seconds", icon: Heart },
    { number: "3", label: "Lives saved per blood donation", icon: Users },
    { number: "118.54M", label: "Blood donations collected globally", icon: Shield },
    { number: "0.5%", label: "Population donates blood annually", icon: Award }
  ];

  const purposes = [
    {
      icon: "🩸",
      title: "Emergency Situations",
      description: "Accident victims, surgeries, and trauma patients need immediate blood transfusions"
    },
    {
      icon: "🏥",
      title: "Medical Treatments",
      description: "Cancer patients, anemia sufferers, and chronic illness treatments require regular blood supply"
    },
    {
      icon: "👶",
      title: "Childbirth & Pregnancy",
      description: "Complications during childbirth may require blood transfusions to save mother and child"
    },
    {
      icon: "🫀",
      title: "Organ Transplants",
      description: "Complex surgeries and organ transplants depend on adequate blood bank reserves"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-red-50 via-white to-red-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="relative mb-8">
            <div className="text-8xl mb-4 animate-pulse">🩸</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Blood Donation Matters
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Every drop counts. Your donation can be the difference between life and death 
              for someone in need. Join our trusted platform to make donating 
              blood more transparent, rewarding, and impactful.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-red-100">
                <CardContent className="p-6">
                  <IconComponent className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-red-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Blood Usage Purposes */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Where Your Blood Goes
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {purposes.map((purpose, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-red-100">
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4">{purpose.icon}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{purpose.title}</h4>
                  <p className="text-gray-600 text-sm">{purpose.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-red-600 to-red-700 text-white max-w-4xl mx-auto transform hover:scale-105 transition-transform duration-300">
            <CardContent className="p-12">
              <div className="flex items-center justify-center mb-6">
                <Heart className="h-16 w-16 text-white animate-pulse" />
              </div>
              <h3 className="text-3xl font-bold mb-6">Ready to Save Lives?</h3>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of donors on our trusted platform. Get rewarded with points, 
                achievement badges, and the satisfaction of knowing you're making a real difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center">
                  Become a Donor
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-red-600 transition-colors">
                  Request Blood
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, Award, Calendar, MapPin, Star, Trophy } from "lucide-react";

// Mock donor profile data
const mockDonorProfile = {
  name: "Rajesh Kumar",
  bloodGroup: "O+",
  location: "Mumbai, Maharashtra",
  joinedDate: "March 2023",
  totalDonations: 12,
  totalPoints: 1200,
  level: "Gold Donor",
  nextLevelPoints: 300,
  badges: ["First Donation", "Lifesaver", "Regular Donor", "Community Hero"],
  donationHistory: [
    { date: "2024-01-15", location: "City Hospital", points: 100, type: "Regular Donation" },
    { date: "2023-12-20", location: "Metro Blood Bank", points: 120, type: "Emergency Donation" },
    { date: "2023-11-10", location: "Regional Medical", points: 100, type: "Regular Donation" },
    { date: "2023-10-05", location: "Community Center", points: 150, type: "Plasma Donation" },
    { date: "2023-09-12", location: "City Hospital", points: 100, type: "Regular Donation" }
  ],
  eligibilityStatus: {
    canDonate: true,
    nextEligibleDate: null,
    lastDonation: "2024-01-15",
    healthStatus: "Eligible"
  },
  preferences: {
    emergencyAlerts: true,
    locationRadius: "10km",
    donationType: ["Whole Blood", "Platelets"]
  }
};

export const DonorProfile = () => {
  const progressToNextLevel = (mockDonorProfile.totalPoints % 1500) / 1500 * 100;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <Heart className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Donor Profile</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Your complete donation history, achievements, and reward points.
        </p>
      </div>

      {/* Profile Header */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl bg-red-100 text-red-700">
                {mockDonorProfile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="text-center md:text-left flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{mockDonorProfile.name}</h2>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
                <Badge className="bg-red-100 text-red-800 border-red-200 text-lg py-1 px-3">
                  {mockDonorProfile.bloodGroup}
                </Badge>
                <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                  {mockDonorProfile.level}
                </Badge>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  {mockDonorProfile.location}
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-4 w-4 mr-1" />
                  Joined {mockDonorProfile.joinedDate}
                </div>
              </div>
            </div>
            <div className="text-center">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Schedule Donation
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Stats & Progress */}
        <div className="lg:col-span-1 space-y-6">
          {/* Stats Cards */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-5 w-5 text-red-600 mr-2" />
                Donation Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-600 mb-1">
                  {mockDonorProfile.totalDonations}
                </div>
                <div className="text-red-700">Total Donations</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {mockDonorProfile.totalPoints}
                </div>
                <div className="text-blue-700">Reward Points</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {mockDonorProfile.totalDonations * 3}
                </div>
                <div className="text-green-700">Lives Impacted</div>
              </div>
            </CardContent>
          </Card>

          {/* Level Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="h-5 w-5 text-yellow-600 mr-2" />
                Level Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{mockDonorProfile.level}</span>
                  <span className="text-sm text-gray-600">
                    {mockDonorProfile.nextLevelPoints} pts to Platinum
                  </span>
                </div>
                <Progress value={progressToNextLevel} className="h-3" />
                <div className="text-sm text-gray-600">
                  {mockDonorProfile.totalPoints}/1500 points
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Eligibility Status */}
          <Card>
            <CardHeader>
              <CardTitle>Donation Eligibility</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Status:</span>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    {mockDonorProfile.eligibilityStatus.healthStatus}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  Last donation: {mockDonorProfile.eligibilityStatus.lastDonation}
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Ready to Donate
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - History & Achievements */}
        <div className="lg:col-span-2 space-y-6">
          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="h-5 w-5 text-purple-600 mr-2" />
                Achievements & Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {mockDonorProfile.badges.map((badge, index) => (
                  <div key={index} className="text-center p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-2xl mb-2">🏆</div>
                    <div className="font-medium text-sm">{badge}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Donation History */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Donation History</CardTitle>
              <CardDescription>
                Your last {mockDonorProfile.donationHistory.length} donations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockDonorProfile.donationHistory.map((donation, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium">{donation.type}</div>
                      <div className="text-sm text-gray-600">{donation.location}</div>
                      <div className="text-sm text-gray-500">{donation.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-green-600">+{donation.points} pts</div>
                      <div className="flex items-center text-yellow-500">
                        <Star className="h-4 w-4 mr-1" />
                        <span className="text-sm">Completed</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Full History
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

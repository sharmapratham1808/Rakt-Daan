
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Award, Heart, Shield, Users } from "lucide-react";

// Mock user data
const mockUserData = {
  totalDonations: 8,
  tokenBalance: 240,
  badgeCount: 3,
  livesImpacted: 24,
  nextRewardAt: 10,
  level: "Gold Donor",
  joinedDate: "2023-06-15"
};

const mockBadges = [
  {
    id: 1,
    name: "First Donation Hero",
    description: "Awarded for your first blood donation",
    image: "🩸",
    rarity: "Common",
    dateEarned: "2023-06-20"
  },
  {
    id: 2,
    name: "Life Saver Badge",
    description: "Awarded for saving 5 lives through donations",
    image: "🏆",
    rarity: "Rare",
    dateEarned: "2023-09-15"
  },
  {
    id: 3,
    name: "Community Champion",
    description: "Awarded for consistent donations over 6 months",
    image: "👑",
    rarity: "Epic",
    dateEarned: "2023-12-15"
  }
];

const mockRecentActivity = [
  { date: "2024-01-10", action: "Blood Donation", reward: "+30 RAKT tokens", location: "City Hospital" },
  { date: "2024-01-05", action: "Referral Bonus", reward: "+10 RAKT tokens", location: "Platform" },
  { date: "2023-12-28", action: "Blood Donation", reward: "+30 RAKT tokens", location: "Metro Medical" },
  { date: "2023-12-15", action: "Badge Earned", reward: "Community Champion Badge", location: "Platform" }
];

export const RewardDashboard = () => {
  const progressToNextReward = (mockUserData.totalDonations / mockUserData.nextRewardAt) * 100;

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "Rare":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Epic":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Legendary":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <Award className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Reward Dashboard</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Track your donations, rewards, and impact in the Rakt Daan community. Your achievements are securely recorded in our platform.
        </p>
      </div>

      {/* Statistics Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-red-100 hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Heart className="h-12 w-12 text-red-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-red-600 mb-1">{mockUserData.totalDonations}</div>
            <div className="text-sm text-gray-600">Total Donations</div>
          </CardContent>
        </Card>

        <Card className="border-blue-100 hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Award className="h-12 w-12 text-blue-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-blue-600 mb-1">{mockUserData.tokenBalance}</div>
            <div className="text-sm text-gray-600">RAKT Tokens</div>
          </CardContent>
        </Card>

        <Card className="border-purple-100 hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Shield className="h-12 w-12 text-purple-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-purple-600 mb-1">{mockUserData.badgeCount}</div>
            <div className="text-sm text-gray-600">Achievement Badges</div>
          </CardContent>
        </Card>

        <Card className="border-green-100 hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Users className="h-12 w-12 text-green-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-green-600 mb-1">{mockUserData.livesImpacted}</div>
            <div className="text-sm text-gray-600">Lives Impacted</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Progress to Next Reward */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-red-600" />
                <span>Progress to Next Reward</span>
              </CardTitle>
              <CardDescription>
                {mockUserData.nextRewardAt - mockUserData.totalDonations} more donations to earn your next milestone badge
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Current Level: {mockUserData.level}</span>
                  <span className="text-sm text-gray-600">
                    {mockUserData.totalDonations}/{mockUserData.nextRewardAt} donations
                  </span>
                </div>
                <Progress value={progressToNextReward} className="h-3" />
                <div className="text-sm text-gray-600">
                  Next reward: <strong>Platinum Donor Badge</strong> - Unlock exclusive benefits and higher rewards
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NFT Collection */}
          <Card>
            <CardHeader>
              <CardTitle>My Achievement Badges</CardTitle>
              <CardDescription>
                Your verified donation achievements and milestones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {mockBadges.map((badge) => (
                  <Card key={badge.id} className="border-gray-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="text-center mb-4">
                        <div className="text-6xl mb-3">{badge.image}</div>
                        <Badge className={getRarityColor(badge.rarity)}>
                          {badge.rarity}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-center mb-2">{badge.name}</h3>
                      <p className="text-sm text-gray-600 text-center mb-3">{badge.description}</p>
                      <div className="text-xs text-gray-500 text-center">
                        Earned: {new Date(badge.dateEarned).toLocaleDateString()}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your latest donations and rewards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivity.map((activity, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium">{activity.action}</div>
                      <div className="text-sm text-gray-600">{activity.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-green-600">{activity.reward}</div>
                      <div className="text-sm text-gray-500">{activity.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          {/* Token Wallet */}
          <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-900">RAKT Token Wallet</CardTitle>
              <CardDescription className="text-red-700">
                Your earned reward tokens
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">
                  {mockUserData.tokenBalance} RAKT
                </div>
                <div className="text-sm text-red-700 mb-4">
                  ≈ ${(mockUserData.tokenBalance * 0.1).toFixed(2)} USD
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Withdraw Tokens
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard Position */}
          <Card>
            <CardHeader>
              <CardTitle>Community Ranking</CardTitle>
              <CardDescription>
                Your position among Rakt Daan donors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">#47</div>
                <div className="text-sm text-gray-600 mb-4">Global Ranking</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Regional Rank:</span>
                    <span className="font-medium">#12</span>
                  </div>
                  <div className="flex justify-between">
                    <span>City Rank:</span>
                    <span className="font-medium">#3</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Impact Statistics */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-900">Your Impact</CardTitle>
              <CardDescription className="text-green-700">
                Lives you've helped save
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-green-800">Emergency Cases:</span>
                  <span className="font-bold text-green-600">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-800">Surgery Support:</span>
                  <span className="font-bold text-green-600">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-800">Cancer Treatment:</span>
                  <span className="font-bold text-green-600">4</span>
                </div>
                <div className="border-t border-green-300 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-green-900">Total Lives:</span>
                    <span className="font-bold text-green-600 text-xl">{mockUserData.livesImpacted}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

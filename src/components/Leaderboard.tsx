import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Crown, Star, Gift, Coins, ArrowLeft } from "lucide-react";

interface LeaderboardProps {
  onBack?: () => void;
}

export const Leaderboard = ({ onBack }: LeaderboardProps) => {
  const topDonors = [
    {
      rank: 1,
      name: "राहुल शर्मा (Rahul Sharma)",
      donations: 47,
      points: 4700,
      badge: "Hero Donor",
      city: "Kanpur",
      achievement: "Golden Blood Warrior"
    },
    {
      rank: 2,
      name: "प्रिया वर्मा (Priya Verma)",
      donations: 42,
      points: 4200,
      badge: "Life Saver",
      city: "Kanpur",
      achievement: "Silver Guardian"
    },
    {
      rank: 3,
      name: "अमित गुप्ता (Amit Gupta)",
      donations: 38,
      points: 3800,
      badge: "Champion",
      city: "Kanpur",
      achievement: "Bronze Protector"
    },
    {
      rank: 4,
      name: "सुनीता सिंह (Sunita Singh)",
      donations: 35,
      points: 3500,
      badge: "Regular Donor",
      city: "Kanpur",
      achievement: "Frequent Helper"
    },
    {
      rank: 5,
      name: "विकास यादव (Vikas Yadav)",
      donations: 32,
      points: 3200,
      badge: "Community Star",
      city: "Kanpur",
      achievement: "Steady Supporter"
    }
  ];

  const prizes = [
    {
      rank: "1st",
      title: "सोना पुरस्कार (Gold Prize)",
      rewards: [
        "₹50,000 नकद पुरस्कार (Cash Prize)",
        "Golden Donor Badge",
        "1 साल मुफ्त स्वास्थ्य जांच (Free Health Checkup)",
        "सम्मान पत्र (Certificate of Honor)",
        "मीडिया में विशेष स्थान (Media Feature)"
      ],
      icon: Crown,
      color: "from-yellow-400 to-yellow-600",
      bgColor: "from-yellow-50 to-yellow-100"
    },
    {
      rank: "2nd",
      title: "चांदी पुरस्कार (Silver Prize)",
      rewards: [
        "₹30,000 नकद पुरस्कार (Cash Prize)",
        "Silver Donor Badge",
        "6 महीने मुफ्त स्वास्थ्य जांच (Free Health Checkup)",
        "प्रशंसा पत्र (Appreciation Letter)",
        "स्थानीय समाचार में स्थान (Local News Feature)"
      ],
      icon: Trophy,
      color: "from-gray-300 to-gray-500",
      bgColor: "from-gray-50 to-gray-100"
    },
    {
      rank: "3rd",
      title: "कांस्य पुरस्कार (Bronze Prize)",
      rewards: [
        "₹20,000 नकद पुरस्कार (Cash Prize)",
        "Bronze Donor Badge",
        "3 महीने मुफ्त स्वास्थ्य जांच (Free Health Checkup)",
        "प्रमाण पत्र (Certificate)",
        "सामुदायिक मान्यता (Community Recognition)"
      ],
      icon: Medal,
      color: "from-amber-600 to-amber-800",
      bgColor: "from-amber-50 to-amber-100"
    }
  ];

  const monthlyPrizes = [
    "Top 10 donors: ₹5,000 shopping vouchers",
    "Top 20 donors: ₹2,000 health & wellness packages", 
    "Top 50 donors: Free movie tickets & dining vouchers",
    "All donors: Special recognition badges & loyalty points"
  ];

  const getRankIcon = (rank: number) => {
    switch(rank) {
      case 1: return <Crown className="h-8 w-8 text-yellow-500" />;
      case 2: return <Trophy className="h-8 w-8 text-gray-400" />;
      case 3: return <Medal className="h-8 w-8 text-amber-600" />;
      default: return <Star className="h-6 w-6 text-blue-500" />;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch(rank) {
      case 1: return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white";
      case 2: return "bg-gradient-to-r from-gray-300 to-gray-500 text-white";
      case 3: return "bg-gradient-to-r from-amber-600 to-amber-800 text-white";
      default: return "bg-gradient-to-r from-blue-500 to-blue-700 text-white";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-8">
      {onBack && (
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 hover:bg-red-50 text-red-600"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      )}

      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-red-600 to-red-800 p-4 rounded-full shadow-lg">
            <Trophy className="h-12 w-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-4">
          कानपुर के वीर दाता (Kanpur Heroes Leaderboard)
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          रक्तदान के वीर योद्धाओं को सम्मान दें | Honor our blood donation warriors with exciting prizes and recognition
        </p>
      </div>

      {/* Prize Categories */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          पुरस्कार श्रेणियां (Prize Categories)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {prizes.map((prize, index) => {
            const IconComponent = prize.icon;
            return (
              <Card key={index} className={`bg-gradient-to-br ${prize.bgColor} border-2 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}>
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className={`bg-gradient-to-r ${prize.color} p-4 rounded-full shadow-lg`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-800">
                    {prize.rank} स्थान - {prize.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {prize.rewards.map((reward, idx) => (
                      <div key={idx} className="flex items-center">
                        <Gift className="h-4 w-4 text-red-600 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{reward}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Top Donors Leaderboard */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          शीर्ष दाता (Top Donors of the Month)
        </h2>
        
        {/* Top 3 Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {topDonors.slice(0, 3).map((donor) => (
            <Card key={donor.rank} className={`relative overflow-hidden border-2 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
              donor.rank === 1 ? 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-white' :
              donor.rank === 2 ? 'border-gray-400 bg-gradient-to-br from-gray-50 to-white' :
              'border-amber-600 bg-gradient-to-br from-amber-50 to-white'
            }`}>
              <div className={`absolute top-0 right-0 ${getRankBadgeColor(donor.rank)} px-3 py-1 rounded-bl-lg`}>
                <span className="text-sm font-bold">#{donor.rank}</span>
              </div>
              <CardHeader className="text-center pb-2">
                <div className="flex justify-center mb-4">
                  {getRankIcon(donor.rank)}
                </div>
                <CardTitle className="text-lg font-bold text-gray-800 mb-2">
                  {donor.name}
                </CardTitle>
                <Badge className="bg-red-100 text-red-800 mb-2">
                  {donor.achievement}
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">दान (Donations):</span>
                    <span className="font-bold text-red-600">{donor.donations}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">अंक (Points):</span>
                    <span className="font-bold text-blue-600">{donor.points}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">शहर (City):</span>
                    <span className="font-medium">{donor.city}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rest of the leaderboard */}
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-center text-gray-800">
              Complete Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDonors.map((donor) => (
                <div key={donor.rank} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-red-50 transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${getRankBadgeColor(donor.rank)}`}>
                      <span className="text-sm font-bold">#{donor.rank}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{donor.name}</p>
                      <p className="text-sm text-gray-600">{donor.city}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">{donor.donations} donations</p>
                    <p className="text-sm text-blue-600">{donor.points} points</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Monthly Prizes */}
      <section className="mb-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
          मासिक पुरस्कार (Monthly Rewards)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {monthlyPrizes.map((prize, index) => (
            <div key={index} className="flex items-center p-4 bg-white rounded-lg shadow-sm">
              <Coins className="h-6 w-6 text-yellow-500 mr-3 flex-shrink-0" />
              <span className="text-gray-700">{prize}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How to Join */}
      <section className="text-center bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">लीडरबोर्ड में शामिल हों (Join the Leaderboard)</h2>
        <p className="text-xl mb-8 text-red-100">
          रक्तदान करें, अंक कमाएं, और पुरस्कार जीतें | Donate blood, earn points, and win exciting prizes!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            className="bg-white text-red-600 hover:bg-red-50 px-8 py-3"
          >
            <Award className="h-5 w-5 mr-2" />
            Start Donating
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-3"
          >
            <Star className="h-5 w-5 mr-2" />
            View My Points
          </Button>
        </div>
      </section>
    </div>
  );
};

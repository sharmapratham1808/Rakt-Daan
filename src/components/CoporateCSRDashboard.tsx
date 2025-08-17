
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, TrendingUp, Users, Target, Award, DollarSign } from "lucide-react";

const corporatePartners = [
  {
    id: 1,
    name: "TechCorp Solutions",
    logo: "🏢",
    sector: "Technology",
    campaignBudget: 500000,
    donationsSponsored: 150,
    employeeParticipation: 85,
    impactScore: 92,
    tier: "Platinum",
    joinedDate: "2023-01-15"
  },
  {
    id: 2,
    name: "HealthFirst Industries",
    logo: "🏥",
    sector: "Healthcare",
    campaignBudget: 750000,
    donationsSponsored: 220,
    employeeParticipation: 78,
    impactScore: 96,
    tier: "Diamond",
    joinedDate: "2022-11-20"
  },
  {
    id: 3,
    name: "GreenEnergy Corp",
    logo: "🌱",
    sector: "Energy",
    campaignBudget: 300000,
    donationsSponsored: 95,
    employeeParticipation: 62,
    impactScore: 78,
    tier: "Gold",
    joinedDate: "2023-03-10"
  }
];

const campaignMetrics = {
  totalRevenue: 1550000,
  activeCampaigns: 12,
  totalDonorsEngaged: 465,
  averageEngagement: 82,
  monthlyGrowth: 23
};

export const CorporateCSRDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Diamond": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Platinum": return "bg-purple-100 text-purple-800 border-purple-200";
      case "Gold": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <Building2 className="h-16 w-16 text-blue-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Corporate CSR Dashboard</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manage corporate partnerships, sponsored campaigns, and track social impact metrics.
        </p>
      </div>

      {/* Revenue Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6 text-center">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-700">
              ₹{(campaignMetrics.totalRevenue / 100000).toFixed(1)}L
            </div>
            <div className="text-green-600 text-sm">Total Revenue</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-700">{campaignMetrics.activeCampaigns}</div>
            <div className="text-blue-600 text-sm">Active Campaigns</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-700">{campaignMetrics.totalDonorsEngaged}</div>
            <div className="text-purple-600 text-sm">Donors Engaged</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6 text-center">
            <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-700">{campaignMetrics.averageEngagement}%</div>
            <div className="text-orange-600 text-sm">Avg Engagement</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-700">+{campaignMetrics.monthlyGrowth}%</div>
            <div className="text-red-600 text-sm">Monthly Growth</div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="overview">Corporate Partners</TabsTrigger>
          <TabsTrigger value="campaigns">Active Campaigns</TabsTrigger>
          <TabsTrigger value="analytics">Analytics Dashboard</TabsTrigger>
        </TabsList>

        {/* Corporate Partners Tab */}
        <TabsContent value="overview">
          <div className="space-y-6">
            {corporatePartners.map((partner) => (
              <Card key={partner.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-4">
                      <div className="text-6xl">{partner.logo}</div>
                      <div>
                        <h3 className="text-xl font-semibold">{partner.name}</h3>
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline">{partner.sector}</Badge>
                          <Badge className={getTierColor(partner.tier)}>
                            {partner.tier} Partner
                          </Badge>
                        </div>
                        <div className="text-sm text-gray-600">
                          Member since {new Date(partner.joinedDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        ₹{(partner.campaignBudget / 100000).toFixed(1)}L
                      </div>
                      <div className="text-sm text-gray-600">Campaign Budget</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-6 mt-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{partner.donationsSponsored}</div>
                      <div className="text-blue-700 text-sm">Donations Sponsored</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{partner.employeeParticipation}%</div>
                      <div className="text-green-700 text-sm">Employee Participation</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">{partner.impactScore}</div>
                      <div className="text-purple-700 text-sm">Impact Score</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <Button className="bg-orange-600 hover:bg-orange-700 w-full">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Active Campaigns Tab */}
        <TabsContent value="campaigns">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>World Blood Donor Day Campaign</CardTitle>
                <CardDescription>TechCorp Solutions • June 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Target Donations:</span>
                    <span className="font-semibold">500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Current Progress:</span>
                    <span className="font-semibold text-green-600">320 (64%)</span>
                  </div>
                  <Progress value={64} className="h-3" />
                  <div className="flex justify-between">
                    <span>Budget Allocated:</span>
                    <span className="font-semibold">₹2,50,000</span>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Manage Campaign
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Emergency Response Drive</CardTitle>
                <CardDescription>HealthFirst Industries • Ongoing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Target Donations:</span>
                    <span className="font-semibold">200</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Current Progress:</span>
                    <span className="font-semibold text-green-600">175 (88%)</span>
                  </div>
                  <Progress value={88} className="h-3" />
                  <div className="flex justify-between">
                    <span>Budget Allocated:</span>
                    <span className="font-semibold">₹1,75,000</span>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Manage Campaign
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics Dashboard Tab */}
        <TabsContent value="analytics">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Analytics</CardTitle>
                <CardDescription>Monthly corporate partnership revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <TrendingUp className="h-12 w-12 mx-auto mb-2" />
                    <div>Revenue Chart</div>
                    <div className="text-sm">Integration with Recharts</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Impact Metrics</CardTitle>
                <CardDescription>Social impact across all partnerships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Lives Saved Through CSR:</span>
                    <span className="text-2xl font-bold text-red-600">1,395+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Employee Donors Activated:</span>
                    <span className="text-2xl font-bold text-blue-600">2,240</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Community Reach:</span>
                    <span className="text-2xl font-bold text-green-600">15,600+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Carbon Offset (kg CO2):</span>
                    <span className="text-2xl font-bold text-purple-600">3,450</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

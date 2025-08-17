import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Gift, ShoppingBag, Award, Ticket, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock rewards data with gift cards
const mockRewards = {
  merchandise: [
    {
      id: 1,
      name: "Rakt Daan T-Shirt",
      description: "Premium cotton t-shirt with Rakt Daan logo",
      points: 500,
      image: "👕",
      inStock: true,
      category: "Apparel"
    },
    {
      id: 2,
      name: "Blood Donor Mug",
      description: "Ceramic mug celebrating blood donors",
      points: 300,
      image: "☕",
      inStock: true,
      category: "Accessories"
    },
    {
      id: 3,
      name: "Hero Badge Pin",
      description: "Collectible enamel pin for donors",
      points: 200,
      image: "🏅",
      inStock: true,
      category: "Collectibles"
    }
  ],
  giftCards: [
    {
      id: 1,
      name: "Amazon Gift Card ₹500",
      description: "Digital gift card for Amazon India",
      points: 1000,
      image: "🛒",
      value: "₹500",
      type: "Digital"
    },
    {
      id: 2,
      name: "Flipkart Gift Card ₹1000",
      description: "Digital gift card for Flipkart",
      points: 2000,
      image: "🛍️",
      value: "₹1000",
      type: "Digital"
    },
    {
      id: 3,
      name: "Swiggy Gift Card ₹300",
      description: "Food delivery gift card",
      points: 600,
      image: "🍕",
      value: "₹300",
      type: "Digital"
    },
    {
      id: 4,
      name: "BookMyShow Gift Card ₹400",
      description: "Movie tickets and entertainment",
      points: 800,
      image: "🎬",
      value: "₹400",
      type: "Digital"
    }
  ],
  coupons: [
    {
      id: 1,
      name: "Health Checkup 50% Off",
      description: "Complete health checkup at partner clinics",
      points: 800,
      image: "🏥",
      discount: "50%",
      partner: "MediCare Plus"
    },
    {
      id: 2,
      name: "Pharmacy Discount",
      description: "20% off on medicines and supplements",
      points: 400,
      image: "💊",
      discount: "20%",
      partner: "Apollo Pharmacy"
    },
    {
      id: 3,
      name: "Fitness Center Pass",
      description: "1 month free gym membership",
      points: 1000,
      image: "💪",
      discount: "Free",
      partner: "FitLife Gym"
    }
  ],
  experiences: [
    {
      id: 1,
      name: "VIP Hospital Tour",
      description: "Behind-the-scenes tour of blood bank operations",
      points: 1500,
      image: "🏥",
      category: "Educational"
    },
    {
      id: 2,
      name: "Donor Recognition Event",
      description: "Exclusive dinner with top donors and medical professionals",
      points: 2000,
      image: "🎉",
      category: "Social"
    }
  ]
};

const userPoints = 2500;

export const RewardsStore = () => {
  const [activeTab, setActiveTab] = useState("giftCards");
  const [redeemedItems, setRedeemedItems] = useState<number[]>([]);
  const { toast } = useToast();

  const handleRedeem = (itemId: number, points: number, itemName: string) => {
    if (points <= userPoints) {
      setRedeemedItems([...redeemedItems, itemId]);
      toast({
        title: "Successfully Redeemed!",
        description: `${itemName} redeemed for ${points} points. Check your email for details.`,
      });
    } else {
      toast({
        title: "Insufficient Points!",
        description: `You need ${points - userPoints} more points to redeem this item.`,
        variant: "destructive"
      });
    }
  };

  const canRedeem = (points: number) => points <= userPoints;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <Gift className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Rewards Store</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Redeem your hard-earned points for gift cards, exclusive merchandise, discount coupons, and unique experiences.
        </p>
      </div>

      {/* Points Balance */}
      <Card className="mb-8 bg-gradient-to-r from-red-50 to-red-100 border-red-200">
        <CardContent className="p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star className="h-6 w-6 text-yellow-500" />
            <span className="text-3xl font-bold text-red-600">{userPoints}</span>
            <span className="text-lg text-red-700">Points Available</span>
          </div>
          <p className="text-red-600">Keep donating to earn more points and unlock exclusive rewards!</p>
        </CardContent>
      </Card>

      {/* Rewards Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="giftCards" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Gift Cards
          </TabsTrigger>
          <TabsTrigger value="merchandise" className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Merchandise
          </TabsTrigger>
          <TabsTrigger value="coupons" className="flex items-center gap-2">
            <Ticket className="h-4 w-4" />
            Coupons
          </TabsTrigger>
          <TabsTrigger value="experiences" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            Experiences
          </TabsTrigger>
        </TabsList>

        {/* Gift Cards Tab */}
        <TabsContent value="giftCards">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockRewards.giftCards.map((card) => (
              <Card key={card.id} className="hover:shadow-lg transition-shadow border-2 border-green-200">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4">{card.image}</div>
                  <CardTitle className="text-lg">{card.name}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-4">
                    <Badge className="bg-green-100 text-green-800 border-green-200 mb-2">
                      {card.type} • {card.value}
                    </Badge>
                    <div className="text-2xl font-bold text-red-600 mb-2">
                      {card.points} Points
                    </div>
                  </div>
                  <Button
                    className={`w-full ${
                      canRedeem(card.points)
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                    disabled={!canRedeem(card.points) || redeemedItems.includes(card.id)}
                    onClick={() => handleRedeem(card.id, card.points, card.name)}
                  >
                    {redeemedItems.includes(card.id) ? "Redeemed ✓" : "Redeem Gift Card"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Merchandise Tab */}
        <TabsContent value="merchandise">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockRewards.merchandise.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4">{item.image}</div>
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-4">
                    <Badge variant="outline" className="mb-2">{item.category}</Badge>
                    <div className="text-2xl font-bold text-red-600 mb-2">
                      {item.points} Points
                    </div>
                    {item.inStock ? (
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        In Stock
                      </Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-800 border-red-200">
                        Out of Stock
                      </Badge>
                    )}
                  </div>
                  <Button
                    className={`w-full ${
                      canRedeem(item.points) && item.inStock
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                    disabled={!canRedeem(item.points) || !item.inStock || redeemedItems.includes(item.id)}
                    onClick={() => handleRedeem(item.id, item.points, item.name)}
                  >
                    {redeemedItems.includes(item.id) ? "Redeemed ✓" : "Redeem Now"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Coupons Tab */}
        <TabsContent value="coupons">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockRewards.coupons.map((coupon) => (
              <Card key={coupon.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4">{coupon.image}</div>
                  <CardTitle className="text-lg">{coupon.name}</CardTitle>
                  <CardDescription>{coupon.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-4">
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200 mb-2">
                      {coupon.discount} OFF
                    </Badge>
                    <div className="text-sm text-gray-600 mb-2">Partner: {coupon.partner}</div>
                    <div className="text-2xl font-bold text-red-600 mb-2">
                      {coupon.points} Points
                    </div>
                  </div>
                  <Button
                    className={`w-full ${
                      canRedeem(coupon.points)
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                    disabled={!canRedeem(coupon.points) || redeemedItems.includes(coupon.id)}
                    onClick={() => handleRedeem(coupon.id, coupon.points, coupon.name)}
                  >
                    {redeemedItems.includes(coupon.id) ? "Redeemed" : "Redeem Coupon"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Experiences Tab */}
        <TabsContent value="experiences">
          <div className="grid md:grid-cols-2 gap-6">
            {mockRewards.experiences.map((experience) => (
              <Card key={experience.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4">{experience.image}</div>
                  <CardTitle className="text-xl">{experience.name}</CardTitle>
                  <CardDescription className="text-base">{experience.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-4">
                    <Badge variant="outline" className="mb-2">{experience.category}</Badge>
                    <div className="text-2xl font-bold text-red-600 mb-4">
                      {experience.points} Points
                    </div>
                  </div>
                  <Button
                    className={`w-full ${
                      canRedeem(experience.points)
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                    disabled={!canRedeem(experience.points) || redeemedItems.includes(experience.id)}
                    onClick={() => handleRedeem(experience.id, experience.points, experience.name)}
                  >
                    {redeemedItems.includes(experience.id) ? "Redeemed" : "Book Experience"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Smartphone, ArrowLeft, Building } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface RazorpayPaymentProps {
  onBack?: () => void;
}

export const RazorpayPayment = ({ onBack }: RazorpayPaymentProps) => {
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("blood-request");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handlePayment = async () => {
    if (!amount || Number(amount) < 1) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      // In a real app, you would call your backend to create a Razorpay order
      // For demo purposes, we'll simulate the payment flow
      
      const options = {
        key: "YOUR_RAZORPAY_KEY_ID", // Replace with your actual key
        amount: Number(amount) * 100, // Amount in paise
        currency: "INR",
        name: "Rakt Daan",
        description: purpose === "blood-request" ? "Blood Request Service Fee" : "Donation to Platform",
        image: "/favicon.ico",
        handler: function (response: any) {
          toast({
            title: "Payment Successful!",
            description: `Payment ID: ${response.razorpay_payment_id}`,
          });
          
          // Reset form
          setAmount("");
          setPurpose("blood-request");
        },
        prefill: {
          name: "",
          email: "",
          contact: ""
        },
        theme: {
          color: "#dc2626"
        }
      };

      // Simulate payment success for demo
      setTimeout(() => {
        toast({
          title: "Payment Successful!",
          description: `₹${amount} payment completed successfully`,
        });
        setAmount("");
        setPurpose("blood-request");
        setIsProcessing(false);
      }, 2000);

    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        {onBack && (
          <Button
            variant="outline"
            onClick={onBack}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        )}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Secure Payment</h1>
          <p className="text-gray-600 mt-2">Pay safely using UPI, Card, or Net Banking</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Payment Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2 text-red-600" />
              Payment Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="amount">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
              />
            </div>

            <div>
              <Label htmlFor="purpose">Purpose</Label>
              <select
                id="purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="blood-request">Blood Request Service Fee</option>
                <option value="donation">Platform Donation</option>
                <option value="premium">Premium Membership</option>
              </select>
            </div>

            <Button
              onClick={handlePayment}
              disabled={isProcessing || !amount}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              {isProcessing ? (
                "Processing..."
              ) : (
                <>
                  <Smartphone className="h-4 w-4 mr-2" />
                  Pay ₹{amount || "0"} with Razorpay
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle>Supported Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center p-4 border rounded-lg">
                <Smartphone className="h-8 w-8 text-blue-600 mr-4" />
                <div>
                  <h3 className="font-semibold">UPI</h3>
                  <p className="text-sm text-gray-600">PhonePe, Paytm, GPay, BHIM</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 border rounded-lg">
                <CreditCard className="h-8 w-8 text-green-600 mr-4" />
                <div>
                  <h3 className="font-semibold">Cards</h3>
                  <p className="text-sm text-gray-600">Debit & Credit Cards</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 border rounded-lg">
                <Building className="h-8 w-8 text-purple-600 mr-4" />
                <div>
                  <h3 className="font-semibold">Net Banking</h3>
                  <p className="text-sm text-gray-600">All major banks</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Secure & Safe</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• 256-bit SSL encryption</li>
                <li>• PCI DSS compliant</li>
                <li>• 100% refund guarantee</li>
                <li>• Instant payment confirmation</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
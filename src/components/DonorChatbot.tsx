
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User, Heart } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const predefinedResponses = {
  "eligibility": "To be eligible for blood donation in Kanpur, you must be 18-65 years old, weigh at least 50kg, be in good health, and not have donated blood in the last 56 days. Our AI verification system can help assess your eligibility in detail.",
  "process": "The donation process takes about 30-60 minutes at our Kanpur centers. This includes registration, mini-physical, donation (8-10 minutes), and refreshments. The actual blood collection only takes 8-10 minutes.",
  "benefits": "Blood donation benefits: reduces risk of heart disease, burns calories (about 650 calories per donation), stimulates blood cell production, gives you a free mini health checkup, and most importantly - saves up to 3 lives per donation!",
  "recovery": "Your body replenishes plasma within 24 hours. Red blood cells are completely replaced within 4-8 weeks. Most people can resume normal activities immediately after donation.",
  "requirements": "Before donating: Bring valid ID, eat iron-rich foods, stay hydrated, get adequate sleep, avoid alcohol 24 hours before. Fast food or fatty meals should be avoided 4 hours before donation.",
  "side effects": "Minor side effects may include slight dizziness, bruising at needle site, or temporary fatigue. These are normal and resolve quickly with proper rest and hydration.",
  "frequency": "You can donate whole blood every 56 days (8 weeks). Platelet donors can donate every 7 days, up to 24 times per year. Power red donation is every 112 days.",
  "preparation": "24 hours before: Drink plenty of water, avoid alcohol. Day of donation: Eat iron-rich breakfast, bring ID, wear comfortable clothes with sleeves that roll up easily.",
  "kanpur locations": "Major donation centers in Kanpur: GSVM Medical College Blood Bank, Red Cross Blood Bank Mall Road, Regency Hospital Blood Center, LLR Hospital Blood Bank, and Voluntary Blood Bank Civil Lines.",
  "blood types": "All blood types are needed! O- is universal donor, AB+ is universal plasma donor. Type O blood is most in demand. Your blood type will be tested during first donation.",
  "myths": "Common myths debunked: Blood donation doesn't make you weak if you're healthy, doesn't cause weight gain, doesn't affect your immunity, and you can't get diseases from donating blood.",
  "emergency": "For emergency blood requirements in Kanpur, contact our 24/7 helpline or visit emergency counters at GSVM Medical College, Regency Hospital, or LLR Hospital. We maintain emergency blood inventory.",
  "rewards": "Earn digital badges for donations, get health checkups, certificates, refreshments, and priority access to blood if needed. Our secure rewards system tracks your contribution permanently."
};

export const DonorChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your blood donation assistant for Kanpur! 🩸❤️ I can help answer questions about eligibility, donation process, locations in Kanpur, benefits, and more. Ask me anything about blood donation!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('eligible') || message.includes('eligibility') || message.includes('qualify') || message.includes('can i donate')) {
      return predefinedResponses.eligibility;
    }
    if (message.includes('process') || message.includes('procedure') || message.includes('how long') || message.includes('steps')) {
      return predefinedResponses.process;
    }
    if (message.includes('benefit') || message.includes('advantage') || message.includes('why donate') || message.includes('good')) {
      return predefinedResponses.benefits;
    }
    if (message.includes('recover') || message.includes('recovery') || message.includes('replenish') || message.includes('after donation')) {
      return predefinedResponses.recovery;
    }
    if (message.includes('requirement') || message.includes('prepare') || message.includes('preparation') || message.includes('before donation')) {
      return predefinedResponses.requirements;
    }
    if (message.includes('side effect') || message.includes('risk') || message.includes('danger') || message.includes('pain') || message.includes('hurt')) {
      return predefinedResponses['side effects'];
    }
    if (message.includes('frequency') || message.includes('often') || message.includes('again') || message.includes('how many times')) {
      return predefinedResponses.frequency;
    }
    if (message.includes('kanpur') || message.includes('location') || message.includes('center') || message.includes('where') || message.includes('address')) {
      return predefinedResponses['kanpur locations'];
    }
    if (message.includes('blood type') || message.includes('blood group') || message.includes('o positive') || message.includes('ab') || message.includes('universal')) {
      return predefinedResponses['blood types'];
    }
    if (message.includes('myth') || message.includes('false') || message.includes('truth') || message.includes('fact')) {
      return predefinedResponses.myths;
    }
    if (message.includes('emergency') || message.includes('urgent') || message.includes('immediate') || message.includes('help')) {
      return predefinedResponses.emergency;
    }
    if (message.includes('reward') || message.includes('digital') || message.includes('benefit') || message.includes('certificate') || message.includes('badge')) {
      return predefinedResponses.rewards;
    }
    if (message.includes('thank') || message.includes('thanks')) {
      return "You're welcome! Thank you for your interest in blood donation. Every donation saves lives. Is there anything else you'd like to know about blood donation in Kanpur?";
    }
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! Great to see your interest in blood donation! How can I help you today? I can answer questions about eligibility, process, locations in Kanpur, or any other blood donation related queries.";
    }
    
    return "I understand you're asking about blood donation. Here are some topics I can help with: eligibility requirements, donation process, benefits, recovery time, preparation tips, side effects, donation frequency, Kanpur locations, blood types, myths vs facts, emergency requirements, and rewards. Could you be more specific about what you'd like to know?";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: getBotResponse(inputValue),
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "Am I eligible to donate?",
    "What are the benefits?",
    "How long does it take?",
    "Where can I donate in Kanpur?",
    "When can I donate again?",
    "What should I eat before donation?",
    "Are there any side effects?",
    "What blood types are needed?"
  ];

  return (
    <>
      {/* Enhanced Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full bg-red-600 hover:bg-red-700 shadow-2xl z-50 group transform hover:scale-110 transition-all duration-300"
        >
          <div className="relative">
            <MessageCircle className="h-6 w-6 group-hover:animate-pulse" />
            <Heart className="h-3 w-3 absolute -top-1 -right-1 text-white animate-pulse" />
          </div>
        </Button>
      )}

      {/* Enhanced Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl z-50 flex flex-col border-red-200">
          <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg flex flex-row items-center justify-between p-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Bot className="h-6 w-6 animate-pulse" />
                <Heart className="h-3 w-3 absolute -top-1 -right-1 text-red-200" />
              </div>
              <div>
                <CardTitle className="text-lg">Blood Donation Assistant</CardTitle>
                <p className="text-red-100 text-xs">Kanpur Blood Donation Help</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-red-700 h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[85%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.sender === 'user' ? 'bg-red-600' : 'bg-gradient-to-r from-red-100 to-red-200'}`}>
                      {message.sender === 'user' ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div className={`rounded-xl p-3 shadow-sm ${
                      message.sender === 'user' 
                        ? 'bg-red-600 text-white' 
                        : 'bg-gray-50 text-gray-800 border border-red-100'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'user' ? 'text-red-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Enhanced Quick Questions */}
            <div className="p-4 border-t border-red-100 bg-red-50/50">
              <p className="text-xs text-gray-600 mb-3 font-medium">Quick questions about blood donation:</p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="text-xs h-8 border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300 transition-all duration-200"
                    onClick={() => setInputValue(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>

            {/* Enhanced Input */}
            <div className="p-4 border-t border-red-100 bg-white flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about blood donation..."
                className="flex-1 border-red-200 focus:border-red-400"
              />
              <Button 
                onClick={handleSendMessage} 
                size="sm" 
                className="bg-red-600 hover:bg-red-700 transition-colors duration-200"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

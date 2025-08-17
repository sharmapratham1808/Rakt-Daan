import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Brain, Heart, Activity, AlertCircle, CheckCircle } from "lucide-react";

const healthQuestions = [
  {
    id: 1,
    question: "Have you donated blood in the last 8 weeks?",
    type: "boolean",
    weight: 0.3
  },
  {
    id: 2,
    question: "Are you currently taking any medications?",
    type: "boolean",
    weight: 0.2
  },
  {
    id: 3,
    question: "Have you had any recent illness or fever?",
    type: "boolean",
    weight: 0.25
  },
  {
    id: 4,
    question: "Do you have any chronic health conditions?",
    type: "boolean",
    weight: 0.25
  },
  {
    id: 5,
    question: "Have you traveled internationally in the last 6 months?",
    type: "boolean",
    weight: 0.15
  }
];

export const AIHealthAssessment = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [riskScore, setRiskScore] = useState(0);
  const [recommendation, setRecommendation] = useState("");

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateRiskScore = () => {
    let totalRisk = 0;
    healthQuestions.forEach(question => {
      const answer = answers[question.id];
      if (answer === "yes") {
        totalRisk += question.weight;
      }
    });
    return Math.min(totalRisk * 100, 100);
  };

  const generateRecommendation = (score: number) => {
    if (score < 20) {
      return "Low Risk - You appear eligible to donate blood. Please proceed to donation center.";
    } else if (score < 50) {
      return "Moderate Risk - Consult with medical staff before donation.";
    } else {
      return "High Risk - Please wait and consult healthcare provider before donating.";
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < healthQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const score = calculateRiskScore();
      setRiskScore(score);
      setRecommendation(generateRecommendation(score));
      setIsComplete(true);
    }
  };

  const restartAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setRiskScore(0);
    setRecommendation("");
  };

  if (isComplete) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <Brain className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <CardTitle className="text-2xl">AI Health Assessment Complete</CardTitle>
          <CardDescription>Your donation eligibility analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="mb-4">
              <div className="text-3xl font-bold mb-2">Risk Score: {riskScore.toFixed(0)}%</div>
              <Progress value={riskScore} className="h-4" />
            </div>
            <Badge className={`text-lg py-2 px-4 ${
              riskScore < 20 ? "bg-green-100 text-green-800 border-green-200" :
              riskScore < 50 ? "bg-yellow-100 text-yellow-800 border-yellow-200" :
              "bg-red-100 text-red-800 border-red-200"
            }`}>
              {riskScore < 20 ? <CheckCircle className="h-4 w-4 mr-2" /> : <AlertCircle className="h-4 w-4 mr-2" />}
              {recommendation}
            </Badge>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">AI Recommendations:</h3>
            <ul className="text-blue-800 space-y-1 text-sm">
              <li>• Stay hydrated before and after donation</li>
              <li>• Eat iron-rich foods in the coming days</li>
              <li>• Get adequate rest before your donation</li>
              <li>• Schedule your next eligibility date: {new Date(Date.now() + 56 * 24 * 60 * 60 * 1000).toLocaleDateString()}</li>
            </ul>
          </div>

          <div className="flex space-x-4">
            <Button onClick={restartAssessment} variant="outline" className="flex-1">
              Retake Assessment
            </Button>
            <Button className="bg-red-600 hover:bg-red-700 flex-1">
              Proceed to Donation
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = healthQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / healthQuestions.length) * 100;

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <Brain className="h-8 w-8 text-blue-600" />
          <Badge variant="outline">{currentQuestion + 1} of {healthQuestions.length}</Badge>
        </div>
        <CardTitle>AI-Powered Health Assessment</CardTitle>
        <CardDescription>
          Answer a few questions to determine your donation eligibility
        </CardDescription>
        <Progress value={progress} className="mt-4" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-lg font-medium">{question.question}</div>
        
        <RadioGroup
          value={answers[question.id] || ""}
          onValueChange={(value) => handleAnswer(question.id, value)}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="yes" id="yes" />
            <Label htmlFor="yes">Yes</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="no" id="no" />
            <Label htmlFor="no">No</Label>
          </div>
        </RadioGroup>

        <Button 
          onClick={nextQuestion}
          disabled={!answers[question.id]}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          {currentQuestion === healthQuestions.length - 1 ? "Complete Assessment" : "Next Question"}
        </Button>
      </CardContent>
    </Card>
  );
};

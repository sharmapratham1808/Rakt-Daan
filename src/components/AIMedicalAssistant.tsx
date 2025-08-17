import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Heart, AlertTriangle, Phone, Stethoscope, Activity, Thermometer, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Symptom {
  id: string;
  name: string;
  severity: "mild" | "moderate" | "severe";
}

interface Diagnosis {
  condition: string;
  probability: number;
  severity: "low" | "medium" | "high";
  firstAid: string[];
  recommendations: string[];
  emergencyContact: boolean;
}

export const AIMedicalAssistant = () => {
  const [symptoms, setSymptoms] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>([]);
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const commonSymptoms = [
    "Fever", "Headache", "Cough", "Chest Pain", "Shortness of Breath",
    "Nausea", "Vomiting", "Dizziness", "Fatigue", "Body Ache"
  ];

  const firstAidTips = {
    fever: [
      "Keep the patient hydrated with water and fluids",
      "Use cold compress on forehead",
      "Give paracetamol if temperature is above 102°F",
      "Remove excess clothing to help cool down"
    ],
    chest_pain: [
      "Have the patient sit upright and rest",
      "Loosen tight clothing around chest",
      "If patient has heart medication, help them take it",
      "Call emergency services immediately"
    ],
    bleeding: [
      "Apply direct pressure to the wound with clean cloth",
      "Elevate the injured area above heart level if possible",
      "Don't remove embedded objects",
      "Seek immediate medical attention"
    ]
  };

  const analyzeSymptoms = async () => {
    if (!symptoms.trim()) {
      toast({
        title: "Symptoms Required",
        description: "Please describe your symptoms to get analysis.",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const mockDiagnosis: Diagnosis = {
        condition: symptoms.toLowerCase().includes("fever") ? "Viral Fever" : 
                  symptoms.toLowerCase().includes("chest") ? "Chest Congestion" :
                  "General Illness",
        probability: 75,
        severity: symptoms.toLowerCase().includes("severe") || symptoms.toLowerCase().includes("chest") ? "high" : "medium",
        firstAid: symptoms.toLowerCase().includes("fever") ? firstAidTips.fever :
                 symptoms.toLowerCase().includes("chest") ? firstAidTips.chest_pain :
                 firstAidTips.fever,
        recommendations: [
          "Consult with a healthcare professional",
          "Monitor symptoms closely",
          "Stay hydrated and get adequate rest",
          "Avoid strenuous activities"
        ],
        emergencyContact: symptoms.toLowerCase().includes("chest") || symptoms.toLowerCase().includes("severe")
      };

      setDiagnosis(mockDiagnosis);
      setIsAnalyzing(false);
    }, 3000);
  };

  const addSymptom = (symptom: string) => {
    if (symptoms) {
      setSymptoms(symptoms + ", " + symptom);
    } else {
      setSymptoms(symptom);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
          <Brain className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">AI Medical Assistant</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Get instant health analysis, first aid tips, and medical guidance based on your symptoms
        </p>
        <Badge className="bg-red-100 text-red-800 mt-4">For Informational Purposes Only</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Symptom Input */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Stethoscope className="h-5 w-5 mr-2 text-blue-600" />
                Describe Your Symptoms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Textarea
                  placeholder="Describe your symptoms in detail... (e.g., I have fever since 2 days, body ache, and headache)"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  rows={4}
                  className="w-full"
                />
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Common Symptoms (Click to add)</h4>
                <div className="flex flex-wrap gap-2">
                  {commonSymptoms.map((symptom) => (
                    <Button
                      key={symptom}
                      variant="outline"
                      size="sm"
                      onClick={() => addSymptom(symptom)}
                      className="border-blue-300 text-blue-700 hover:bg-blue-50"
                    >
                      {symptom}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={analyzeSymptoms}
                disabled={isAnalyzing}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isAnalyzing ? (
                  <>
                    <Activity className="h-4 w-4 mr-2 animate-pulse" />
                    Analyzing Symptoms...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Analyze Symptoms
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p><strong>Ambulance:</strong> 108</p>
                <p><strong>Police:</strong> 100</p>
                <p><strong>Fire:</strong> 101</p>
                <p><strong>GSVM Medical College:</strong> 0512-255-5555</p>
                <p><strong>Regency Hospital:</strong> 0512-660-6666</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analysis Results */}
        <div className="space-y-6">
          {diagnosis && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-red-600" />
                      Analysis Results
                    </span>
                    <Badge className={
                      diagnosis.severity === "high" ? "bg-red-100 text-red-800" :
                      diagnosis.severity === "medium" ? "bg-yellow-100 text-yellow-800" :
                      "bg-green-100 text-green-800"
                    }>
                      {diagnosis.severity.toUpperCase()} PRIORITY
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">Possible Condition</h4>
                    <p className="text-lg text-blue-600">{diagnosis.condition}</p>
                    <p className="text-sm text-gray-600">Confidence: {diagnosis.probability}%</p>
                  </div>

                  {diagnosis.emergencyContact && (
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                        <h4 className="font-semibold text-red-800">Urgent Medical Attention Required</h4>
                      </div>
                      <p className="text-sm text-red-700">
                        Please contact emergency services or visit the nearest hospital immediately.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-green-600" />
                    First Aid Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {diagnosis.firstAid.map((tip, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Thermometer className="h-5 w-5 mr-2 text-blue-600" />
                    Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {diagnosis.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          )}

          {!diagnosis && (
            <Card className="border-dashed border-gray-300">
              <CardContent className="p-8 text-center">
                <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">AI Analysis Ready</h3>
                <p className="text-gray-500">
                  Enter your symptoms above and click "Analyze Symptoms" to get instant medical guidance.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <Card className="mt-8 bg-yellow-50 border-yellow-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-yellow-900">Medical Disclaimer</h4>
              <p className="text-sm text-yellow-800 mt-1">
                This AI assistant provides general health information only and should not replace professional medical advice. 
                Always consult qualified healthcare professionals for accurate diagnosis and treatment.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

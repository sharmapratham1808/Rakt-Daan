import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Shield, CheckCircle2, FileText, Heart } from "lucide-react";
import { ComprehensiveHealthForm } from "./ComprehensiveHealthForm";

export const AIVerificationSystem = () => {
  const [showComprehensiveForm, setShowComprehensiveForm] = useState(false);

  if (showComprehensiveForm) {
    return <ComprehensiveHealthForm />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Blood Donation Eligibility Verification
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Complete our comprehensive health screening and AI-powered eligibility assessment 
          to ensure safe and responsible blood donation.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Process Overview */}
        <Card className="border-red-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-6 w-6 text-red-600" />
              <span>Verification Process</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-semibold text-sm">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Health Declaration</h3>
                  <p className="text-sm text-gray-600">Complete detailed health screening questionnaire covering medical history, lifestyle factors, and current health status.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-semibold text-sm">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Legal Consent</h3>
                  <p className="text-sm text-gray-600">Provide informed consent and agree to terms and conditions for blood donation and platform usage.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-semibold text-sm">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">AI Facial Analysis</h3>
                  <p className="text-sm text-gray-600">Advanced AI assessment of facial health indicators to verify fitness for donation.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-semibold text-sm">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Final Eligibility</h3>
                  <p className="text-sm text-gray-600">Receive your eligibility status and next steps for blood donation process.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Safety & Compliance */}
        <Card className="border-green-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-green-600" />
              <span>Safety & Privacy</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">Medically compliant health screening</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">HIPAA compliant data processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">No image or personal data storage</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">Local AI processing on your device</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">Multi-language support (Hindi/English)</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">Comprehensive legal documentation</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">Important Notice</h4>
              <p className="text-sm text-green-800">
                This screening provides preliminary assessment only. Final eligibility must be 
                confirmed by qualified medical professionals at the donation center.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Start Process Button */}
      <div className="text-center">
        <Button
          size="lg"
          onClick={() => setShowComprehensiveForm(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 text-lg"
        >
          <Heart className="h-5 w-5 mr-2" />
          Start Eligibility Assessment
          <ArrowRight className="h-5 w-5 ml-2" />
        </Button>
        <p className="text-sm text-gray-600 mt-3">
          Takes approximately 5-10 minutes to complete
        </p>
      </div>

      {/* Legal Disclaimer */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-yellow-900 mb-2">Medical Disclaimer</h3>
          <p className="text-sm text-yellow-800">
            This platform facilitates blood donation connections and provides preliminary health screening. 
            It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult 
            qualified healthcare providers for medical decisions. Rakt Daan assumes no liability for 
            health-related outcomes from platform usage.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

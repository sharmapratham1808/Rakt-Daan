
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, CheckCircle, XCircle, ArrowRight, ArrowLeft, Languages } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface HealthDeclaration {
  properMeal: boolean;
  noInfection: boolean;
  noChronicDisease: boolean;
  noSubstances: boolean;
  noBleedingDisorder: boolean;
  notPregnant: boolean;
  noMedication: boolean;
  noTransfusion: boolean;
  noSurgery: boolean;
  noVaccination: boolean;
  noEpilepsy: boolean;
  feelingWell: boolean;
}

interface RiskFactors {
  noTravel: boolean;
  noRiskBehavior: boolean;
  noDonationRecent: boolean;
  ageWeightOk: boolean;
}

interface ConsentDeclarations {
  voluntaryConsent: boolean;
  aiAnalysisConsent: boolean;
  informationAccurate: boolean;
  riskAcknowledgment: boolean;
  platformDisclaimer: boolean;
}

interface TermsAgreement {
  termsAccepted: boolean;
}

export const ComprehensiveHealthForm = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [aiResult, setAiResult] = useState<'passed' | 'failed' | null>(null);
  const [finalResult, setFinalResult] = useState<'eligible' | 'ineligible' | null>(null);

  const [healthDeclaration, setHealthDeclaration] = useState<HealthDeclaration>({
    properMeal: false,
    noInfection: false,
    noChronicDisease: false,
    noSubstances: false,
    noBleedingDisorder: false,
    notPregnant: false,
    noMedication: false,
    noTransfusion: false,
    noSurgery: false,
    noVaccination: false,
    noEpilepsy: false,
    feelingWell: false,
  });

  const [riskFactors, setRiskFactors] = useState<RiskFactors>({
    noTravel: false,
    noRiskBehavior: false,
    noDonationRecent: false,
    ageWeightOk: false,
  });

  const [consentDeclarations, setConsentDeclarations] = useState<ConsentDeclarations>({
    voluntaryConsent: false,
    aiAnalysisConsent: false,
    informationAccurate: false,
    riskAcknowledgment: false,
    platformDisclaimer: false,
  });

  const [termsAgreement, setTermsAgreement] = useState<TermsAgreement>({
    termsAccepted: false,
  });

  const content = {
    en: {
      title: "Blood Donation Eligibility & Health Screening",
      subtitle: "Complete this comprehensive health assessment before donation",
      steps: ["Health Screening", "Consent", "AI Analysis", "Result"],
      healthSection: {
        title: "Section A: Basic Health Screening",
        subtitle: "All items must be checked to proceed",
        items: [
          "I have eaten a proper meal in the last 4 hours",
          "I am not currently suffering from fever, dengue, malaria, typhoid, or any infectious illness",
          "I do not have any chronic disease like cancer, heart disease, kidney disease, hepatitis B/C, or HIV/AIDS",
          "I have not consumed alcohol, narcotics, or recreational drugs in the past 24 hours",
          "I do not have any bleeding or clotting disorders",
          "I am not pregnant, breastfeeding, or menstruating (if applicable)",
          "I am not on any long-term medication or undergoing major medical treatment",
          "I have not received any blood transfusion in the past 6 months",
          "I do not have any recent major surgery (within last 6 months)",
          "I have not been vaccinated in the last 14 days (COVID, hepatitis, etc.)",
          "I have no history of epilepsy, fainting, or seizure disorder",
          "I do not feel weak, dizzy, or unwell today"
        ]
      },
      riskSection: {
        title: "Section B: Lifestyle & Risk Factors",
        items: [
          "I have not traveled internationally or to any malaria or epidemic-prone region in the past 28 days",
          "I am not involved in high-risk behaviors (unprotected sex with multiple partners, IV drug use, etc.)",
          "I have not donated blood in the past 3 months (for males) or 4 months (for females)",
          "I am between the age of 18-60 and weigh at least 50 kg"
        ]
      },
      consentSection: {
        title: "Section C: Consent & Legal Declarations",
        items: [
          "I voluntarily consent to donate blood to help those in need",
          "I authorize the platform to conduct a preliminary AI-based facial health check for eligibility screening",
          "I declare that the information provided above is true and accurate to the best of my knowledge",
          "I acknowledge that incorrect or false information may lead to disqualification or health risks to others",
          "I understand and accept that Rakt Daan is a facilitation platform and not a medical service provider"
        ]
      },
      termsSection: {
        title: "Section D: Terms & Conditions Agreement",
        item: "I have read, understood, and agree to the platform's Terms & Conditions, Privacy Policy, and Disclaimer. I accept full responsibility for the accuracy of the information provided and consent to proceed with the donation process."
      }
    },
    hi: {
      title: "रक्तदान पात्रता और स्वास्थ्य जांच",
      subtitle: "दान से पहले इस व्यापक स्वास्थ्य मूल्यांकन को पूरा करें",
      steps: ["स्वास्थ्य स्क्रीनिंग", "सहमति", "AI विश्लेषण", "परिणाम"],
      healthSection: {
        title: "खंड ए: बुनियादी स्वास्थ्य स्क्रीनिंग",
        subtitle: "आगे बढ़ने के लिए सभी आइटम चेक होने चाहिए",
        items: [
          "मैंने पिछले 4 घंटों में उचित भोजन किया है",
          "मुझे वर्तमान में बुखार, डेंगू, मलेरिया, टाइफाइड या कोई संक्रामक बीमारी नहीं है",
          "मुझे कैंसर, हृदय रोग, किडनी रोग, हेपेटाइटिस बी/सी या एचआईवी/एड्स जैसी कोई पुरानी बीमारी नहीं है",
          "मैंने पिछले 24 घंटों में शराब, नशीले पदार्थ या मनोरंजक दवाओं का सेवन नहीं किया है",
          "मुझे कोई खून बहने या जमने की समस्या नहीं है",
          "मैं गर्भवती नहीं हूं, स्तनपान नहीं करा रही या मासिक धर्म में नहीं हूं (यदि लागू हो)",
          "मैं कोई लंबी अवधि की दवा नहीं ले रहा या कोई बड़ा इलाज नहीं करा रहा",
          "मैंने पिछले 6 महीनों में कोई रक्त संक्रमण नहीं कराया है",
          "मेरी हाल ही में कोई बड़ी सर्जरी नहीं हुई है (पिछले 6 महीनों के भीतर)",
          "मैंने पिछले 14 दिनों में कोई टीकाकरण नहीं कराया है (कोविड, हेपेटाइटिस आदि)",
          "मुझे मिर्गी, बेहोशी या दौरे की कोई बीमारी नहीं है",
          "मैं आज कमजोर, चक्कर या अस्वस्थ महसूस नहीं कर रहा"
        ]
      },
      riskSection: {
        title: "खंड बी: जीवनशैली और जोखिम कारक",
        items: [
          "मैंने पिछले 28 दिनों में अंतरराष्ट्रीय यात्रा या मलेरिया या महामारी प्रभावित क्षेत्र की यात्रा नहीं की है",
          "मैं उच्च जोखिम व्यवहार में शामिल नहीं हूं (कई साथियों के साथ असुरक्षित यौन संबंध, IV ड्रग का उपयोग आदि)",
          "मैंने पिछले 3 महीनों (पुरुषों के लिए) या 4 महीनों (महिलाओं के लिए) में रक्तदान नहीं किया है",
          "मैं 18-60 वर्ष की आयु के बीच हूं और मेरा वजन कम से कम 50 किलो है"
        ]
      },
      consentSection: {
        title: "खंड सी: सहमति और कानूनी घोषणाएं",
        items: [
          "मैं स्वेच्छा से जरूरतमंदों की मदद के लिए रक्तदान करने की सहमति देता हूं",
          "मैं प्लेटफॉर्म को पात्रता स्क्रीनिंग के लिए प्रारंभिक AI-आधारित चेहरे की स्वास्थ्य जांच करने का अधिकार देता हूं",
          "मैं घोषणा करता हूं कि ऊपर दी गई जानकारी मेरी जानकारी के अनुसार सत्य और सटीक है",
          "मैं स्वीकार करता हूं कि गलत या झूठी जानकारी से अयोग्यता या दूसरों के लिए स्वास्थ्य जोखिम हो सकता है",
          "मैं समझता हूं और स्वीकार करता हूं कि रक्त दान एक सुविधा प्लेटफॉर्म है न कि चिकित्सा सेवा प्रदाता"
        ]
      },
      termsSection: {
        title: "खंड डी: नियम और शर्तें समझौता",
        item: "मैंने प्लेटफॉर्म के नियम और शर्तें, गोपनीयता नीति और अस्वीकरण को पढ़ा, समझा और स्वीकार किया है। मैं प्रदान की गई जानकारी की सटीकता की पूर्ण जिम्मेदारी स्वीकार करता हूं और दान प्रक्रिया के साथ आगे बढ़ने की सहमति देता हूं।"
      }
    }
  };

  const currentContent = content[language];
  const progress = (currentStep / 4) * 100;

  const checkHealthEligibility = () => {
    return Object.values(healthDeclaration).every(Boolean);
  };

  const checkRiskEligibility = () => {
    return Object.values(riskFactors).every(Boolean);
  };

  const checkConsentEligibility = () => {
    return Object.values(consentDeclarations).every(Boolean);
  };

  const checkTermsEligibility = () => {
    return Object.values(termsAgreement).every(Boolean);
  };

  const simulateAIAnalysis = () => {
    setTimeout(() => {
      const passed = Math.random() > 0.3; // 70% pass rate
      setAiResult(passed ? 'passed' : 'failed');
      
      // Check overall eligibility
      const overallEligible = checkHealthEligibility() && 
                             checkRiskEligibility() && 
                             checkConsentEligibility() && 
                             checkTermsEligibility() && 
                             passed;
      
      setFinalResult(overallEligible ? 'eligible' : 'ineligible');
      setCurrentStep(4);
    }, 3000);
  };

  const handleNext = () => {
    if (currentStep === 1 && (!checkHealthEligibility() || !checkRiskEligibility())) {
      toast({
        title: language === 'en' ? "Incomplete Health Declaration" : "अधूरी स्वास्थ्य घोषणा",
        description: language === 'en' ? "Please complete all health screening items to proceed." : "आगे बढ़ने के लिए कृपया सभी स्वास्थ्य स्क्रीनिंग आइटम पूरे करें।",
        variant: "destructive"
      });
      return;
    }
    
    if (currentStep === 2 && (!checkConsentEligibility() || !checkTermsEligibility())) {
      toast({
        title: language === 'en' ? "Consent Required" : "सहमति आवश्यक",
        description: language === 'en' ? "Please provide all required consents to proceed." : "आगे बढ़ने के लिए कृपया सभी आवश्यक सहमति प्रदान करें।",
        variant: "destructive"
      });
      return;
    }

    if (currentStep === 3) {
      simulateAIAnalysis();
      return;
    }

    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const renderHealthSection = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            {currentContent.healthSection.title}
            <Badge variant="outline">{language === 'en' ? 'Required' : 'आवश्यक'}</Badge>
          </CardTitle>
          <p className="text-sm text-gray-600">{currentContent.healthSection.subtitle}</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentContent.healthSection.items.map((item, index) => {
            const keys = Object.keys(healthDeclaration) as Array<keyof HealthDeclaration>;
            const key = keys[index];
            return (
              <div key={index} className="flex items-start space-x-3">
                <Checkbox
                  checked={healthDeclaration[key]}
                  onCheckedChange={(checked) => 
                    setHealthDeclaration(prev => ({ ...prev, [key]: checked as boolean }))
                  }
                  className="mt-1"
                />
                <label className="text-sm leading-relaxed cursor-pointer">
                  {item}
                </label>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{currentContent.riskSection.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentContent.riskSection.items.map((item, index) => {
            const keys = Object.keys(riskFactors) as Array<keyof RiskFactors>;
            const key = keys[index];
            return (
              <div key={index} className="flex items-start space-x-3">
                <Checkbox
                  checked={riskFactors[key]}
                  onCheckedChange={(checked) => 
                    setRiskFactors(prev => ({ ...prev, [key]: checked as boolean }))
                  }
                  className="mt-1"
                />
                <label className="text-sm leading-relaxed cursor-pointer">
                  {item}
                </label>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );

  const renderConsentSection = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{currentContent.consentSection.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentContent.consentSection.items.map((item, index) => {
            const keys = Object.keys(consentDeclarations) as Array<keyof ConsentDeclarations>;
            const key = keys[index];
            return (
              <div key={index} className="flex items-start space-x-3">
                <Checkbox
                  checked={consentDeclarations[key]}
                  onCheckedChange={(checked) => 
                    setConsentDeclarations(prev => ({ ...prev, [key]: checked as boolean }))
                  }
                  className="mt-1"
                />
                <label className="text-sm leading-relaxed cursor-pointer">
                  {item}
                </label>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-900">{currentContent.termsSection.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={termsAgreement.termsAccepted}
              onCheckedChange={(checked) => 
                setTermsAgreement(prev => ({ ...prev, termsAccepted: checked as boolean }))
              }
              className="mt-1"
            />
            <label className="text-sm leading-relaxed cursor-pointer">
              {currentContent.termsSection.item}
            </label>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAIAnalysis = () => (
    <Card>
      <CardHeader>
        <CardTitle>{language === 'en' ? 'AI Facial Health Analysis' : 'AI चेहरे की स्वास्थ्य जांच'}</CardTitle>
      </CardHeader>
      <CardContent className="text-center py-12">
        {aiResult === null ? (
          <div>
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto mb-4"></div>
            <p className="text-lg">{language === 'en' ? 'Analyzing your facial health indicators...' : 'आपके चेहरे के स्वास्थ्य संकेतकों का विश्लेषण कर रहे हैं...'}</p>
            <p className="text-sm text-gray-600 mt-2">{language === 'en' ? 'Please remain still and look at the camera' : 'कृपया स्थिर रहें और कैमरे की ओर देखें'}</p>
          </div>
        ) : (
          <div className={`p-6 rounded-lg ${aiResult === 'passed' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
            {aiResult === 'passed' ? (
              <CheckCircle className="h-12 w-12 mx-auto mb-4" />
            ) : (
              <XCircle className="h-12 w-12 mx-auto mb-4" />
            )}
            <p className="text-lg font-semibold">
              {aiResult === 'passed' 
                ? (language === 'en' ? 'AI Analysis: Passed' : 'AI विश्लेषण: उत्तीर्ण')
                : (language === 'en' ? 'AI Analysis: Needs Attention' : 'AI विश्लेषण: ध्यान की आवश्यकता')
              }
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const renderResult = () => (
    <Card className={`${finalResult === 'eligible' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
      <CardContent className="text-center py-12">
        {finalResult === 'eligible' ? (
          <div>
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-900 mb-4">
              {language === 'en' ? 'Congratulations! You are eligible to donate blood.' : 'बधाई हो! आप रक्तदान के लिए योग्य हैं।'}
            </h3>
            <p className="text-green-700 mb-6">
              {language === 'en' 
                ? 'You have successfully completed all health screenings and are cleared for blood donation.' 
                : 'आपने सभी स्वास्थ्य जांच सफलतापूर्वक पूरी की है और रक्तदान के लिए मंजूरी दे दी गई है।'
              }
            </p>
            <div className="flex space-x-4 justify-center">
              <Button className="bg-red-600 hover:bg-red-700">
                {language === 'en' ? 'Proceed to Blood Requests' : 'रक्त अनुरोधों पर आगे बढ़ें'}
              </Button>
              <Button variant="outline">
                {language === 'en' ? 'View Rewards Store' : 'रिवार्ड्स स्टोर देखें'}
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <XCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-red-900 mb-4">
              {language === 'en' ? 'Not Eligible at This Time' : 'इस समय योग्य नहीं'}
            </h3>
            <p className="text-red-700 mb-6">
              {language === 'en' 
                ? 'Based on your health screening, you are currently not eligible for blood donation. Please consult with a healthcare provider and try again later.' 
                : 'आपकी स्वास्थ्य जांच के आधार पर, आप वर्तमान में रक्तदान के लिए योग्य नहीं हैं। कृपया किसी स्वास्थ्य सेवा प्रदाता से सलाह लें और बाद में फिर से कोशिश करें।'
              }
            </p>
            <Button variant="outline" onClick={() => {
              setCurrentStep(1);
              setAiResult(null);
              setFinalResult(null);
            }}>
              {language === 'en' ? 'Start Over' : 'फिर से शुरू करें'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="flex justify-center items-center space-x-4 mb-4">
          <h1 className="text-4xl font-bold text-gray-900">{currentContent.title}</h1>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center space-x-2"
          >
            <Languages className="h-4 w-4" />
            <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
          </Button>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
          {currentContent.subtitle}
        </p>
        
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {currentContent.steps.map((step, index) => (
              <div key={index} className={`text-sm ${currentStep > index ? 'text-red-600 font-semibold' : 'text-gray-400'}`}>
                {step}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Form Content */}
      {currentStep === 1 && renderHealthSection()}
      {currentStep === 2 && renderConsentSection()}
      {currentStep === 3 && renderAIAnalysis()}
      {currentStep === 4 && renderResult()}

      {/* Navigation */}
      {currentStep < 4 && (
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{language === 'en' ? 'Previous' : 'पिछला'}</span>
          </Button>
          <Button
            onClick={handleNext}
            className="bg-red-600 hover:bg-red-700 flex items-center space-x-2"
          >
            <span>{language === 'en' ? 'Next' : 'अगला'}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Privacy Notice */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div className="text-sm text-blue-800">
              <strong>{language === 'en' ? 'Privacy Compliance:' : 'गोपनीयता अनुपालन:'}</strong>
              <p className="mt-1">
                {language === 'en' 
                  ? 'No images or personal data are stored. AI analysis is performed locally on your device. All information is processed securely and confidentially.'
                  : 'कोई चित्र या व्यक्तिगत डेटा संग्रहीत नहीं किया जाता। AI विश्लेषण आपके डिवाइस पर स्थानीय रूप से किया जाता है। सभी जानकारी सुरक्षित और गोपनीय रूप से संसाधित की जाती है।'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

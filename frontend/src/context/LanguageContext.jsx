import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    // Navbar
    home: "Home",
    features: "Features",
    howItWorks: "How It Works",
    login: "Login",
    register: "Register",

    // Hero
    heroBadge: "AI-POWERED RURAL BUSINESS ADVISOR",
    heroTitleStart: "Turn Your",
    heroTitleIdea: "Idea",
    heroTitleMiddle: "Into a",
    heroTitleBusiness: "Business.",
    heroDescription:
      "RuralBiz AI helps rural entrepreneurs discover business opportunities, understand finances and find suitable government support.",
    start: "Start Your Journey",
    account: "I Already Have an Account",
    yourBusiness: "Your Business",
    startsHere: "Starts here",

    // Introduction
    howRuralbizHelps: "HOW RURALBIZ AI HELPS",
    ideaToOpportunity: "From idea to opportunity",
    introDescription:
      "One simple platform to help you understand your business potential.",

    // Feature cards
    discover: "Discover",
    discoverDescription:
      "Tell us about your location, skills, resources and business interests.",
    startAssessment: "Start assessment",

    getAdvice: "Get Advice",
    adviceDescription:
      "Receive personalized business recommendations based on your situation.",
    exploreRecommendations: "Explore recommendations",

    takeAction: "Take Action",
    actionDescription:
      "Explore financial planning and relevant government support.",
    buildPlan: "Build your plan",

    // Bottom CTA
    nextStep: "YOUR NEXT STEP",
    haveIdea: "Have an idea?",
    buildPlanHeading: "Let's build the plan.",
    getStarted: "Get Started",

    // Chatbot
    askAI: "Ask AI",
    close: "Close",
    chatTitle: "RuralBiz AI Assistant",
    greeting: "Hello! How can I help with your business?",
    placeholder: "Ask about your business...",
    send: "Send",
    thinking: "Thinking...",
  },

  hi: {
    // Navbar
    home: "होम",
    features: "विशेषताएँ",
    howItWorks: "यह कैसे काम करता है",
    login: "लॉगिन",
    register: "रजिस्टर",

    // Hero
    heroBadge: "एआई आधारित ग्रामीण व्यवसाय सलाहकार",
    heroTitleStart: "अपने",
    heroTitleIdea: "विचार",
    heroTitleMiddle: "को बनाएं",
    heroTitleBusiness: "व्यवसाय।",
    heroDescription:
      "RuralBiz AI ग्रामीण उद्यमियों को व्यवसाय के अवसर खोजने, वित्त को समझने और उपयुक्त सरकारी सहायता प्राप्त करने में मदद करता है।",
    start: "अपनी यात्रा शुरू करें",
    account: "मेरा पहले से खाता है",
    yourBusiness: "आपका व्यवसाय",
    startsHere: "यहाँ से शुरू होता है",

    // Introduction
    howRuralbizHelps: "RURALBIZ AI कैसे मदद करता है",
    ideaToOpportunity: "विचार से अवसर तक",
    introDescription:
      "आपके व्यवसाय की संभावनाओं को समझने के लिए एक सरल मंच।",

    // Feature cards
    discover: "अवसर खोजें",
    discoverDescription:
      "हमें अपने स्थान, कौशल, संसाधनों और व्यवसाय की रुचियों के बारे में बताएं।",
    startAssessment: "मूल्यांकन शुरू करें",

    getAdvice: "सलाह प्राप्त करें",
    adviceDescription:
      "अपनी परिस्थितियों के अनुसार व्यक्तिगत व्यवसाय सुझाव प्राप्त करें।",
    exploreRecommendations: "सुझाव देखें",

    takeAction: "कार्रवाई करें",
    actionDescription:
      "वित्तीय योजना और संबंधित सरकारी सहायता के बारे में जानें।",
    buildPlan: "अपनी योजना बनाएं",

    // Bottom CTA
    nextStep: "आपका अगला कदम",
    haveIdea: "क्या आपके पास कोई विचार है?",
    buildPlanHeading: "आइए योजना बनाएं।",
    getStarted: "शुरू करें",

    // Chatbot
    askAI: "AI से पूछें",
    close: "बंद करें",
    chatTitle: "RuralBiz AI सहायक",
    greeting:
      "नमस्ते! मैं आपके व्यवसाय में कैसे मदद कर सकता हूँ?",
    placeholder: "अपने व्यवसाय के बारे में पूछें...",
    send: "भेजें",
    thinking: "सोच रहा हूँ...",
  },

  gu: {
    // Navbar
    home: "હોમ",
    features: "વિશેષતાઓ",
    howItWorks: "આ કેવી રીતે કામ કરે છે",
    login: "લૉગિન",
    register: "નોંધણી",

    // Hero
    heroBadge: "AI આધારિત ગ્રામીણ વ્યવસાય સલાહકાર",
    heroTitleStart: "તમારા",
    heroTitleIdea: "વિચારને",
    heroTitleMiddle: "બનાવો",
    heroTitleBusiness: "વ્યવસાય.",
    heroDescription:
      "RuralBiz AI ગ્રામીણ ઉદ્યોગસાહસિકોને વ્યવસાયની તકો શોધવા, નાણાકીય બાબતો સમજવા અને યોગ્ય સરકારી સહાય મેળવવામાં મદદ કરે છે.",
    start: "તમારી યાત્રા શરૂ કરો",
    account: "મારું પહેલેથી ખાતું છે",
    yourBusiness: "તમારો વ્યવસાય",
    startsHere: "અહીંથી શરૂ થાય છે",

    // Introduction
    howRuralbizHelps: "RuralBiz AI કેવી રીતે મદદ કરે છે",
    ideaToOpportunity: "વિચારથી તક સુધી",
    introDescription:
      "તમારા વ્યવસાયની સંભાવનાઓ સમજવા માટેનું એક સરળ પ્લેટફોર્મ.",

    // Feature cards
    discover: "તકો શોધો",
    discoverDescription:
      "તમારા સ્થાન, કૌશલ્ય, સંસાધનો અને વ્યવસાયની રુચિઓ વિશે અમને જણાવો.",
    startAssessment: "મૂલ્યાંકન શરૂ કરો",

    getAdvice: "સલાહ મેળવો",
    adviceDescription:
      "તમારી પરિસ્થિતિ અનુસાર વ્યક્તિગત વ્યવસાય સૂચનો મેળવો.",
    exploreRecommendations: "સૂચનો જુઓ",

    takeAction: "પગલાં લો",
    actionDescription:
      "નાણાકીય આયોજન અને સંબંધિત સરકારી સહાય વિશે જાણો.",
    buildPlan: "તમારી યોજના બનાવો",

    // Bottom CTA
    nextStep: "તમારું આગલું પગલું",
    haveIdea: "શું તમારી પાસે કોઈ વિચાર છે?",
    buildPlanHeading: "ચાલો યોજના બનાવીએ.",
    getStarted: "શરૂ કરો",

    // Chatbot
    askAI: "AI ને પૂછો",
    close: "બંધ કરો",
    chatTitle: "RuralBiz AI સહાયક",
    greeting:
      "નમસ્તે! તમારા વ્યવસાયમાં હું કેવી રીતે મદદ કરી શકું?",
    placeholder: "તમારા વ્યવસાય વિશે પૂછો...",
    send: "મોકલો",
    thinking: "વિચારી રહ્યો છું...",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("ruralbizLanguage");
    return ["en", "hi", "gu"].includes(saved) ? saved : "en";
  });

  useEffect(() => {
    localStorage.setItem("ruralbizLanguage", language);
    document.documentElement.lang = language;
  }, [language]);

  function t(key) {
    return translations[language]?.[key]
      ?? translations.en[key]
      ?? key;
  }

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}
import { Link } from "react-router-dom";
import {
  Bot,
  Wallet,
  Landmark,
  User,
  ArrowRight,
  TrendingUp,
  ClipboardCheck,
  Sprout,
  CircleCheck,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    entrepreneur: "Entrepreneur",
    label: "RURALBIZ AI | BUSINESS DASHBOARD",
    welcome: "Welcome back",
    intro:
      "Your journey towards building a successful rural business starts here.",
    overview: "Business Overview",
    businessName: "Business Name",
    notAdded: "Not added yet",
    assessmentCompleted: "Assessment completed",
    completeAssessment: "Complete your assessment",
    progress: "Assessment Progress",
    financialPlan: "Financial Plan",
    generated: "Generated",
    notGenerated: "Not Generated",
    financialAvailable: "Financial data available",
    generatePlan: "Generate your financial plan",
    businessStatus: "Business Status",
    assessmentDone: "Assessment Done",
    gettingStarted: "Getting Started",
    detailsSaved: "Business details saved",
    assessmentPending: "Assessment pending",
    tools: "Explore Your Business Tools",
    toolsDescription:
      "Everything you need to plan and grow your business.",
    advisor: "Business Advisor",
    advisorDescription:
      "Discover business ideas based on your skills, location and available resources.",
    recommendation: "Get Recommendation",
    planning: "Financial Planning",
    planningDescription:
      "Calculate investment, understand funding and estimate business income.",
    viewPlan: "View Financial Plan",
    schemes: "Government Schemes",
    schemesDescription:
      "Explore government support, subsidies and financial assistance.",
    exploreSchemes: "Explore Schemes",
    journey: "YOUR BUSINESS JOURNEY",
    journeyHeading: "Ready to turn your idea into reality?",
    journeyDescription:
      "Complete your business assessment to receive personalized recommendations and financial guidance.",
    startAssessment: "Start Business Assessment",
    exploreInterests: "Explore your business interests",
    completeBusiness: "Complete business assessment",
    profile: "View My Profile",
  },

  hi: {
    entrepreneur: "उद्यमी",
    label: "रूरलबिज़ एआई | व्यवसाय डैशबोर्ड",
    welcome: "वापसी पर स्वागत है",
    intro:
      "एक सफल ग्रामीण व्यवसाय बनाने की आपकी यात्रा यहाँ से शुरू होती है।",
    overview: "व्यवसाय का अवलोकन",
    businessName: "व्यवसाय का नाम",
    notAdded: "अभी तक नहीं जोड़ा गया",
    assessmentCompleted: "मूल्यांकन पूरा हुआ",
    completeAssessment: "अपना मूल्यांकन पूरा करें",
    progress: "मूल्यांकन की प्रगति",
    financialPlan: "वित्तीय योजना",
    generated: "तैयार है",
    notGenerated: "अभी तैयार नहीं है",
    financialAvailable: "वित्तीय जानकारी उपलब्ध है",
    generatePlan: "अपनी वित्तीय योजना तैयार करें",
    businessStatus: "व्यवसाय की स्थिति",
    assessmentDone: "मूल्यांकन पूरा",
    gettingStarted: "शुरुआत हो रही है",
    detailsSaved: "व्यवसाय का विवरण सेव हो गया",
    assessmentPending: "मूल्यांकन बाकी है",
    tools: "अपने व्यवसाय के टूल देखें",
    toolsDescription:
      "अपने व्यवसाय की योजना बनाने और उसे आगे बढ़ाने के लिए सभी ज़रूरी टूल।",
    advisor: "व्यवसाय सलाहकार",
    advisorDescription:
      "अपने कौशल, स्थान और उपलब्ध संसाधनों के आधार पर व्यवसाय के विचार खोजें।",
    recommendation: "सुझाव प्राप्त करें",
    planning: "वित्तीय योजना",
    planningDescription:
      "निवेश की गणना करें, वित्तपोषण समझें और व्यवसाय की आय का अनुमान लगाएँ।",
    viewPlan: "वित्तीय योजना देखें",
    schemes: "सरकारी योजनाएँ",
    schemesDescription:
      "सरकारी सहायता, सब्सिडी और वित्तीय मदद के विकल्प देखें।",
    exploreSchemes: "योजनाएँ देखें",
    journey: "आपकी व्यवसाय यात्रा",
    journeyHeading: "क्या आप अपने विचार को हकीकत बनाने के लिए तैयार हैं?",
    journeyDescription:
      "व्यक्तिगत सुझाव और वित्तीय मार्गदर्शन पाने के लिए अपने व्यवसाय का मूल्यांकन पूरा करें।",
    startAssessment: "व्यवसाय मूल्यांकन शुरू करें",
    exploreInterests: "अपनी व्यावसायिक रुचियों को समझें",
    completeBusiness: "व्यवसाय का मूल्यांकन पूरा करें",
    profile: "मेरी प्रोफ़ाइल देखें",
  },

  gu: {
    entrepreneur: "ઉદ્યોગસાહસિક",
    label: "રૂરલબિઝ એઆઈ | વ્યવસાય ડેશબોર્ડ",
    welcome: "ફરી સ્વાગત છે",
    intro:
      "સફળ ગ્રામીણ વ્યવસાય બનાવવાની તમારી સફર અહીંથી શરૂ થાય છે.",
    overview: "વ્યવસાયની ઝાંખી",
    businessName: "વ્યવસાયનું નામ",
    notAdded: "હજુ ઉમેર્યું નથી",
    assessmentCompleted: "મૂલ્યાંકન પૂર્ણ થયું",
    completeAssessment: "તમારું મૂલ્યાંકન પૂર્ણ કરો",
    progress: "મૂલ્યાંકનની પ્રગતિ",
    financialPlan: "નાણાકીય યોજના",
    generated: "તૈયાર છે",
    notGenerated: "હજુ તૈયાર નથી",
    financialAvailable: "નાણાકીય માહિતી ઉપલબ્ધ છે",
    generatePlan: "તમારી નાણાકીય યોજના તૈયાર કરો",
    businessStatus: "વ્યવસાયની સ્થિતિ",
    assessmentDone: "મૂલ્યાંકન પૂર્ણ",
    gettingStarted: "શરૂઆત થઈ રહી છે",
    detailsSaved: "વ્યવસાયની વિગતો સેવ થઈ ગઈ",
    assessmentPending: "મૂલ્યાંકન બાકી છે",
    tools: "તમારા વ્યવસાયનાં સાધનો જુઓ",
    toolsDescription:
      "તમારા વ્યવસાયનું આયોજન કરવા અને તેને આગળ વધારવા માટે જરૂરી સાધનો.",
    advisor: "વ્યવસાય સલાહકાર",
    advisorDescription:
      "તમારી કુશળતા, સ્થળ અને ઉપલબ્ધ સંસાધનોના આધારે વ્યવસાયના વિચારો શોધો.",
    recommendation: "સૂચનો મેળવો",
    planning: "નાણાકીય આયોજન",
    planningDescription:
      "રોકાણની ગણતરી કરો, ભંડોળ સમજો અને વ્યવસાયની આવકનો અંદાજ મેળવો.",
    viewPlan: "નાણાકીય યોજના જુઓ",
    schemes: "સરકારી યોજનાઓ",
    schemesDescription:
      "સરકારી સહાય, સબસિડી અને નાણાકીય મદદના વિકલ્પો જુઓ.",
    exploreSchemes: "યોજનાઓ જુઓ",
    journey: "તમારી વ્યવસાય યાત્રા",
    journeyHeading: "તમારા વિચારને વાસ્તવિક બનાવવા તૈયાર છો?",
    journeyDescription:
      "વ્યક્તિગત સૂચનો અને નાણાકીય માર્ગદર્શન મેળવવા માટે વ્યવસાયનું મૂલ્યાંકન પૂર્ણ કરો.",
    startAssessment: "વ્યવસાય મૂલ્યાંકન શરૂ કરો",
    exploreInterests: "તમારી વ્યવસાયિક રુચિઓ જાણો",
    completeBusiness: "વ્યવસાયનું મૂલ્યાંકન પૂર્ણ કરો",
    profile: "મારી પ્રોફાઇલ જુઓ",
  },
};

function Dashboard() {
  const { language } = useLanguage();
  const lang = String(language).toLowerCase().split("-")[0];
  const copy = translations[lang] || translations.en;

  const userName =
    localStorage.getItem("userName") || copy.entrepreneur;

  const userEmail = localStorage.getItem("userEmail") || "";

  const savedAssessment = JSON.parse(
    localStorage.getItem("businessAssessment") || "null"
  );

  const businessName =
    savedAssessment?.businessName || copy.notAdded;

  const assessmentProgress = savedAssessment ? 100 : 0;

  const financialPlan = JSON.parse(
    localStorage.getItem("financialPlan") || "null"
  );

  const dashboardCards = [
    {
      icon: Bot,
      title: copy.advisor,
      description: copy.advisorDescription,
      link: "/business-form",
      action: copy.recommendation,
      color: "green",
    },
    {
      icon: Wallet,
      title: copy.planning,
      description: copy.planningDescription,
      link: "/financial-plan",
      action: copy.viewPlan,
      color: "blue",
    },
    {
      icon: Landmark,
      title: copy.schemes,
      description: copy.schemesDescription,
      link: "/government-schemes",
      action: copy.exploreSchemes,
      color: "orange",
    },
  ];

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-label">
            {copy.label}
          </span>

          <h1>
            {copy.welcome}, {userName}! 👋
          </h1>

          <p>{copy.intro}</p>

          {userEmail && <p>{userEmail}</p>}
        </div>

        <div className="welcome-icon">
          <Sprout size={55} />
        </div>
      </section>

      {/* Business Overview */}
      <section className="overview-section">
        <h2>{copy.overview}</h2>

        <div className="overview-grid">
          <div className="overview-card">
            <div className="overview-icon green">
              <Sprout size={23} />
            </div>

            <p>{copy.businessName}</p>
            <h3>{businessName}</h3>

            <span>
              {savedAssessment
                ? copy.assessmentCompleted
                : copy.completeAssessment}
            </span>
          </div>

          <div className="overview-card">
            <div className="overview-icon blue">
              <ClipboardCheck size={23} />
            </div>

            <p>{copy.progress}</p>
            <h3>{assessmentProgress}%</h3>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${assessmentProgress}%` }}
              />
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon orange">
              <Wallet size={23} />
            </div>

            <p>{copy.financialPlan}</p>

            <h3>
              {financialPlan
                ? copy.generated
                : copy.notGenerated}
            </h3>

            <span>
              {financialPlan
                ? copy.financialAvailable
                : copy.generatePlan}
            </span>
          </div>

          <div className="overview-card">
            <div className="overview-icon purple">
              <TrendingUp size={23} />
            </div>

            <p>{copy.businessStatus}</p>

            <h3>
              {savedAssessment
                ? copy.assessmentDone
                : copy.gettingStarted}
            </h3>

            <span>
              {savedAssessment
                ? copy.detailsSaved
                : copy.assessmentPending}
            </span>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="dashboard-features">
        <div className="section-heading">
          <div>
            <h2>{copy.tools}</h2>
            <p>{copy.toolsDescription}</p>
          </div>
        </div>

        <div className="dashboard-grid">
          {dashboardCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                to={card.link}
                className="dashboard-card"
                key={card.link}
              >
                <div className={`dashboard-icon ${card.color}`}>
                  <Icon size={28} />
                </div>

                <h2>{card.title}</h2>
                <p>{card.description}</p>

                <span>
                  {card.action}
                  <ArrowRight size={17} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Business Journey */}
      <section className="business-journey">
        <div>
          <span className="journey-label">
            {copy.journey}
          </span>

          <h2>{copy.journeyHeading}</h2>
          <p>{copy.journeyDescription}</p>

          <Link
            to="/business-form"
            className="primary-button"
          >
            {copy.startAssessment}
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="journey-checklist">
          <div>
            <CircleCheck size={21} />
            <span>{copy.exploreInterests}</span>
          </div>

          <div>
            <ClipboardCheck size={21} />
            <span>{copy.completeBusiness}</span>
          </div>

          <div>
            <Wallet size={21} />
            <span>{copy.generatePlan}</span>
          </div>

          <div>
            <Landmark size={21} />
            <span>{copy.exploreSchemes}</span>
          </div>
        </div>
      </section>

      {/* Profile */}
      <div className="profile-link-container">
        <Link
          to="/profile"
          className="profile-dashboard-link"
        >
          <User size={18} />
          {copy.profile}
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
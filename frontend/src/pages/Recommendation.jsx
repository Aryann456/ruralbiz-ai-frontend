import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  TrendingUp,
  Target,
  Lightbulb,
  ShieldCheck,
  Wallet,
  ClipboardList,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    defaultName: "Your Business",
    defaultType: "General Business",
    defaultLocation: "Your Local Area",
    notProvided: "Not provided",
    badge: "AI BUSINESS ANALYSIS",
    heading: "Your Business Recommendations",
    intro: "Your business assessment has been converted into a structured advisory report.",
    assessment: "Your Business Assessment",
    businessName: "Business Name",
    location: "Location",
    interest: "Business Interest",
    investment: "Available Investment",
    funding: "Funding Required",
    score: "Feasibility Score",
    report: "Business Advisory Report",
    reportDescription: "Insights generated from the information in your business assessment.",
    prototype: "Prototype Analysis",
    overview: "Business Overview",
    market: "Market Analysis",
    strengths: "Strengths",
    weaknesses: "Weaknesses",
    risks: "Weaknesses & Risks",
    opportunities: "Opportunities",
    threats: "Threats",
    finance: "Financial Analysis",
    action: "Recommended Action Plan",
    hide: "Hide Full Report",
    view: "View Full Business Report",
    swot: "Detailed Business SWOT Analysis",
    explore: "Business Opportunities to Explore",
    exploreDescription: "These are illustrative examples, not verified AI-generated market matches.",
    high: "High Match",
    medium: "Medium Match",
    dairy: "Dairy Business",
    dairyDescription: "Explore milk production, collection or dairy product distribution where livestock, supply and local demand support the business.",
    food: "Food Processing",
    foodDescription: "Consider value-added products using locally available agricultural produce and suitable processing facilities.",
    crafts: "Handicrafts & Textile",
    craftsDescription: "Explore textile and handicraft products based on available skills, materials and customer preferences.",
    investmentLabel: "Investment",
    marketLabel: "Market",
    localRegional: "Local / Regional",
    localOnline: "Local / Online",
    viewPlan: "View Financial Plan →",
    nextSteps: "Your Next Steps",
    steps: [
      "Validate demand with potential customers.",
      "Identify local suppliers and compare prices.",
      "Prepare a detailed business cost estimate.",
      "Explore suitable government financing schemes.",
      "Create a working-capital and repayment plan.",
    ],
    back: "← Back to Dashboard",
    disclaimer: "Note: This version uses frontend-generated prototype insights. It does not connect to a live AI model or verified local market database. Financial and scheme information should be independently verified.",
    overviewText: (name, type, loc, inv, fund, score) =>
      `${name} is a proposed ${type} business based in ${loc}. The entrepreneur has indicated an investment capacity of ₹${inv} and an additional funding requirement of ₹${fund}. The assessment score is ${score}/100.`,
    marketText: (loc) =>
      `The proposed business can initially explore customers in ${loc}. Potential customer groups should be identified according to the products or services offered. Before investing, validate local demand, competitor pricing and customer preferences through local surveys.`,
    strengthsText: (skills) =>
      `The business has an identified business direction and a stated capital plan. The entrepreneur has reported the following skills: ${skills}.`,
    weaknessesText: (experience) =>
      `Further validation of customer demand, operating expenses, supplier availability and business experience may be necessary. Reported experience: ${experience}.`,
    opportunitiesText:
      "Potential opportunities include serving nearby customers, developing relationships with local suppliers, using digital payment methods and expanding through online or regional distribution where suitable.",
    threatsText:
      "Possible risks include competition, changing input prices, inconsistent demand, transportation costs and working-capital shortages. These risks should be evaluated before committing funds.",
    financeText: (total, inv, fund) =>
      `Your proposed total capital is ₹${total}. Your own investment is ₹${inv}, while the additional funding requirement is ₹${fund}. Prepare a detailed cost estimate and verify financing eligibility before applying.`,
    actionText:
      "Validate demand with potential customers, compare local suppliers, prepare a detailed cost estimate, check applicable government schemes, and create a monthly cash-flow plan before starting operations.",
  },

  hi: {
    defaultName: "आपका व्यवसाय",
    defaultType: "सामान्य व्यवसाय",
    defaultLocation: "आपका स्थानीय क्षेत्र",
    notProvided: "जानकारी उपलब्ध नहीं",
    badge: "एआई व्यवसाय विश्लेषण",
    heading: "आपके व्यवसाय के सुझाव",
    intro: "आपके व्यवसाय मूल्यांकन के आधार पर एक व्यवस्थित सलाह रिपोर्ट तैयार की गई है।",
    assessment: "आपका व्यवसाय मूल्यांकन",
    businessName: "व्यवसाय का नाम",
    location: "स्थान",
    interest: "व्यवसाय में रुचि",
    investment: "उपलब्ध निवेश",
    funding: "आवश्यक वित्तीय सहायता",
    score: "व्यवहार्यता स्कोर",
    report: "व्यवसाय सलाह रिपोर्ट",
    reportDescription: "आपके व्यवसाय मूल्यांकन की जानकारी के आधार पर तैयार किए गए सुझाव।",
    prototype: "प्रोटोटाइप विश्लेषण",
    overview: "व्यवसाय का अवलोकन",
    market: "बाज़ार विश्लेषण",
    strengths: "ताकत",
    weaknesses: "कमज़ोरियाँ",
    risks: "कमज़ोरियाँ और जोखिम",
    opportunities: "अवसर",
    threats: "खतरे",
    finance: "वित्तीय विश्लेषण",
    action: "अनुशंसित कार्य योजना",
    hide: "पूरी रिपोर्ट छिपाएँ",
    view: "पूरी व्यवसाय रिपोर्ट देखें",
    swot: "विस्तृत व्यवसाय SWOT विश्लेषण",
    explore: "खोजने योग्य व्यवसाय अवसर",
    exploreDescription: "ये केवल उदाहरण हैं, सत्यापित एआई-आधारित बाज़ार सुझाव नहीं हैं।",
    high: "उच्च अनुकूलता",
    medium: "मध्यम अनुकूलता",
    dairy: "डेयरी व्यवसाय",
    dairyDescription: "जहाँ पशुधन, आपूर्ति और स्थानीय माँग अनुकूल हों, वहाँ दूध उत्पादन, संग्रह या डेयरी उत्पादों के वितरण पर विचार करें।",
    food: "खाद्य प्रसंस्करण",
    foodDescription: "स्थानीय कृषि उपज और उपयुक्त प्रसंस्करण सुविधाओं से मूल्यवर्धित उत्पाद बनाने पर विचार करें।",
    crafts: "हस्तशिल्प और वस्त्र",
    craftsDescription: "उपलब्ध कौशल, सामग्री और ग्राहकों की पसंद के आधार पर वस्त्र और हस्तशिल्प उत्पादों की संभावनाएँ खोजें।",
    investmentLabel: "निवेश",
    marketLabel: "बाज़ार",
    localRegional: "स्थानीय / क्षेत्रीय",
    localOnline: "स्थानीय / ऑनलाइन",
    viewPlan: "वित्तीय योजना देखें →",
    nextSteps: "आपके अगले कदम",
    steps: [
      "संभावित ग्राहकों से माँग की पुष्टि करें।",
      "स्थानीय आपूर्तिकर्ताओं की पहचान करें और कीमतों की तुलना करें।",
      "व्यवसाय की लागत का विस्तृत अनुमान तैयार करें।",
      "उपयुक्त सरकारी वित्तपोषण योजनाएँ देखें।",
      "कार्यशील पूँजी और पुनर्भुगतान की योजना बनाएँ।",
    ],
    back: "← डैशबोर्ड पर वापस जाएँ",
    disclaimer: "नोट: यह संस्करण फ्रंटएंड पर तैयार किए गए प्रोटोटाइप सुझावों का उपयोग करता है। यह लाइव एआई मॉडल या सत्यापित स्थानीय बाज़ार डेटाबेस से जुड़ा नहीं है। वित्तीय और योजना संबंधी जानकारी की स्वतंत्र रूप से पुष्टि करें।",
    overviewText: (name, type, loc, inv, fund, score) =>
      `${name}, ${loc} में प्रस्तावित ${type} व्यवसाय है। उद्यमी ने ₹${inv} की निवेश क्षमता और ₹${fund} की अतिरिक्त वित्तीय सहायता की आवश्यकता बताई है। मूल्यांकन स्कोर ${score}/100 है।`,
    marketText: (loc) =>
      `प्रस्तावित व्यवसाय शुरुआत में ${loc} के ग्राहकों की संभावनाएँ तलाश सकता है। उत्पादों या सेवाओं के अनुसार संभावित ग्राहक समूहों की पहचान करें। निवेश से पहले स्थानीय सर्वेक्षण के माध्यम से माँग, प्रतिस्पर्धियों की कीमतों और ग्राहकों की पसंद की जाँच करें।`,
    strengthsText: (skills) =>
      `व्यवसाय की दिशा और पूँजी की योजना तय की गई है। उद्यमी ने ये कौशल बताए हैं: ${skills}।`,
    weaknessesText: (experience) =>
      `ग्राहकों की माँग, संचालन खर्च, आपूर्तिकर्ताओं की उपलब्धता और व्यावसायिक अनुभव की और जाँच आवश्यक हो सकती है। बताया गया अनुभव: ${experience}।`,
    opportunitiesText:
      "आसपास के ग्राहकों को सेवाएँ देना, स्थानीय आपूर्तिकर्ताओं से संबंध बनाना, डिजिटल भुगतान अपनाना और जहाँ उपयुक्त हो ऑनलाइन या क्षेत्रीय वितरण के माध्यम से विस्तार करना संभावित अवसर हैं।",
    threatsText:
      "संभावित जोखिमों में प्रतिस्पर्धा, कच्चे माल की बदलती कीमतें, अस्थिर माँग, परिवहन खर्च और कार्यशील पूँजी की कमी शामिल हैं। धन निवेश करने से पहले इन जोखिमों का मूल्यांकन करें।",
    financeText: (total, inv, fund) =>
      `आपकी प्रस्तावित कुल पूँजी ₹${total} है। आपका स्वयं का निवेश ₹${inv} है और अतिरिक्त वित्तीय सहायता की आवश्यकता ₹${fund} है। आवेदन करने से पहले विस्तृत लागत अनुमान तैयार करें और वित्तपोषण की पात्रता जाँचें।`,
    actionText:
      "संभावित ग्राहकों से माँग की पुष्टि करें, स्थानीय आपूर्तिकर्ताओं की तुलना करें, विस्तृत लागत अनुमान बनाएँ, लागू सरकारी योजनाएँ जाँचें और संचालन शुरू करने से पहले मासिक नकदी प्रवाह की योजना बनाएँ।",
  },

  gu: {
    defaultName: "તમારો વ્યવસાય",
    defaultType: "સામાન્ય વ્યવસાય",
    defaultLocation: "તમારો સ્થાનિક વિસ્તાર",
    notProvided: "માહિતી ઉપલબ્ધ નથી",
    badge: "એઆઈ વ્યવસાય વિશ્લેષણ",
    heading: "તમારા વ્યવસાય માટેનાં સૂચનો",
    intro: "તમારા વ્યવસાયના મૂલ્યાંકનના આધારે વ્યવસ્થિત સલાહ અહેવાલ તૈયાર કરવામાં આવ્યો છે.",
    assessment: "તમારું વ્યવસાય મૂલ્યાંકન",
    businessName: "વ્યવસાયનું નામ",
    location: "સ્થળ",
    interest: "વ્યવસાયમાં રસ",
    investment: "ઉપલબ્ધ રોકાણ",
    funding: "જરૂરી નાણાકીય સહાય",
    score: "વ્યવહાર્યતા સ્કોર",
    report: "વ્યવસાય સલાહ અહેવાલ",
    reportDescription: "તમારા વ્યવસાય મૂલ્યાંકનની માહિતી પરથી તૈયાર કરેલાં સૂચનો.",
    prototype: "પ્રોટોટાઇપ વિશ્લેષણ",
    overview: "વ્યવસાયની ઝાંખી",
    market: "બજાર વિશ્લેષણ",
    strengths: "મજબૂતીઓ",
    weaknesses: "નબળાઈઓ",
    risks: "નબળાઈઓ અને જોખમો",
    opportunities: "તકો",
    threats: "જોખમો",
    finance: "નાણાકીય વિશ્લેષણ",
    action: "સૂચિત કાર્ય યોજના",
    hide: "સંપૂર્ણ અહેવાલ છુપાવો",
    view: "સંપૂર્ણ વ્યવસાય અહેવાલ જુઓ",
    swot: "વિગતવાર વ્યવસાય SWOT વિશ્લેષણ",
    explore: "શોધવા જેવી વ્યવસાયની તકો",
    exploreDescription: "આ માત્ર ઉદાહરણો છે, ચકાસેલાં એઆઈ આધારિત બજાર સૂચનો નથી.",
    high: "ઉચ્ચ અનુકૂળતા",
    medium: "મધ્યમ અનુકૂળતા",
    dairy: "ડેરી વ્યવસાય",
    dairyDescription: "જ્યાં પશુધન, પુરવઠો અને સ્થાનિક માંગ અનુકૂળ હોય ત્યાં દૂધ ઉત્પાદન, સંગ્રહ અથવા ડેરી ઉત્પાદનોના વિતરણ પર વિચાર કરો.",
    food: "ખાદ્ય પ્રક્રિયા",
    foodDescription: "સ્થાનિક કૃષિ પેદાશો અને યોગ્ય પ્રોસેસિંગ સુવિધાઓથી મૂલ્યવર્ધિત ઉત્પાદનો બનાવવા પર વિચાર કરો.",
    crafts: "હસ્તકલા અને કાપડ",
    craftsDescription: "ઉપલબ્ધ કુશળતા, સામગ્રી અને ગ્રાહકોની પસંદગીના આધારે કાપડ અને હસ્તકલાની તકો શોધો.",
    investmentLabel: "રોકાણ",
    marketLabel: "બજાર",
    localRegional: "સ્થાનિક / પ્રાદેશિક",
    localOnline: "સ્થાનિક / ઓનલાઇન",
    viewPlan: "નાણાકીય યોજના જુઓ →",
    nextSteps: "તમારા આગળનાં પગલાં",
    steps: [
      "સંભવિત ગ્રાહકો પાસેથી માંગની ખાતરી કરો.",
      "સ્થાનિક સપ્લાયરો શોધો અને ભાવની સરખામણી કરો.",
      "વ્યવસાય ખર્ચનો વિગતવાર અંદાજ તૈયાર કરો.",
      "યોગ્ય સરકારી નાણાકીય યોજનાઓ જુઓ.",
      "કાર્યકારી મૂડી અને ચુકવણીની યોજના બનાવો.",
    ],
    back: "← ડેશબોર્ડ પર પાછા જાઓ",
    disclaimer: "નોંધ: આ આવૃત્તિ ફ્રન્ટએન્ડ પર તૈયાર કરેલા પ્રોટોટાઇપ સૂચનોનો ઉપયોગ કરે છે. તે લાઇવ એઆઈ મોડેલ કે ચકાસેલા સ્થાનિક બજાર ડેટાબેઝ સાથે જોડાયેલ નથી. નાણાકીય અને યોજના સંબંધિત માહિતીની સ્વતંત્ર રીતે ચકાસણી કરો.",
    overviewText: (name, type, loc, inv, fund, score) =>
      `${name}, ${loc} માં પ્રસ્તાવિત ${type} વ્યવસાય છે. ઉદ્યોગસાહસિકે ₹${inv} ની રોકાણ ક્ષમતા અને ₹${fund} ની વધારાની નાણાકીય સહાયની જરૂરિયાત જણાવી છે. મૂલ્યાંકન સ્કોર ${score}/100 છે.`,
    marketText: (loc) =>
      `પ્રસ્તાવિત વ્યવસાય શરૂઆતમાં ${loc} ના ગ્રાહકોની તકો શોધી શકે છે. ઉત્પાદનો અથવા સેવાઓ અનુસાર સંભવિત ગ્રાહક જૂથો ઓળખો. રોકાણ પહેલાં સ્થાનિક સર્વે દ્વારા માંગ, સ્પર્ધકોના ભાવ અને ગ્રાહકોની પસંદગી તપાસો.`,
    strengthsText: (skills) =>
      `વ્યવસાયની દિશા અને મૂડીની યોજના નક્કી કરવામાં આવી છે. ઉદ્યોગસાહસિકે આ કુશળતાઓ જણાવી છે: ${skills}.`,
    weaknessesText: (experience) =>
      `ગ્રાહકોની માંગ, સંચાલન ખર્ચ, સપ્લાયરની ઉપલબ્ધતા અને વ્યવસાયના અનુભવની વધુ ચકાસણી જરૂરી હોઈ શકે છે. જણાવેલો અનુભવ: ${experience}.`,
    opportunitiesText:
      "નજીકના ગ્રાહકોને સેવા આપવી, સ્થાનિક સપ્લાયરો સાથે સંબંધો વિકસાવવા, ડિજિટલ ચુકવણીનો ઉપયોગ કરવો અને જ્યાં યોગ્ય હોય ત્યાં ઓનલાઇન કે પ્રાદેશિક વિતરણ દ્વારા વિસ્તરણ કરવું એ સંભવિત તકો છે.",
    threatsText:
      "સ્પર્ધા, કાચા માલના બદલાતા ભાવ, અસ્થિર માંગ, પરિવહન ખર્ચ અને કાર્યકારી મૂડીની અછત સંભવિત જોખમો છે. રોકાણ કરતાં પહેલાં આ જોખમોનું મૂલ્યાંકન કરો.",
    financeText: (total, inv, fund) =>
      `તમારી પ્રસ્તાવિત કુલ મૂડી ₹${total} છે. તમારું પોતાનું રોકાણ ₹${inv} છે અને વધારાની નાણાકીય સહાયની જરૂરિયાત ₹${fund} છે. અરજી કરતાં પહેલાં વિગતવાર ખર્ચનો અંદાજ તૈયાર કરો અને નાણાકીય પાત્રતા તપાસો.`,
    actionText:
      "સંભવિત ગ્રાહકો પાસેથી માંગની ખાતરી કરો, સ્થાનિક સપ્લાયરોની સરખામણી કરો, વિગતવાર ખર્ચનો અંદાજ બનાવો, લાગુ પડતી સરકારી યોજનાઓ તપાસો અને કામગીરી શરૂ કરતાં પહેલાં માસિક રોકડ પ્રવાહની યોજના બનાવો.",
  },
};

function Recommendation() {
  const { language } = useLanguage();
  const lang = String(language).toLowerCase().split("-")[0];
  const t = translations[lang] || translations.en;

  const [businessData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("businessData")) || {};
    } catch {
      return {};
    }
  });

  const [showFullReport, setShowFullReport] = useState(false);

  const businessName =
    businessData.businessName || businessData.name || t.defaultName;
  const businessType = businessData.businessType || t.defaultType;
  const location = businessData.location || t.defaultLocation;
  const investment = Number(businessData.investment) || 0;
  const funding = Number(businessData.funding) || 0;
  const feasibilityScore = Number(businessData.feasibilityScore) || 0;
  const skills = businessData.skills || t.notProvided;
  const experience = businessData.experience || t.notProvided;

  function formatCurrency(amount) {
    return Number(amount).toLocaleString("en-IN");
  }

  const inv = formatCurrency(investment);
  const fund = formatCurrency(funding);
  const total = formatCurrency(investment + funding);

  const report = {
    overview: t.overviewText(
      businessName, businessType, location, inv, fund, feasibilityScore
    ),
    market: t.marketText(location),
    strengths: t.strengthsText(skills),
    weaknesses: t.weaknessesText(experience),
    opportunities: t.opportunitiesText,
    threats: t.threatsText,
    finance: t.financeText(total, inv, fund),
    action: t.actionText,
  };

  const opportunities = [
    {
      icon: "🥛",
      name: t.dairy,
      match: t.high,
      type: "high",
      description: t.dairyDescription,
      investment: "₹1,50,000 - ₹5,00,000",
      market: t.localRegional,
    },
    {
      icon: "🌾",
      name: t.food,
      match: t.medium,
      type: "medium",
      description: t.foodDescription,
      investment: "₹2,00,000 - ₹8,00,000",
      market: t.localRegional,
    },
    {
      icon: "🧵",
      name: t.crafts,
      match: t.medium,
      type: "medium",
      description: t.craftsDescription,
      investment: "₹50,000 - ₹3,00,000",
      market: t.localOnline,
    },
  ];

  const reportCards = [
    { icon: TrendingUp, title: t.overview, content: report.overview },
    { icon: Target, title: t.market, content: report.market },
    { icon: Lightbulb, title: t.strengths, content: report.strengths },
    {
      icon: ShieldCheck,
      title: t.risks,
      content: report.weaknesses + " " + report.threats,
    },
    { icon: Wallet, title: t.finance, content: report.finance },
    { icon: ClipboardList, title: t.action, content: report.action },
  ];

  return (
    <div className="recommendation-page">
      {/* HEADER */}
      <div className="recommendation-header">
        <p className="dashboard-label">
          <Sparkles size={15} /> {t.badge}
        </p>
        <h1>{t.heading}</h1>
        <p>{t.intro}</p>
      </div>

      {/* ASSESSMENT SUMMARY */}
      <div className="user-summary">
        <h2>
          <BrainCircuit size={22} />
          {t.assessment}
        </h2>

        <div className="summary-grid">
          <div>
            <strong>{t.businessName}</strong>
            <p>{businessName}</p>
          </div>
          <div>
            <strong>{t.location}</strong>
            <p>{location}</p>
          </div>
          <div>
            <strong>{t.interest}</strong>
            <p>{businessType}</p>
          </div>
          <div>
            <strong>{t.investment}</strong>
            <p>₹{inv}</p>
          </div>
          <div>
            <strong>{t.funding}</strong>
            <p>₹{fund}</p>
          </div>
          <div>
            <strong>{t.score}</strong>
            <p>{feasibilityScore}/100</p>
          </div>
        </div>
      </div>

      {/* BUSINESS REPORT */}
      <div className="recommendation-section">
        <div className="report-heading">
          <div>
            <h2>
              <BrainCircuit size={23} />
              {t.report}
            </h2>
            <p className="recommendation-description">
              {t.reportDescription}
            </p>
          </div>
          <span className="match">{t.prototype}</span>
        </div>

        <div className="ai-report-grid">
          {reportCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div className="ai-report-card" key={index}>
                <div className="ai-report-icon">
                  <Icon size={23} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.content}</p>
              </div>
            );
          })}
        </div>

        <button
          className="recommendation-button"
          onClick={() => setShowFullReport(!showFullReport)}
        >
          {showFullReport ? t.hide : t.view}
        </button>

        {showFullReport && (
          <div className="full-report">
            <h2>{t.swot}</h2>
            <h3>{t.strengths}</h3>
            <p>{report.strengths}</p>
            <h3>{t.weaknesses}</h3>
            <p>{report.weaknesses}</p>
            <h3>{t.opportunities}</h3>
            <p>{report.opportunities}</p>
            <h3>{t.threats}</h3>
            <p>{report.threats}</p>
          </div>
        )}
      </div>

      {/* OPPORTUNITIES */}
      <div className="recommendation-section">
        <h2>{t.explore}</h2>
        <p className="recommendation-description">
          {t.exploreDescription}
        </p>

        <div className="opportunity-grid">
          {opportunities.map((item, index) => (
            <div className="recommendation-card" key={index}>
              <div className="recommendation-card-content">
                <div className="recommendation-icon">{item.icon}</div>
                <div>
                  <h3>{item.name}</h3>
                  <span className={`match ${item.type}`}>
                    {item.match}
                  </span>
                  <p>{item.description}</p>
                </div>
              </div>

              <div className="recommendation-details">
                <div>
                  <strong>{t.investmentLabel}</strong>
                  <p>{item.investment}</p>
                </div>
                <div>
                  <strong>{t.marketLabel}</strong>
                  <p>{item.market}</p>
                </div>
              </div>

              <Link to="/financial-plan" className="recommendation-button">
                {t.viewPlan}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* NEXT STEPS */}
      <div className="recommendation-section">
        <h2>
          <ClipboardList size={22} />
          {t.nextSteps}
        </h2>
        <div className="action-plan">
          {t.steps.map((step, index) => (
            <div className="action-plan-item" key={index}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="recommendation-footer">
        <Link to="/financial-plan" className="recommendation-button">
          {t.viewPlan}
        </Link>
        <Link to="/dashboard" className="back-dashboard">
          {t.back}
        </Link>
      </div>

      <p className="report-disclaimer">{t.disclaimer}</p>
    </div>
  );
}

export default Recommendation;
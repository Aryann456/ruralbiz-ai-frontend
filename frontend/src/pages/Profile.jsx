import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    label: "MY PROFILE",
    title: "Your Profile",
    subtitle:
      "View the information you have provided for your business assessment.",
    personal: "Personal Information",
    fullName: "Full Name",
    location: "Location",
    business: "Business Information",
    businessType: "Business Type",
    experience: "Experience",
    skills: "Skills",
    financial: "Financial Information",
    investment: "Available Investment",
    funding: "Funding Required",
    resources: "Available Resources",
    land: "Land Available",
    equipment: "Equipment Available",
    missing: "Not provided",
    update: "Update Information",
    back: "← Back to Dashboard",
  },

  hi: {
    label: "मेरी प्रोफ़ाइल",
    title: "आपकी प्रोफ़ाइल",
    subtitle:
      "अपने व्यवसाय के आकलन के लिए दी गई जानकारी देखें।",
    personal: "व्यक्तिगत जानकारी",
    fullName: "पूरा नाम",
    location: "स्थान",
    business: "व्यवसाय की जानकारी",
    businessType: "व्यवसाय का प्रकार",
    experience: "अनुभव",
    skills: "कौशल",
    financial: "वित्तीय जानकारी",
    investment: "उपलब्ध निवेश",
    funding: "आवश्यक वित्तपोषण",
    resources: "उपलब्ध संसाधन",
    land: "उपलब्ध भूमि",
    equipment: "उपलब्ध उपकरण",
    missing: "जानकारी नहीं दी गई",
    update: "जानकारी अपडेट करें",
    back: "← डैशबोर्ड पर वापस जाएँ",
  },

  gu: {
    label: "મારી પ્રોફાઇલ",
    title: "તમારી પ્રોફાઇલ",
    subtitle:
      "તમારા વ્યવસાયના મૂલ્યાંકન માટે આપેલી માહિતી જુઓ.",
    personal: "વ્યક્તિગત માહિતી",
    fullName: "પૂરું નામ",
    location: "સ્થળ",
    business: "વ્યવસાયની માહિતી",
    businessType: "વ્યવસાયનો પ્રકાર",
    experience: "અનુભવ",
    skills: "કૌશલ્ય",
    financial: "નાણાકીય માહિતી",
    investment: "ઉપલબ્ધ રોકાણ",
    funding: "જરૂરી ભંડોળ",
    resources: "ઉપલબ્ધ સંસાધનો",
    land: "ઉપલબ્ધ જમીન",
    equipment: "ઉપલબ્ધ સાધનો",
    missing: "માહિતી આપેલી નથી",
    update: "માહિતી અપડેટ કરો",
    back: "← ડેશબોર્ડ પર પાછા જાઓ",
  },
};

function Profile() {
  const { language } = useLanguage();

  const lang = String(language).toLowerCase().split("-")[0];
  const t = translations[lang] || translations.en;

  const savedData = localStorage.getItem("businessData");

  const businessData = savedData
    ? JSON.parse(savedData)
    : {};

  return (
    <div className="profile-page">
      {/* HEADER */}
      <div className="profile-header">
        <p className="dashboard-label">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      {/* PERSONAL INFORMATION */}
      <div className="profile-section">
        <h2>{t.personal}</h2>

        <div className="profile-grid">
          <div className="profile-item">
            <span>{t.fullName}</span>
            <strong>{businessData.name || t.missing}</strong>
          </div>

          <div className="profile-item">
            <span>{t.location}</span>
            <strong>{businessData.location || t.missing}</strong>
          </div>
        </div>
      </div>

      {/* BUSINESS INFORMATION */}
      <div className="profile-section">
        <h2>{t.business}</h2>

        <div className="profile-grid">
          <div className="profile-item">
            <span>{t.businessType}</span>
            <strong>{businessData.businessType || t.missing}</strong>
          </div>

          <div className="profile-item">
            <span>{t.experience}</span>
            <strong>{businessData.experience || t.missing}</strong>
          </div>

          <div className="profile-item">
            <span>{t.skills}</span>
            <strong>{businessData.skills || t.missing}</strong>
          </div>
        </div>
      </div>

      {/* FINANCIAL INFORMATION */}
      <div className="profile-section">
        <h2>{t.financial}</h2>

        <div className="profile-grid">
          <div className="profile-item">
            <span>{t.investment}</span>
            <strong>₹{businessData.investment || "0"}</strong>
          </div>

          <div className="profile-item">
            <span>{t.funding}</span>
            <strong>₹{businessData.funding || "0"}</strong>
          </div>
        </div>
      </div>

      {/* RESOURCES */}
      <div className="profile-section">
        <h2>{t.resources}</h2>

        <div className="profile-grid">
          <div className="profile-item">
            <span>{t.land}</span>
            <strong>{businessData.land || t.missing}</strong>
          </div>

          <div className="profile-item">
            <span>{t.equipment}</span>
            <strong>{businessData.equipment || t.missing}</strong>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="profile-actions">
        <Link to="/business-form" className="primary-button">
          {t.update}
        </Link>

        <Link to="/dashboard" className="back-dashboard">
          {t.back}
        </Link>
      </div>
    </div>
  );
}

export default Profile;
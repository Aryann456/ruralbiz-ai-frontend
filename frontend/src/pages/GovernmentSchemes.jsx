import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    label: "GOVERNMENT SUPPORT",
    title: "Government Schemes",
    subtitle:
      "Explore schemes and financial support that may help you start or grow your business.",
    search: "Search schemes...",
    all: "All Categories",
    categories: {
      Business: "Business",
      Loan: "Loan",
      Agriculture: "Agriculture",
      Food: "Food",
      Skills: "Skills",
    },
    showing: "Showing",
    scheme: "scheme",
    schemes: "schemes",
    support: "Support",
    details: "View Details →",
    alert:
      "For the prototype, detailed eligibility and application information will be connected to the backend later.",
    noResults: "No schemes found",
    tryAgain: "Try another search term or category.",
    back: "← Back to Dashboard",
    update: "Update Business Information →",
    data: [
      {
        name: "PMEGP",
        fullName:
          "Prime Minister's Employment Generation Programme",
        category: "Business",
        description:
          "A credit-linked subsidy programme designed to encourage employment generation through new micro-enterprises.",
        support: "Credit-linked subsidy and bank finance",
      },
      {
        name: "MUDRA",
        fullName: "Pradhan Mantri Mudra Yojana",
        category: "Loan",
        description:
          "Provides financial support for eligible micro and small business activities.",
        support: "Business loans through eligible lenders",
      },
      {
        name: "PMFME",
        fullName:
          "PM Formalisation of Micro Food Processing Enterprises",
        category: "Food",
        description:
          "Supports formalisation and upgradation of eligible micro food-processing enterprises.",
        support: "Credit-linked support and business assistance",
      },
      {
        name: "Stand-Up India",
        fullName: "Stand-Up India Scheme",
        category: "Business",
        description:
          "Facilitates bank loans for eligible entrepreneurs setting up new enterprises.",
        support: "Bank loan support",
      },
      {
        name: "Agriculture Infrastructure Fund",
        fullName: "Agriculture Infrastructure Fund",
        category: "Agriculture",
        description:
          "Supports financing for eligible agriculture infrastructure projects.",
        support: "Financing support and interest-related benefits",
      },
      {
        name: "Skill Development",
        fullName: "Skill Development & Entrepreneurship Support",
        category: "Skills",
        description:
          "Provides opportunities for skill development and entrepreneurship training.",
        support: "Training and skill development",
      },
    ],
  },

  hi: {
    label: "सरकारी सहायता",
    title: "सरकारी योजनाएँ",
    subtitle:
      "अपने व्यवसाय को शुरू करने या बढ़ाने में मदद करने वाली योजनाओं और वित्तीय सहायता की जानकारी प्राप्त करें।",
    search: "योजनाएँ खोजें...",
    all: "सभी श्रेणियाँ",
    categories: {
      Business: "व्यवसाय",
      Loan: "ऋण",
      Agriculture: "कृषि",
      Food: "खाद्य",
      Skills: "कौशल",
    },
    showing: "दिखाई जा रही योजनाएँ:",
    scheme: "योजना",
    schemes: "योजनाएँ",
    support: "सहायता",
    details: "विवरण देखें →",
    alert:
      "इस प्रोटोटाइप में पात्रता और आवेदन की विस्तृत जानकारी बाद में बैकएंड से जोड़ी जाएगी।",
    noResults: "कोई योजना नहीं मिली",
    tryAgain: "कोई अन्य शब्द या श्रेणी चुनें।",
    back: "← डैशबोर्ड पर वापस जाएँ",
    update: "व्यवसाय की जानकारी अपडेट करें →",
    data: [
      {
        name: "PMEGP",
        fullName: "प्रधानमंत्री रोजगार सृजन कार्यक्रम",
        category: "Business",
        description:
          "नई सूक्ष्म इकाइयों के माध्यम से रोजगार सृजन को प्रोत्साहित करने के लिए ऋण से जुड़ी सब्सिडी योजना।",
        support: "ऋण से जुड़ी सब्सिडी और बैंक वित्त",
      },
      {
        name: "MUDRA",
        fullName: "प्रधानमंत्री मुद्रा योजना",
        category: "Loan",
        description:
          "पात्र सूक्ष्म और छोटे व्यवसायों की गतिविधियों के लिए वित्तीय सहायता प्रदान करती है।",
        support: "पात्र ऋणदाताओं के माध्यम से व्यवसाय ऋण",
      },
      {
        name: "PMFME",
        fullName:
          "सूक्ष्म खाद्य प्रसंस्करण उद्यमों के औपचारिकीकरण की प्रधानमंत्री योजना",
        category: "Food",
        description:
          "पात्र सूक्ष्म खाद्य प्रसंस्करण उद्यमों को औपचारिक बनाने और उनका उन्नयन करने में सहायता करती है।",
        support: "ऋण से जुड़ी सहायता और व्यवसाय सहयोग",
      },
      {
        name: "Stand-Up India",
        fullName: "स्टैंड-अप इंडिया योजना",
        category: "Business",
        description:
          "नए उद्यम स्थापित करने वाले पात्र उद्यमियों को बैंक ऋण प्राप्त करने में सहायता करती है।",
        support: "बैंक ऋण सहायता",
      },
      {
        name: "Agriculture Infrastructure Fund",
        fullName: "कृषि अवसंरचना कोष",
        category: "Agriculture",
        description:
          "पात्र कृषि अवसंरचना परियोजनाओं के लिए वित्तीय सहायता प्रदान करता है।",
        support: "वित्तपोषण और ब्याज संबंधी लाभ",
      },
      {
        name: "Skill Development",
        fullName: "कौशल विकास और उद्यमिता सहायता",
        category: "Skills",
        description:
          "कौशल विकास और उद्यमिता प्रशिक्षण के अवसर प्रदान करता है।",
        support: "प्रशिक्षण और कौशल विकास",
      },
    ],
  },

  gu: {
    label: "સરકારી સહાય",
    title: "સરકારી યોજનાઓ",
    subtitle:
      "તમારો વ્યવસાય શરૂ કરવા અથવા વધારવામાં મદદરૂપ થઈ શકે તેવી યોજનાઓ અને નાણાકીય સહાય વિશે જાણો.",
    search: "યોજનાઓ શોધો...",
    all: "બધી શ્રેણીઓ",
    categories: {
      Business: "વ્યવસાય",
      Loan: "લોન",
      Agriculture: "કૃષિ",
      Food: "ખાદ્ય",
      Skills: "કૌશલ્ય",
    },
    showing: "દર્શાવેલી યોજનાઓ:",
    scheme: "યોજના",
    schemes: "યોજનાઓ",
    support: "સહાય",
    details: "વિગતો જુઓ →",
    alert:
      "આ પ્રોટોટાઇપમાં પાત્રતા અને અરજીની વિગતવાર માહિતી પછીથી બેકએન્ડ સાથે જોડવામાં આવશે.",
    noResults: "કોઈ યોજના મળી નથી",
    tryAgain: "બીજો શબ્દ અથવા શ્રેણી પસંદ કરો.",
    back: "← ડેશબોર્ડ પર પાછા જાઓ",
    update: "વ્યવસાયની માહિતી અપડેટ કરો →",
    data: [
      {
        name: "PMEGP",
        fullName: "પ્રધાનમંત્રી રોજગાર સર્જન કાર્યક્રમ",
        category: "Business",
        description:
          "નવા સૂક્ષ્મ ઉદ્યોગો દ્વારા રોજગાર સર્જનને પ્રોત્સાહન આપવા માટેની ધિરાણ સાથે જોડાયેલી સબસિડી યોજના.",
        support: "ધિરાણ સાથે જોડાયેલી સબસિડી અને બેંક નાણાં",
      },
      {
        name: "MUDRA",
        fullName: "પ્રધાનમંત્રી મુદ્રા યોજના",
        category: "Loan",
        description:
          "પાત્ર સૂક્ષ્મ અને નાના વ્યવસાયોની પ્રવૃત્તિઓ માટે નાણાકીય સહાય આપે છે.",
        support: "પાત્ર ધિરાણકર્તાઓ દ્વારા વ્યવસાય લોન",
      },
      {
        name: "PMFME",
        fullName:
          "સૂક્ષ્મ ખાદ્ય પ્રક્રિયા ઉદ્યોગોના ઔપચારિકીકરણ માટેની પ્રધાનમંત્રી યોજના",
        category: "Food",
        description:
          "પાત્ર સૂક્ષ્મ ખાદ્ય પ્રક્રિયા ઉદ્યોગોને ઔપચારિક બનાવવા અને તેમની ગુણવત્તા સુધારવામાં સહાય કરે છે.",
        support: "ધિરાણ સાથે જોડાયેલી સહાય અને વ્યવસાય સહયોગ",
      },
      {
        name: "Stand-Up India",
        fullName: "સ્ટેન્ડ-અપ ઇન્ડિયા યોજના",
        category: "Business",
        description:
          "નવા ઉદ્યોગો સ્થાપતા પાત્ર ઉદ્યોગસાહસિકોને બેંક લોન મેળવવામાં મદદ કરે છે.",
        support: "બેંક લોન સહાય",
      },
      {
        name: "Agriculture Infrastructure Fund",
        fullName: "કૃષિ માળખાકીય સુવિધા ભંડોળ",
        category: "Agriculture",
        description:
          "પાત્ર કૃષિ માળખાકીય સુવિધા પ્રોજેક્ટ માટે નાણાકીય સહાય આપે છે.",
        support: "નાણાકીય સહાય અને વ્યાજ સંબંધિત લાભો",
      },
      {
        name: "Skill Development",
        fullName: "કૌશલ્ય વિકાસ અને ઉદ્યોગસાહસિકતા સહાય",
        category: "Skills",
        description:
          "કૌશલ્ય વિકાસ અને ઉદ્યોગસાહસિકતાની તાલીમની તકો પૂરી પાડે છે.",
        support: "તાલીમ અને કૌશલ્ય વિકાસ",
      },
    ],
  },
};

const categories = [
  "Business",
  "Loan",
  "Agriculture",
  "Food",
  "Skills",
];

function GovernmentSchemes() {
  const { language } = useLanguage();

  const lang = String(language).toLowerCase().split("-")[0];
  const t = translations[lang] || translations.en;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const schemes = t.data;

  const filteredSchemes = schemes.filter((scheme) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      [
        scheme.name,
        scheme.fullName,
        scheme.description,
        t.categories[scheme.category],
      ].some((value) => value.toLowerCase().includes(query));

    const matchesCategory =
      category === "All" || scheme.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="schemes-page">
      {/* HEADER */}
      <div className="schemes-header">
        <p className="dashboard-label">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      {/* SEARCH */}
      <div className="scheme-search">
        <input
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">{t.all}</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {t.categories[item]}
            </option>
          ))}
        </select>
      </div>

      {/* SCHEME COUNT */}
      <p className="scheme-count">
        {t.showing} {filteredSchemes.length}{" "}
        {filteredSchemes.length === 1 ? t.scheme : t.schemes}
      </p>

      {/* SCHEME CARDS */}
      <div className="schemes-grid">
        {filteredSchemes.map((scheme) => (
          <div className="scheme-card" key={scheme.name}>
            <div className="scheme-card-top">
              <div className="scheme-icon">🏛️</div>

              <span className="scheme-category">
                {t.categories[scheme.category]}
              </span>
            </div>

            <h2>{scheme.name}</h2>
            <h3>{scheme.fullName}</h3>
            <p>{scheme.description}</p>

            <div className="scheme-support">
              <span>{t.support}</span>
              <strong>{scheme.support}</strong>
            </div>

            <button
              type="button"
              className="scheme-button"
              onClick={() =>
                alert(
                  `${scheme.name}\n\n${scheme.fullName}\n\n${t.alert}`
                )
              }
            >
              {t.details}
            </button>
          </div>
        ))}
      </div>

      {/* NO RESULTS */}
      {filteredSchemes.length === 0 && (
        <div className="no-schemes">
          <h2>{t.noResults}</h2>
          <p>{t.tryAgain}</p>
        </div>
      )}

      {/* FOOTER */}
      <div className="schemes-footer">
        <Link to="/dashboard" className="back-dashboard">
          {t.back}
        </Link>

        <Link to="/business-form" className="primary-button">
          {t.update}
        </Link>
      </div>
    </div>
  );
}

export default GovernmentSchemes;
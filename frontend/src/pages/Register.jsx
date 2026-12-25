import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    journey: "START YOUR JOURNEY",
    line1: "Build your",
    line2: "business",
    line3: "with confidence.",
    description:
      "RuralBiz AI brings business ideas, financial guidance and government support together in one simple platform.",
    benefit1: "Discover suitable business opportunities",
    benefit2: "Create a practical financial plan",
    benefit3: "Explore government schemes",
    label: "CREATE ACCOUNT",
    title: "Start your journey",
    subtitle:
      "Create an account to get personalized business guidance.",
    name: "Full Name",
    namePlaceholder: "Enter your full name",
    email: "Email Address",
    password: "Password",
    passwordPlaceholder: "Create a password",
    confirm: "Confirm Password",
    confirmPlaceholder: "Confirm your password",
    submit: "Create Account →",
    haveAccount: "Already have an account?",
    login: "Sign in",
    home: "← Back to Home",
    empty: "Please fill all fields.",
    mismatch: "Passwords do not match.",
  },

  hi: {
    journey: "अपनी यात्रा शुरू करें",
    line1: "अपना",
    line2: "व्यवसाय बनाएँ",
    line3: "आत्मविश्वास के साथ।",
    description:
      "RuralBiz AI व्यवसाय के विचारों, वित्तीय मार्गदर्शन और सरकारी सहायता को एक सरल मंच पर लाता है।",
    benefit1: "उपयुक्त व्यवसाय के अवसर खोजें",
    benefit2: "व्यावहारिक वित्तीय योजना बनाएँ",
    benefit3: "सरकारी योजनाओं की जानकारी प्राप्त करें",
    label: "खाता बनाएँ",
    title: "अपनी यात्रा शुरू करें",
    subtitle:
      "व्यक्तिगत व्यवसाय मार्गदर्शन पाने के लिए खाता बनाएँ।",
    name: "पूरा नाम",
    namePlaceholder: "अपना पूरा नाम दर्ज करें",
    email: "ईमेल पता",
    password: "पासवर्ड",
    passwordPlaceholder: "एक पासवर्ड बनाएँ",
    confirm: "पासवर्ड की पुष्टि करें",
    confirmPlaceholder: "अपना पासवर्ड दोबारा दर्ज करें",
    submit: "खाता बनाएँ →",
    haveAccount: "क्या आपका पहले से खाता है?",
    login: "साइन इन करें",
    home: "← होम पर वापस जाएँ",
    empty: "कृपया सभी फ़ील्ड भरें।",
    mismatch: "दोनों पासवर्ड मेल नहीं खाते।",
  },

  gu: {
    journey: "તમારી યાત્રા શરૂ કરો",
    line1: "તમારો",
    line2: "વ્યવસાય બનાવો",
    line3: "આત્મવિશ્વાસ સાથે.",
    description:
      "RuralBiz AI વ્યવસાયના વિચારો, નાણાકીય માર્ગદર્શન અને સરકારી સહાયને એક સરળ પ્લેટફોર્મ પર લાવે છે.",
    benefit1: "યોગ્ય વ્યવસાયની તકો શોધો",
    benefit2: "વ્યવહારુ નાણાકીય યોજના બનાવો",
    benefit3: "સરકારી યોજનાઓ વિશે જાણો",
    label: "ખાતું બનાવો",
    title: "તમારી યાત્રા શરૂ કરો",
    subtitle:
      "વ્યક્તિગત વ્યવસાય માર્ગદર્શન મેળવવા માટે ખાતું બનાવો.",
    name: "પૂરું નામ",
    namePlaceholder: "તમારું પૂરું નામ દાખલ કરો",
    email: "ઈમેલ સરનામું",
    password: "પાસવર્ડ",
    passwordPlaceholder: "પાસવર્ડ બનાવો",
    confirm: "પાસવર્ડની પુષ્ટિ કરો",
    confirmPlaceholder: "તમારો પાસવર્ડ ફરી દાખલ કરો",
    submit: "ખાતું બનાવો →",
    haveAccount: "શું તમારું પહેલેથી ખાતું છે?",
    login: "સાઇન ઇન કરો",
    home: "← હોમ પર પાછા જાઓ",
    empty: "કૃપા કરીને બધી વિગતો ભરો.",
    mismatch: "બંને પાસવર્ડ સરખા નથી.",
  },
};

function Register() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const lang = String(language).toLowerCase().split("-")[0];
  const t = translations[lang] || translations.en;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleRegister(event) {
    event.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert(t.empty);
      return;
    }

    if (password !== confirmPassword) {
      alert(t.mismatch);
      return;
    }

    // Temporary prototype account storage
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  }

  return (
    <div className="register-page">
      {/* LEFT SIDE */}
      <div className="register-info">
        <div className="register-logo">
          🌱 RuralBiz AI
        </div>

        <div className="register-info-content">
          <p className="register-label">
            {t.journey}
          </p>

          <h1>
            {t.line1}
            <br />
            {t.line2}
            <br />
            <span>{t.line3}</span>
          </h1>

          <p className="register-description">
            {t.description}
          </p>

          <div className="register-benefits">
            <div className="benefit">
              <span>✓</span>
              <p>{t.benefit1}</p>
            </div>

            <div className="benefit">
              <span>✓</span>
              <p>{t.benefit2}</p>
            </div>

            <div className="benefit">
              <span>✓</span>
              <p>{t.benefit3}</p>
            </div>
          </div>
        </div>

        <div className="register-decoration">
          🌾
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="register-form-area">
        <div className="register-form-container">
          <p className="register-form-label">
            {t.label}
          </p>

          <h2>{t.title}</h2>

          <p className="register-subtitle">
            {t.subtitle}
          </p>

          <form onSubmit={handleRegister}>
            {/* NAME */}
            <div className="register-field">
              <label htmlFor="register-name">
                {t.name}
              </label>

              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
              />
            </div>

            {/* EMAIL */}
            <div className="register-field">
              <label htmlFor="register-email">
                {t.email}
              </label>

              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
              />
            </div>

            {/* PASSWORD */}
            <div className="register-field">
              <label htmlFor="register-password">
                {t.password}
              </label>

              <input
                id="register-password"
                type="password"
                autoComplete="new-password"
                placeholder={t.passwordPlaceholder}
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="register-field">
              <label htmlFor="register-confirm">
                {t.confirm}
              </label>

              <input
                id="register-confirm"
                type="password"
                autoComplete="new-password"
                placeholder={t.confirmPlaceholder}
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
              />
            </div>

            <button
              type="submit"
              className="register-submit"
            >
              {t.submit}
            </button>
          </form>

          {/* LOGIN */}
          <div className="register-login">
            <span>{t.haveAccount}</span>

            <Link to="/login">
              {t.login}
            </Link>
          </div>

          <Link
            to="/"
            className="register-home-link"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
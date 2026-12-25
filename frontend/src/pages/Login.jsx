import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    journey: "YOUR BUSINESS JOURNEY",
    line1: "Your idea",
    line2: "deserves a",
    line3: "chance.",
    message:
      "Get personalized business guidance, financial planning and access to government support.",
    welcome: "WELCOME BACK",
    title: "Sign in to your account",
    subtitle:
      "Continue your business journey with RuralBiz AI.",
    email: "Email Address",
    password: "Password",
    forgot: "Forgot password?",
    passwordPlaceholder: "Enter your password",
    signIn: "Sign In →",
    noAccount: "Don't have an account?",
    register: "Create one",
    home: "← Back to Home",
    empty: "Please enter email and password.",
    notRegistered:
      "No registered account found. Please register first.",
    invalid: "Invalid email or password.",
  },

  hi: {
    journey: "आपकी व्यवसाय यात्रा",
    line1: "आपका विचार",
    line2: "हकदार है एक",
    line3: "अवसर का।",
    message:
      "व्यक्तिगत व्यवसाय मार्गदर्शन, वित्तीय योजना और सरकारी सहायता की जानकारी प्राप्त करें।",
    welcome: "फिर से स्वागत है",
    title: "अपने खाते में साइन इन करें",
    subtitle:
      "RuralBiz AI के साथ अपनी व्यवसाय यात्रा जारी रखें।",
    email: "ईमेल पता",
    password: "पासवर्ड",
    forgot: "पासवर्ड भूल गए?",
    passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
    signIn: "साइन इन करें →",
    noAccount: "क्या आपका खाता नहीं है?",
    register: "नया खाता बनाएँ",
    home: "← होम पर वापस जाएँ",
    empty: "कृपया ईमेल और पासवर्ड दर्ज करें।",
    notRegistered:
      "कोई पंजीकृत खाता नहीं मिला। कृपया पहले पंजीकरण करें।",
    invalid: "ईमेल या पासवर्ड गलत है।",
  },

  gu: {
    journey: "તમારી વ્યવસાય યાત્રા",
    line1: "તમારો વિચાર",
    line2: "હકદાર છે એક",
    line3: "તકનો.",
    message:
      "વ્યક્તિગત વ્યવસાય માર્ગદર્શન, નાણાકીય આયોજન અને સરકારી સહાય વિશે માહિતી મેળવો.",
    welcome: "ફરી સ્વાગત છે",
    title: "તમારા ખાતામાં સાઇન ઇન કરો",
    subtitle:
      "RuralBiz AI સાથે તમારી વ્યવસાય યાત્રા ચાલુ રાખો.",
    email: "ઈમેલ સરનામું",
    password: "પાસવર્ડ",
    forgot: "પાસવર્ડ ભૂલી ગયા?",
    passwordPlaceholder: "તમારો પાસવર્ડ દાખલ કરો",
    signIn: "સાઇન ઇન કરો →",
    noAccount: "શું તમારું ખાતું નથી?",
    register: "નવું ખાતું બનાવો",
    home: "← હોમ પર પાછા જાઓ",
    empty: "કૃપા કરીને ઈમેલ અને પાસવર્ડ દાખલ કરો.",
    notRegistered:
      "કોઈ નોંધાયેલ ખાતું મળ્યું નથી. કૃપા કરીને પહેલા નોંધણી કરો.",
    invalid: "ઈમેલ અથવા પાસવર્ડ ખોટો છે.",
  },
};

function Login() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const lang = String(language).toLowerCase().split("-")[0];
  const t = translations[lang] || translations.en;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    if (!email || !password) {
      alert(t.empty);
      return;
    }

    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");

    if (!savedEmail || !savedPassword) {
      alert(t.notRegistered);
      return;
    }

    if (email !== savedEmail || password !== savedPassword) {
      alert(t.invalid);
      return;
    }

    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  }

  return (
    <div className="login-page">
      {/* LEFT SIDE */}
      <div className="login-visual">
        <div className="login-brand">
          🌱 RuralBiz AI
        </div>

        <div className="login-message">
          <span>{t.journey}</span>

          <h1>
            {t.line1}
            <br />
            {t.line2}
            <br />
            <strong>{t.line3}</strong>
          </h1>

          <p>{t.message}</p>
        </div>

        <div className="login-decoration">
          <div className="login-circle circle-one"></div>
          <div className="login-circle circle-two"></div>
          <div className="login-leaf">🌿</div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-form-area">
        <div className="login-form-container">
          <div className="mobile-login-brand">
            🌱 RuralBiz AI
          </div>

          <p className="form-label">{t.welcome}</p>

          <h2>{t.title}</h2>

          <p className="login-subtitle">
            {t.subtitle}
          </p>

          <form onSubmit={handleLogin}>
            {/* EMAIL */}
            <div className="login-field">
              <label htmlFor="login-email">
                {t.email}
              </label>

              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
              />
            </div>

            {/* PASSWORD */}
            <div className="login-field">
              <div className="password-label">
                <label htmlFor="login-password">
                  {t.password}
                </label>

                <span>{t.forgot}</span>
              </div>

              <input
                id="login-password"
                type="password"
                placeholder={t.passwordPlaceholder}
                autoComplete="current-password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="login-submit"
            >
              {t.signIn}
            </button>
          </form>

          {/* REGISTER */}
          <div className="login-register">
            <span>{t.noAccount}</span>

            <Link to="/register">
              {t.register}
            </Link>
          </div>

          <Link
            to="/"
            className="login-home-link"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
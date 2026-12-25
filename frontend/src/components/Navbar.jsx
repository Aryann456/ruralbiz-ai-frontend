import { Link } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "../context/LanguageContext";

function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        RuralBiz AI
      </Link>

      <div className="nav-links">
        <Link to="/">{t("home")}</Link>

        <Link to="/#features">{t("features")}</Link>

        <Link to="/#how-it-works">{t("howItWorks")}</Link>

        <LanguageSelector />

        <Link to="/login" className="login-btn">
          {t("login")}
        </Link>

        <Link to="/register" className="register-btn">
          {t("register")}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
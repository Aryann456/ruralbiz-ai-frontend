import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Home() {
  const { t } = useLanguage();

  return (
    <div className="home-page">

      {/* HERO */}
      <section className="home-hero">
        <div className="hero-content">

          <div className="hero-badge">
            🌱 {t("heroBadge")}
          </div>

          <h1>
            {t("heroTitleStart")}{" "}
            <span>{t("heroTitleIdea")}</span>{" "}
            {t("heroTitleMiddle")}{" "}
            <span>{t("heroTitleBusiness")}</span>
          </h1>

          <p>{t("heroDescription")}</p>

          <div className="hero-buttons">
            <Link
              to="/register"
              className="hero-primary"
            >
              {t("start")} →
            </Link>

            <Link
              to="/login"
              className="hero-secondary"
            >
              {t("account")}
            </Link>
          </div>

        </div>

        {/* HERO VISUAL */}
        <div className="hero-visual">
          <div className="sun"></div>
          <div className="hill hill-one"></div>
          <div className="hill hill-two"></div>

          <div className="farmer-card">
            <div className="farmer-icon">🌾</div>

            <div>
              <strong>{t("yourBusiness")}</strong>
              <p>{t("startsHere")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section
        className="home-intro"
        id="how-it-works"
      >
        <p className="section-label">
          {t("howRuralbizHelps")}
        </p>

        <h2>{t("ideaToOpportunity")}</h2>

        <p>{t("introDescription")}</p>
      </section>

      {/* FEATURES */}
      <section
        className="home-features"
        id="features"
      >

        {/* DISCOVER */}
        <Link
          to="/business-form"
          className="home-feature"
        >
          <div className="feature-number">01</div>
          <div className="feature-icon">🧭</div>

          <h3>{t("discover")}</h3>
          <p>{t("discoverDescription")}</p>

          <span className="feature-link">
            {t("startAssessment")} →
          </span>
        </Link>

        {/* GET ADVICE */}
        <Link
          to="/recommendation"
          className="home-feature featured"
        >
          <div className="feature-number">02</div>
          <div className="feature-icon">🤖</div>

          <h3>{t("getAdvice")}</h3>
          <p>{t("adviceDescription")}</p>

          <span className="feature-link">
            {t("exploreRecommendations")} →
          </span>
        </Link>

        {/* TAKE ACTION */}
        <Link
          to="/financial-plan"
          className="home-feature"
        >
          <div className="feature-number">03</div>
          <div className="feature-icon">🚀</div>

          <h3>{t("takeAction")}</h3>
          <p>{t("actionDescription")}</p>

          <span className="feature-link">
            {t("buildPlan")} →
          </span>
        </Link>

      </section>

      {/* BOTTOM CTA */}
      <section className="home-cta">
        <div>
          <p>{t("nextStep")}</p>

          <h2>
            {t("haveIdea")}
            <br />
            {t("buildPlanHeading")}
          </h2>
        </div>

        <Link
          to="/register"
          className="cta-button"
        >
          {t("getStarted")} →
        </Link>
      </section>

    </div>
  );
}

export default Home;
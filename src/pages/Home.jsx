import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* HERO */}

      <section className="home-hero">

        <div className="hero-content">

          <div className="hero-badge">
            🌱 AI-POWERED RURAL BUSINESS ADVISOR
          </div>

          <h1>
            Turn Your
            <span> Idea </span>
            Into a
            <span> Business.</span>
          </h1>

          <p>
            RuralBiz AI helps rural entrepreneurs discover
            business opportunities, understand finances and
            find suitable government support.
          </p>

          <div className="hero-buttons">

            <Link
              to="/register"
              className="hero-primary"
            >
              Start Your Journey →
            </Link>

            <Link
              to="/login"
              className="hero-secondary"
            >
              I Already Have an Account
            </Link>

          </div>

        </div>


        {/* HERO VISUAL */}

        <div className="hero-visual">

          <div className="sun"></div>

          <div className="hill hill-one"></div>

          <div className="hill hill-two"></div>

          <div className="farmer-card">

            <div className="farmer-icon">
              🌾
            </div>

            <div>
              <strong>
                Your Business
              </strong>

              <p>
                Starts here
              </p>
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
          HOW RURALBIZ AI HELPS
        </p>

        <h2>
          From idea to opportunity
        </h2>

        <p>
          One simple platform to help you understand
          your business potential.
        </p>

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

          <div className="feature-number">
            01
          </div>

          <div className="feature-icon">
            🧭
          </div>

          <h3>
            Discover
          </h3>

          <p>
            Tell us about your location, skills,
            resources and business interests.
          </p>

          <span className="feature-link">
            Start assessment →
          </span>

        </Link>


        {/* GET ADVICE */}

        <Link
          to="/recommendation"
          className="home-feature featured"
        >

          <div className="feature-number">
            02
          </div>

          <div className="feature-icon">
            🤖
          </div>

          <h3>
            Get Advice
          </h3>

          <p>
            Receive personalized business
            recommendations based on your situation.
          </p>

          <span className="feature-link">
            Explore recommendations →
          </span>

        </Link>


        {/* TAKE ACTION */}

        <Link
          to="/financial-plan"
          className="home-feature"
        >

          <div className="feature-number">
            03
          </div>

          <div className="feature-icon">
            🚀
          </div>

          <h3>
            Take Action
          </h3>

          <p>
            Explore financial planning and
            relevant government support.
          </p>

          <span className="feature-link">
            Build your plan →
          </span>

        </Link>


      </section>


      {/* BOTTOM CTA */}

      <section className="home-cta">

        <div>

          <p>
            YOUR NEXT STEP
          </p>

          <h2>
            Have an idea?
            <br />
            Let's build the plan.
          </h2>

        </div>

        <Link
          to="/register"
          className="cta-button"
        >
          Get Started →
        </Link>

      </section>


    </div>
  );
}

export default Home;
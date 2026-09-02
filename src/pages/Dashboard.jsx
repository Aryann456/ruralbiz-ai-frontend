import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Dashboard Header */}

      <div className="dashboard-header">

        <div className="dashboard-page">
          <p className="dashboard-label">
            RURALBIZ AI
          </p>

          <h1>
            Welcome to your Dashboard 👋
          </h1>

          <p>
            Get personalized guidance for your business.
          </p>
        </div>

      </div>


      {/* Dashboard Cards */}

      <div className="dashboard-grid">

        {/* Business Advisor */}

        <Link
          to="/business-form"
          className="dashboard-card"
        >

          <div className="dashboard-icon">
            🤖
          </div>

          <h2>
            Business Advisor
          </h2>

          <p>
            Find business ideas based on your skills,
            location and available resources.
          </p>

          <span>
            Get Recommendation →
          </span>

        </Link>


        {/* Financial Planning */}

        <Link
          to="/financial-plan"
          className="dashboard-card"
        >

          <div className="dashboard-icon">
            💰
          </div>

          <h2>
            Financial Planning
          </h2>

          <p>
            Understand investment, funding and
            expected business income.
          </p>

          <span>
            View Financial Plan →
          </span>

        </Link>


        {/* Government Schemes */}

        <Link
          to="/government-schemes"
          className="dashboard-card"
        >

          <div className="dashboard-icon">
            🏛️
          </div>

          <h2>
            Government Schemes
          </h2>

          <p>
            Explore government support and credit
            schemes that may be relevant to your business.
          </p>

          <span>
            Explore Schemes →
          </span>

        </Link>

      </div>


      {/* Quick Start */}

      <div className="quick-start">

        <div>

          <h2>
            Ready to start?
          </h2>

          <p>
            Tell us about yourself and your business
            interests to receive personalized guidance.
          </p>

        </div>

        <Link
          to="/business-form"
          className="primary-button"
        >
          Start Business Assessment
        </Link>

      </div>
      <div className="profile-link-container">

  <Link
    to="/profile"
    className="profile-dashboard-link"
  >
    👤 View My Profile →
  </Link>

</div>
      <div className="dashboard-page"></div>
       <h1>Welcome to RuralBiz AI</h1>

      {/* dashboard content */}
    </div>
  );
}

export default Dashboard;
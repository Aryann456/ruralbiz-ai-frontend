import { Link } from "react-router-dom";
import { useState } from "react";

function Recommendation() {

  const [businessData] = useState(() => {
    const savedData = localStorage.getItem("businessData");

    if (savedData) {
      return JSON.parse(savedData);
    }

    return {};
  });

  return (
    <div className="recommendation-page">

      {/* HEADER */}

      <div className="recommendation-header">

        <p className="dashboard-label">
          AI BUSINESS ANALYSIS
        </p>

        <h1>
          Your Business Recommendations
        </h1>

        <p>
          Based on the information you provided,
          here are some business opportunities to explore.
        </p>

      </div>


      {/* USER SUMMARY */}

      <div className="user-summary">

        <h2>
          Your Assessment
        </h2>

        <div className="summary-grid">

          <div>
            <strong>Name</strong>
            <p>{businessData.name || "Not provided"}</p>
          </div>

          <div>
            <strong>Location</strong>
            <p>{businessData.location || "Not provided"}</p>
          </div>

          <div>
            <strong>Business Interest</strong>
            <p>
              {businessData.businessType || "Not provided"}
            </p>
          </div>

          <div>
            <strong>Available Investment</strong>
            <p>
              ₹{businessData.investment || "0"}
            </p>
          </div>

        </div>

      </div>


      {/* RECOMMENDATIONS */}

      <div className="recommendation-section">

        <h2>
          Recommended Opportunities
        </h2>

        <p className="recommendation-description">
          These are sample recommendations for the
          frontend prototype. The actual AI recommendations
          will come from the backend later.
        </p>


        {/* Recommendation 1 */}

        <div className="recommendation-card">

          <div className="recommendation-card-content">

            <div className="recommendation-icon">
              🥛
            </div>

            <div>

              <h3>
                Dairy Business
              </h3>

              <span className="match">
                High Match
              </span>

              <p>
                A dairy-related business can be suitable
                for areas with access to livestock,
                agricultural resources and local markets.
              </p>

            </div>

          </div>


          <div className="recommendation-details">

            <div>
              <strong>
                Investment
              </strong>

              <p>
                ₹1,50,000 - ₹5,00,000
              </p>
            </div>

            <div>
              <strong>
                Market
              </strong>

              <p>
                Local / Regional
              </p>
            </div>

          </div>


          <Link
            to="/financial-plan"
            className="recommendation-button"
          >
            View Financial Plan →
          </Link>

        </div>


        {/* Recommendation 2 */}

        <div className="recommendation-card">

          <div className="recommendation-card-content">

            <div className="recommendation-icon">
              🌾
            </div>

            <div>

              <h3>
                Food Processing
              </h3>

              <span className="match medium">
                Medium Match
              </span>

              <p>
                Small-scale food processing can create
                value from locally available agricultural
                products.
              </p>

            </div>

          </div>


          <div className="recommendation-details">

            <div>
              <strong>
                Investment
              </strong>

              <p>
                ₹2,00,000 - ₹8,00,000
              </p>
            </div>

            <div>
              <strong>
                Market
              </strong>

              <p>
                Local / Regional
              </p>
            </div>

          </div>


          <Link
            to="/financial-plan"
            className="recommendation-button"
          >
            View Financial Plan →
          </Link>

        </div>


        {/* Recommendation 3 */}

        <div className="recommendation-card">

          <div className="recommendation-card-content">

            <div className="recommendation-icon">
              🧵
            </div>

            <div>

              <h3>
                Handicrafts & Textile
              </h3>

              <span className="match medium">
                Medium Match
              </span>

              <p>
                Handicrafts and textile-related businesses
                can be considered when the entrepreneur has
                relevant skills and access to local resources.
              </p>

            </div>

          </div>


          <div className="recommendation-details">

            <div>
              <strong>
                Investment
              </strong>

              <p>
                ₹50,000 - ₹3,00,000
              </p>
            </div>

            <div>
              <strong>
                Market
              </strong>

              <p>
                Local / Online
              </p>
            </div>

          </div>


          <Link
            to="/financial-plan"
            className="recommendation-button"
          >
            View Financial Plan →
          </Link>

        </div>

      </div>


      {/* BACK BUTTON */}

      <div className="recommendation-footer">

        <Link
          to="/dashboard"
          className="back-dashboard"
        >
          ← Back to Dashboard
        </Link>

      </div>

    </div>
  );
}

export default Recommendation;
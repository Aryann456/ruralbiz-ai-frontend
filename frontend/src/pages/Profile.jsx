import { Link } from "react-router-dom";

function Profile() {

  const savedData = localStorage.getItem("businessData");

  const businessData = savedData
    ? JSON.parse(savedData)
    : {};

  return (
    <div className="profile-page">

      {/* HEADER */}

      <div className="profile-header">

        <p className="dashboard-label">
          MY PROFILE
        </p>

        <h1>
          Your Profile
        </h1>

        <p>
          View the information you have provided for
          your business assessment.
        </p>

      </div>


      {/* PERSONAL INFORMATION */}

      <div className="profile-section">

        <h2>
          Personal Information
        </h2>

        <div className="profile-grid">

          <div className="profile-item">

            <span>
              Full Name
            </span>

            <strong>
              {businessData.name || "Not provided"}
            </strong>

          </div>


          <div className="profile-item">

            <span>
              Location
            </span>

            <strong>
              {businessData.location || "Not provided"}
            </strong>

          </div>

        </div>

      </div>


      {/* BUSINESS INFORMATION */}

      <div className="profile-section">

        <h2>
          Business Information
        </h2>

        <div className="profile-grid">

          <div className="profile-item">

            <span>
              Business Type
            </span>

            <strong>
              {businessData.businessType || "Not provided"}
            </strong>

          </div>


          <div className="profile-item">

            <span>
              Experience
            </span>

            <strong>
              {businessData.experience || "Not provided"}
            </strong>

          </div>


          <div className="profile-item">

            <span>
              Skills
            </span>

            <strong>
              {businessData.skills || "Not provided"}
            </strong>

          </div>

        </div>

      </div>


      {/* FINANCIAL INFORMATION */}

      <div className="profile-section">

        <h2>
          Financial Information
        </h2>

        <div className="profile-grid">

          <div className="profile-item">

            <span>
              Available Investment
            </span>

            <strong>
              ₹{businessData.investment || "0"}
            </strong>

          </div>


          <div className="profile-item">

            <span>
              Funding Required
            </span>

            <strong>
              ₹{businessData.funding || "0"}
            </strong>

          </div>

        </div>

      </div>


      {/* RESOURCES */}

      <div className="profile-section">

        <h2>
          Available Resources
        </h2>

        <div className="profile-grid">

          <div className="profile-item">

            <span>
              Land Available
            </span>

            <strong>
              {businessData.land || "Not provided"}
            </strong>

          </div>


          <div className="profile-item">

            <span>
              Equipment Available
            </span>

            <strong>
              {businessData.equipment || "Not provided"}
            </strong>

          </div>

        </div>

      </div>


      {/* ACTIONS */}

      <div className="profile-actions">

        <Link
          to="/business-form"
          className="primary-button"
        >
          Update Information
        </Link>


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

export default Profile;
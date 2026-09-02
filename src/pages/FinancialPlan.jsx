import { Link } from "react-router-dom";

function FinancialPlan() {

  // Get business information saved from the Business Form
  const savedData = localStorage.getItem("businessData");

  const businessData = savedData
    ? JSON.parse(savedData)
    : {};

  // Convert values into numbers
  const investment = Number(businessData.investment) || 0;
  const funding = Number(businessData.funding) || 0;

  // Total estimated capital
  const totalCapital = investment + funding;

  // Sample estimated expenses
  const equipmentCost = Math.round(totalCapital * 0.35);
  const setupCost = Math.round(totalCapital * 0.20);
  const workingCapital = Math.round(totalCapital * 0.25);
  const otherExpenses = Math.round(totalCapital * 0.20);

  // Sample revenue estimate for prototype
  const estimatedRevenue = Math.round(totalCapital * 0.35);

  // Sample expense estimate
  const estimatedMonthlyExpense = Math.round(
    totalCapital * 0.18
  );

  // Sample profit
  const estimatedProfit =
    estimatedRevenue - estimatedMonthlyExpense;

  return (
    <div className="financial-page">

      {/* HEADER */}

      <div className="financial-header">

        <p className="dashboard-label">
          FINANCIAL PLANNING
        </p>

        <h1>
          Your Financial Plan
        </h1>

        <p>
          A simple financial structure based on
          the information you provided.
        </p>

      </div>


      {/* SUMMARY CARDS */}

      <div className="financial-summary">

        <div className="financial-card">

          <span>
            Your Investment
          </span>

          <h2>
            ₹{investment.toLocaleString("en-IN")}
          </h2>

          <p>
            Available capital
          </p>

        </div>


        <div className="financial-card">

          <span>
            Funding Required
          </span>

          <h2>
            ₹{funding.toLocaleString("en-IN")}
          </h2>

          <p>
            Additional funding
          </p>

        </div>


        <div className="financial-card">

          <span>
            Total Capital
          </span>

          <h2>
            ₹{totalCapital.toLocaleString("en-IN")}
          </h2>

          <p>
            Estimated business capital
          </p>

        </div>

      </div>


      {/* BUSINESS INFORMATION */}

      <div className="financial-section">

        <h2>
          Business Information
        </h2>

        <div className="financial-info-grid">

          <div>
            <span>
              Business Type
            </span>

            <strong>
              {businessData.businessType || "Not provided"}
            </strong>
          </div>


          <div>
            <span>
              Location
            </span>

            <strong>
              {businessData.location || "Not provided"}
            </strong>
          </div>


          <div>
            <span>
              Land Available
            </span>

            <strong>
              {businessData.land || "Not provided"}
            </strong>
          </div>


          <div>
            <span>
              Equipment Available
            </span>

            <strong>
              {businessData.equipment || "Not provided"}
            </strong>
          </div>

        </div>

      </div>


      {/* ESTIMATED EXPENSES */}

      <div className="financial-section">

        <h2>
          Estimated Fund Allocation
        </h2>

        <p className="financial-description">
          This is a sample allocation for the prototype.
          Actual figures will be calculated using the
          backend financial model later.
        </p>


        <div className="expense-list">

          <div className="expense-row">

            <div>
              <strong>
                Equipment & Machinery
              </strong>

              <p>
                Equipment required to operate the business
              </p>
            </div>

            <strong>
              ₹{equipmentCost.toLocaleString("en-IN")}
            </strong>

          </div>


          <div className="expense-row">

            <div>
              <strong>
                Initial Setup
              </strong>

              <p>
                Basic setup and infrastructure
              </p>
            </div>

            <strong>
              ₹{setupCost.toLocaleString("en-IN")}
            </strong>

          </div>


          <div className="expense-row">

            <div>
              <strong>
                Working Capital
              </strong>

              <p>
                Initial operating expenses
              </p>
            </div>

            <strong>
              ₹{workingCapital.toLocaleString("en-IN")}
            </strong>

          </div>


          <div className="expense-row">

            <div>
              <strong>
                Other Expenses
              </strong>

              <p>
                Transportation, marketing and other costs
              </p>
            </div>

            <strong>
              ₹{otherExpenses.toLocaleString("en-IN")}
            </strong>

          </div>

        </div>

      </div>


      {/* PROFIT ESTIMATE */}

      <div className="financial-section">

        <h2>
          Sample Monthly Projection
        </h2>

        <div className="projection-grid">

          <div className="projection-card">

            <span>
              Estimated Revenue
            </span>

            <h3>
              ₹{estimatedRevenue.toLocaleString("en-IN")}
            </h3>

          </div>


          <div className="projection-card">

            <span>
              Estimated Expenses
            </span>

            <h3>
              ₹{estimatedMonthlyExpense.toLocaleString("en-IN")}
            </h3>

          </div>


          <div className="projection-card">

            <span>
              Estimated Balance
            </span>

            <h3>
              ₹{estimatedProfit.toLocaleString("en-IN")}
            </h3>

          </div>

        </div>

      </div>


      {/* ACTIONS */}

      <div className="financial-actions">

        <Link
          to="/government-schemes"
          className="primary-button"
        >
          Explore Government Schemes →
        </Link>

        <Link
          to="/recommendation"
          className="back-dashboard"
        >
          ← Back to Recommendations
        </Link>

      </div>

    </div>
  );
}

export default FinancialPlan;
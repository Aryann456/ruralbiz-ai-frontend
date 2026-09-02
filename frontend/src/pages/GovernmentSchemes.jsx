import { useState } from "react";
import { Link } from "react-router-dom";

function GovernmentSchemes() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const schemes = [
    {
      name: "PMEGP",
      fullName: "Prime Minister's Employment Generation Programme",
      category: "Business",
      description:
        "A credit-linked subsidy programme designed to encourage employment generation through new micro-enterprises.",
      support:
        "Credit-linked subsidy and bank finance",
    },

    {
      name: "MUDRA",
      fullName: "Pradhan Mantri Mudra Yojana",
      category: "Loan",
      description:
        "Provides financial support for eligible micro and small business activities.",
      support:
        "Business loans through eligible lenders",
    },

    {
      name: "PMFME",
      fullName: "PM Formalisation of Micro Food Processing Enterprises",
      category: "Food",
      description:
        "Supports formalisation and upgradation of eligible micro food-processing enterprises.",
      support:
        "Credit-linked support and business assistance",
    },

    {
      name: "Stand-Up India",
      fullName: "Stand-Up India Scheme",
      category: "Business",
      description:
        "Facilitates bank loans for eligible entrepreneurs setting up new enterprises.",
      support:
        "Bank loan support",
    },

    {
      name: "Agriculture Infrastructure Fund",
      fullName: "Agriculture Infrastructure Fund",
      category: "Agriculture",
      description:
        "Supports financing for eligible agriculture infrastructure projects.",
      support:
        "Financing support and interest-related benefits",
    },

    {
      name: "Skill Development",
      fullName: "Skill Development & Entrepreneurship Support",
      category: "Skills",
      description:
        "Provides opportunities for skill development and entrepreneurship training.",
      support:
        "Training and skill development",
    },
  ];


  // Filter schemes
  const filteredSchemes = schemes.filter((scheme) => {

    const matchesSearch =
      scheme.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      scheme.fullName
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      scheme.description
        .toLowerCase()
        .includes(search.toLowerCase());


    const matchesCategory =
      category === "All" ||
      scheme.category === category;


    return matchesSearch && matchesCategory;
  });


  return (
    <div className="schemes-page">

      {/* HEADER */}

      <div className="schemes-header">

        <p className="dashboard-label">
          GOVERNMENT SUPPORT
        </p>

        <h1>
          Government Schemes
        </h1>

        <p>
          Explore schemes and financial support that
          may help you start or grow your business.
        </p>

      </div>


      {/* SEARCH */}

      <div className="scheme-search">

        <input
          type="text"
          placeholder="Search schemes..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />


        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >

          <option value="All">
            All Categories
          </option>

          <option value="Business">
            Business
          </option>

          <option value="Loan">
            Loan
          </option>

          <option value="Agriculture">
            Agriculture
          </option>

          <option value="Food">
            Food
          </option>

          <option value="Skills">
            Skills
          </option>

        </select>

      </div>


      {/* SCHEME COUNT */}

      <p className="scheme-count">
        Showing {filteredSchemes.length} scheme
        {filteredSchemes.length !== 1 ? "s" : ""}
      </p>


      {/* SCHEME CARDS */}

      <div className="schemes-grid">

        {filteredSchemes.map((scheme) => (

          <div
            className="scheme-card"
            key={scheme.name}
          >

            <div className="scheme-card-top">

              <div className="scheme-icon">
                🏛️
              </div>

              <span className="scheme-category">
                {scheme.category}
              </span>

            </div>


            <h2>
              {scheme.name}
            </h2>

            <h3>
              {scheme.fullName}
            </h3>

            <p>
              {scheme.description}
            </p>


            <div className="scheme-support">

              <span>
                Support
              </span>

              <strong>
                {scheme.support}
              </strong>

            </div>


            <button
              className="scheme-button"
              onClick={() =>
                alert(
                  `${scheme.name}\n\n${scheme.fullName}\n\nFor the prototype, detailed eligibility and application information will be connected to the backend later.`
                )
              }
            >
              View Details →
            </button>

          </div>

        ))}

      </div>


      {/* NO RESULTS */}

      {filteredSchemes.length === 0 && (

        <div className="no-schemes">

          <h2>
            No schemes found
          </h2>

          <p>
            Try another search term or category.
          </p>

        </div>

      )}


      {/* FOOTER */}

      <div className="schemes-footer">

        <Link
          to="/dashboard"
          className="back-dashboard"
        >
          ← Back to Dashboard
        </Link>

        <Link
          to="/business-form"
          className="primary-button"
        >
          Update Business Information →
        </Link>

      </div>

    </div>
  );
}

export default GovernmentSchemes;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BusinessForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    businessType: "",
    experience: "",
    skills: "",
    investment: "",
    funding: "",
    land: "",
    equipment: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    console.log("Business Information:", formData);

    // Save temporarily in browser
    localStorage.setItem(
      "businessData",
      JSON.stringify(formData)
    );

    // Move to recommendation page
    navigate("/recommendation");
  }

  return (
    <div className="form-page">

      <div className="form-container">

        <div className="form-heading">

          <p className="dashboard-label">
            BUSINESS ASSESSMENT
          </p>

          <h1>
            Tell Us About Your Business
          </h1>

          <p>
            Provide some information about yourself,
            your resources and your business interests.
          </p>

        </div>


        <form
          className="business-form"
          onSubmit={handleSubmit}
        >

          {/* PERSONAL INFORMATION */}

          <div className="form-section">

            <h2>
              Personal Information
            </h2>

            <div className="form-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>


            <div className="form-group">

              <label>
                Location
              </label>

              <input
                type="text"
                name="location"
                placeholder="Village / Town / District"
                value={formData.location}
                onChange={handleChange}
                required
              />

            </div>

          </div>


          {/* BUSINESS INFORMATION */}

          <div className="form-section">

            <h2>
              Business Information
            </h2>


            <div className="form-group">

              <label>
                What type of business are you interested in?
              </label>

              <select
                name="businessType"
                value={formData.businessType}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select a business type
                </option>

                <option value="Agriculture">
                  Agriculture
                </option>

                <option value="Dairy">
                  Dairy
                </option>

                <option value="Food Processing">
                  Food Processing
                </option>

                <option value="Handicrafts">
                  Handicrafts
                </option>

                <option value="Retail">
                  Retail
                </option>

                <option value="Services">
                  Services
                </option>

                <option value="Manufacturing">
                  Small Manufacturing
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>


            <div className="form-group">

              <label>
                Previous Experience
              </label>

              <textarea
                name="experience"
                placeholder="Describe your previous business or work experience"
                value={formData.experience}
                onChange={handleChange}
                rows="4"
              />

            </div>


            <div className="form-group">

              <label>
                Your Skills
              </label>

              <textarea
                name="skills"
                placeholder="Example: farming, cooking, tailoring, repairing..."
                value={formData.skills}
                onChange={handleChange}
                rows="4"
                required
              />

            </div>

          </div>


          {/* FINANCIAL INFORMATION */}

          <div className="form-section">

            <h2>
              Financial Information
            </h2>


            <div className="form-group">

              <label>
                Available Investment (₹)
              </label>

              <input
                type="number"
                name="investment"
                placeholder="Example: 100000"
                value={formData.investment}
                onChange={handleChange}
                min="0"
                required
              />

            </div>


            <div className="form-group">

              <label>
                Additional Funding Required (₹)
              </label>

              <input
                type="number"
                name="funding"
                placeholder="Example: 200000"
                value={formData.funding}
                onChange={handleChange}
                min="0"
                required
              />

            </div>

          </div>


          {/* RESOURCES */}

          <div className="form-section">

            <h2>
              Available Resources
            </h2>


            <div className="form-group">

              <label>
                Do you have land available?
              </label>

              <select
                name="land"
                value={formData.land}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select an option
                </option>

                <option value="Yes">
                  Yes
                </option>

                <option value="No">
                  No
                </option>

              </select>

            </div>


            <div className="form-group">

              <label>
                Do you already have equipment?
              </label>

              <select
                name="equipment"
                value={formData.equipment}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select an option
                </option>

                <option value="Yes">
                  Yes
                </option>

                <option value="No">
                  No
                </option>

              </select>

            </div>

          </div>


          {/* SUBMIT */}

          <button
            type="submit"
            className="form-submit"
          >
            Analyze My Business →
          </button>

        </form>

      </div>

    </div>
  );
}

export default BusinessForm;
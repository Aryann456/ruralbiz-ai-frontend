import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleRegister(event) {
    event.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Temporary frontend registration
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  }

  return (
    <div className="register-page">

      {/* LEFT SIDE */}

      <div className="register-info">

        <div className="register-logo">
          🌱 RuralBiz AI
        </div>

        <div className="register-info-content">

          <p className="register-label">
            START YOUR JOURNEY
          </p>

          <h1>
            Build your
            <br />
            business
            <br />
            <span>with confidence.</span>
          </h1>

          <p className="register-description">
            RuralBiz AI brings business ideas, financial
            guidance and government support together
            in one simple platform.
          </p>


          <div className="register-benefits">

            <div className="benefit">
              <span>✓</span>
              <p>Discover suitable business opportunities</p>
            </div>

            <div className="benefit">
              <span>✓</span>
              <p>Create a practical financial plan</p>
            </div>

            <div className="benefit">
              <span>✓</span>
              <p>Explore government schemes</p>
            </div>

          </div>

        </div>


        <div className="register-decoration">
          🌾
        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="register-form-area">

        <div className="register-form-container">

          <p className="register-form-label">
            CREATE ACCOUNT
          </p>

          <h2>
            Start your journey
          </h2>

          <p className="register-subtitle">
            Create an account to get personalized
            business guidance.
          </p>


          <form onSubmit={handleRegister}>

            {/* NAME */}

            <div className="register-field">

              <label>
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
              />

            </div>


            {/* EMAIL */}

            <div className="register-field">

              <label>
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
              />

            </div>


            {/* PASSWORD */}

            <div className="register-field">

              <label>
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />

            </div>


            {/* CONFIRM PASSWORD */}

            <div className="register-field">

              <label>
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
              />

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              className="register-submit"
            >
              Create Account →
            </button>

          </form>


          {/* LOGIN */}

          <div className="register-login">

            <span>
              Already have an account?
            </span>

            <Link to="/login">
              Sign in
            </Link>

          </div>


          <Link
            to="/"
            className="register-home-link"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;
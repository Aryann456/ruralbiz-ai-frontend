import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event) {

    event.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    // Temporary login
    // Backend authentication will be connected later.

    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  }


  return (

    <div className="login-page">

      {/* LEFT SIDE */}

      <div className="login-visual">

        <div className="login-brand">
          🌱 RuralBiz AI
        </div>


        <div className="login-message">

          <span>
            YOUR BUSINESS JOURNEY
          </span>

          <h1>
            Your idea
            <br />
            deserves a
            <br />
            <strong>chance.</strong>
          </h1>

          <p>
            Get personalized business guidance,
            financial planning and access to
            government support.
          </p>

        </div>


        <div className="login-decoration">

          <div className="login-circle circle-one"></div>

          <div className="login-circle circle-two"></div>

          <div className="login-leaf">
            🌿
          </div>

        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="login-form-area">

        <div className="login-form-container">

          <div className="mobile-login-brand">
            🌱 RuralBiz AI
          </div>


          <p className="form-label">
            WELCOME BACK
          </p>

          <h2>
            Sign in to your account
          </h2>

          <p className="login-subtitle">
            Continue your business journey with RuralBiz AI.
          </p>


          <form onSubmit={handleLogin}>

            {/* EMAIL */}

            <div className="login-field">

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

            <div className="login-field">

              <div className="password-label">

                <label>
                  Password
                </label>

                <span>
                  Forgot password?
                </span>

              </div>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-submit"
            >
              Sign In →
            </button>

          </form>


          {/* REGISTER */}

          <div className="login-register">

            <span>
              Don't have an account?
            </span>

            <Link to="/register">
              Create one
            </Link>

          </div>


          <Link
            to="/"
            className="login-home-link"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>

  );
}

export default Login;
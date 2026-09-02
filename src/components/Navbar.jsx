import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        RuralBiz AI
      </Link>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <a href="#features">
          Features
        </a>

        <a href="#how-it-works">
          How It Works
        </a>

        <Link to="/login" className="login-btn">
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;
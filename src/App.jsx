import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import BusinessForm from "./pages/BusinessForm";
import Recommendation from "./pages/Recommendation";
import FinancialPlan from "./pages/FinancialPlan";
import GovernmentSchemes from "./pages/GovernmentSchemes";
import Profile from "./pages/Profile";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/business-form"
          element={<BusinessForm />}
        />

        <Route
          path="/recommendation"
          element={<Recommendation />}
        />

        <Route
          path="/financial-plan"
          element={<FinancialPlan />}
        />

        <Route
          path="/government-schemes"
          element={<GovernmentSchemes />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>
    </>
  );
}

export default App;
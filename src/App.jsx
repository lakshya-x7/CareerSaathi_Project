
import ThemeToggle from "./components/ThemeToggle";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Home from "./Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Assessment from "./pages/Assessment";
import CareerDNA from "./pages/CareerDNA";
import Careers from "./pages/Careers";
import Roadmap from "./pages/Roadmap";
import CareerDetails from "./pages/CareerDetails";
import MyProfile from "./pages/MyProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyEmail from "./pages/VerifyEmail";

function App() {
  return (
    <BrowserRouter>

      {/* Global Theme Toggle */}

      <div className="global-theme-toggle">
        <ThemeToggle />
      </div>

      <Routes>

        {/* PUBLIC ROUTES */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/careers" element={<Careers />} />

        <Route
          path="/career-detail/:careerName"
          element={<CareerDetails />}
        />

        {/* PROTECTED DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* PROTECTED ASSESSMENT */}

        <Route
          path="/assessment"
          element={
            <ProtectedRoute>
              <Assessment />
            </ProtectedRoute>
          }
        />

        {/* PROTECTED CAREER DNA */}

        <Route
          path="/career-dna"
          element={
            <ProtectedRoute>
              <CareerDNA />
            </ProtectedRoute>
          }
        />

        {/* PROTECTED ROADMAP */}

        <Route
          path="/roadmap"
          element={
            <ProtectedRoute>
              <Roadmap />
            </ProtectedRoute>
          }
        />

        {/* PROTECTED PROFILE */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* PROTECTED MY PROFILE */}

        <Route
          path="/my-profile"
          element={
            <ProtectedRoute>
              <MyProfile />
            </ProtectedRoute>
          }
        />

        {/* INVALID URL */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/verify-email" element={<VerifyEmail />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

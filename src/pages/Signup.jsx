import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signup, loginWithGoogle } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(null);

  const loading = pending !== null;

  async function handleSignup(method) {
    if (loading) return;

    setError("");
    const name = fullName.trim();

    if (method === "email") {
      if (!name) {
        setError("Please enter your full name.");
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
    }

    setPending(method);

    try {
      const result =
        method === "google"
          ? await loginWithGoogle()
          : await signup(email.trim(), password, name);

      // Direct signup opens Profile. Signup from a private page returns there.
      const from = location.state?.from || "/profile";

      if (result.user.emailVerified) {
        navigate(from, { replace: true });
      } else {
        navigate("/verify-email", { replace: true, state: { from } });
      }
    } catch (err) {
      switch (err.code) {
        case "auth/email-already-in-use":
          setError("This email is already registered. Please log in.");
          break;
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;
        case "auth/weak-password":
        case "auth/password-does-not-meet-requirements":
          setError("Choose a stronger password and try again.");
          break;
        case "auth/too-many-requests":
          setError("Too many attempts. Please try again later.");
          break;
        case "auth/popup-closed-by-user":
        case "auth/cancelled-popup-request":
          break;
        case "auth/popup-blocked":
          setError("Allow pop-ups for CareerSaathi, then try Google again.");
          break;
        case "auth/network-request-failed":
          setError("Check your connection. If your account was created, log in to continue.");
          break;
        case "permission-denied":
          setError("Your account was created, but CareerSaathi could not save your profile.");
          break;
        default:
          setError("Account setup could not finish. If your account already exists, log in to continue.");
      }
    } finally {
      setPending(null);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    handleSignup("email");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          ✦ Career<span>Saathi</span>
        </div>

        <div className="auth-heading">
          <h1>Start your journey 🚀</h1>
          <p>Create your CareerSaathi account.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="signup-name">Full name</label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />

          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            aria-describedby="signup-password-hint"
            required
          />

          <small id="signup-password-hint">
            Use at least 6 characters. A longer, unique password is better.
          </small>

          <button
            type="button"
            aria-controls="signup-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide password" : "Show password"}
          </button>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button className="auth-submit" type="submit" disabled={loading}>
            {pending === "email" ? "Creating account…" : "Create Account →"}
          </button>

          <button
            type="button"
            className="back-home"
            disabled={loading}
            onClick={() => handleSignup("google")}
          >
            {pending === "google" ? "Connecting to Google…" : "Sign up with Google"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/login" state={location.state}>
            Login
          </Link>
        </p>

        <button
          type="button"
          className="back-home"
          onClick={() => navigate("/")}
        >
          ← Back to CareerSaathi
        </button>
      </div>
    </div>
  );
}

export default Signup;
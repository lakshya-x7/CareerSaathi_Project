import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginWithGoogle } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(null);

  const loading = pending !== null;

  async function handleLogin(method) {
    if (loading) return;

    setError("");
    setPending(method);

    try {
      const result =
        method === "google"
          ? await loginWithGoogle(rememberMe)
          : await login(email.trim(), password, rememberMe);

      const from = location.state?.from || "/dashboard";

      if (result.user.emailVerified) {
        navigate(from, { replace: true });
      } else {
        navigate("/verify-email", { replace: true, state: { from } });
      }
    } catch (err) {
      switch (err.code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          setError("Incorrect email or password.");
          break;
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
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
          setError("Check your internet connection and try again.");
          break;
        case "permission-denied":
          setError("You signed in, but CareerSaathi could not access your profile.");
          break;
        default:
          setError("Unable to complete login. Please try again.");
      }
    } finally {
      setPending(null);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    handleLogin("email");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          ✦ Career<span>Saathi</span>
        </div>

        <div className="auth-heading">
          <h1>Welcome back 👋</h1>
          <p>Continue your career journey with Saathi.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button
            type="button"
            aria-controls="login-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide password" : "Show password"}
          </button>

          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              style={{ width: "auto" }}
            />{" "}
            Remember me
          </label>

          <Link to="/forgot-password">Forgot password?</Link>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button className="auth-submit" type="submit" disabled={loading}>
            {pending === "email" ? "Logging in…" : "Login →"}
          </button>

          <button
            type="button"
            className="back-home"
            disabled={loading}
            onClick={() => handleLogin("google")}
          >
            {pending === "google" ? "Connecting to Google…" : "Continue with Google"}
          </button>
        </form>

        <p className="auth-switch">
          Don’t have an account?{" "}
          <Link to="/signup" state={location.state}>
            Create one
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

export default Login;
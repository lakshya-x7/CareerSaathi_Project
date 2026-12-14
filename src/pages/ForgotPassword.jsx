import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;

    const confirmation =
      "If an account exists for this email, check your inbox and spam folder.";

    setBusy(true);
    setMessage("");

    try {
      await resetPassword(email.trim());
      setMessage(confirmation);
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        setMessage(confirmation);
      } else if (error.code === "auth/too-many-requests") {
        setMessage("Too many attempts. Please try again later.");
      } else {
        setMessage("Could not request a reset. Check your email and try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Forgot your password?</h1>
      <p>Enter the email you use for CareerSaathi.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="reset-email">Email address</label>
        <input
          id="reset-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <button type="submit" disabled={busy}>
          {busy ? "Sending…" : "Send reset link"}
        </button>
      </form>

      <p role="status">{message}</p>
      <Link to="/login">Back to login</Link>
    </main>
  );
}
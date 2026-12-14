import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function VerifyEmail() {
  const { user, emailVerified, refreshUser, resendVerification } = useAuth();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  if (!user) {
    return <Navigate to="/login" state={location.state} replace />;
  }

  if (emailVerified) {
    return <Navigate to={location.state?.from || "/dashboard"} replace />;
  }

  async function handleAction(action) {
    if (busy) return;
    setBusy(true);
    setMessage("");

    try {
      if (action === "resend") {
        await resendVerification();
        setMessage("Verification email sent. Check your inbox and spam folder.");
      } else if (!(await refreshUser())) {
        setMessage("Open the link in your email, then check again here.");
      }
    } catch (error) {
      setMessage(
        error.code === "auth/too-many-requests"
          ? "Too many attempts. Please wait before trying again."
          : "Could not complete the request. Check your connection and try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Verify your email</h1>
      <p>Open the verification link sent to <strong>{user.email}</strong>.</p>

      <button disabled={busy} onClick={() => handleAction("check")}>
        I’ve verified my email
      </button>
      <button disabled={busy} onClick={() => handleAction("resend")}>
        Resend verification email
      </button>

      <p role="status">{message}</p>
    </main>
  );
}
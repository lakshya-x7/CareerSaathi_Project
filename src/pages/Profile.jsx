import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { auth, db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

const educationOptions = [
  "Class 10",
  "Class 12",
  "Diploma",
  "Undergraduate",
  "Postgraduate",
  "PhD",
  "Other",
];

const selectionGroups = [
  {
    field: "interests",
    label: "What are you interested in?",
    options: [
      "Technology",
      "Healthcare",
      "Science",
      "Business",
      "Design",
      "Finance",
      "Government",
      "Research",
    ],
  },
  {
    field: "skills",
    label: "What are your strengths?",
    options: [
      "Problem Solving",
      "Communication",
      "Programming",
      "Creativity",
      "Leadership",
      "Analytical Thinking",
    ],
  },
];

function Profile() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <p role="status">Checking your account…</p>;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return <ProfileForm key={currentUser.uid} user={currentUser} />;
}

function ProfileForm({ user }) {
  const navigate = useNavigate();
  const { uid, displayName } = user;

  const [profile, setProfile] = useState(null);
  const [locationEdited, setLocationEdited] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const userRef = doc(db, "users", uid);
        const snapshot = await getDoc(userRef);

        if (!active) return;

        const data = snapshot.data() || {};
        const city = data.city || "";
        const country = data.country || "";

        setProfile({
          name: data.name || displayName || "",
          education: data.education || "",
          city,
          country,
          previousLocation: !city && !country ? data.location || "" : "",
          interests: Array.isArray(data.interests) ? data.interests : [],
          skills: Array.isArray(data.skills) ? data.skills : [],
        });

        setLocationEdited(false);
      } catch (error) {
        if (!active) return;

        setLoadError(
          error.code === "permission-denied"
            ? "Your account could not access this profile."
            : "Could not load your profile. Check your connection and try again."
        );
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [uid, displayName, loadAttempt]);

  function retryLoad() {
    setLoadError("");
    setLoadAttempt((previous) => previous + 1);
  }

  function updateField(field, value) {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (field === "city" || field === "country") {
      setLocationEdited(true);
    }

    setSaveError("");
  }

  function toggleItem(field, item) {
    setProfile((previous) => {
      const selected = previous[field];

      return {
        ...previous,
        [field]: selected.includes(item)
          ? selected.filter((value) => value !== item)
          : [...selected, item],
      };
    });
  }

  async function saveProfile(event) {
    event.preventDefault();

    if (saving || !profile || auth.currentUser?.uid !== uid) return;

    const name = profile.name.trim();

    if (!name) {
      setSaveError("Please enter your name.");
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      const changes = {
        uid,
        email: user.email || "",
        name,
        education: profile.education,
        interests: profile.interests,
        skills: profile.skills,
        updatedAt: serverTimestamp(),
      };

      // Preserve an older free-text address when only other fields change.
      if (locationEdited) {
        const city = profile.city.trim();
        const country = profile.country.trim();

        changes.city = city;
        changes.country = country;
        changes.location = [city, country].filter(Boolean).join(", ");
      }

      await setDoc(doc(db, "users", uid), changes, { merge: true });

      if (auth.currentUser?.uid === uid) {
        navigate("/dashboard");
      }
    } catch (error) {
      setSaveError(
        error.code === "permission-denied"
          ? "Your account does not have permission to save this profile."
          : "Could not save your profile. Your edits are still here. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-logo">
            ✦ Career<span>Saathi</span>
          </div>

          <div>
            <div className="progress-text">Profile Setup</div>
            <div className="progress-bar">
              <div></div>
            </div>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-title">
            <div className="profile-icon" aria-hidden="true">
              👤
            </div>

            <div>
              <h1>Tell us about yourself</h1>
              <p>This helps Saathi understand your career preferences.</p>
            </div>
          </div>

          {loadError && (
            <div>
              <p className="auth-error" role="alert">
                {loadError}
              </p>

              <button
                type="button"
                className="profile-submit"
                onClick={retryLoad}
              >
                Try again
              </button>
            </div>
          )}

          {!loadError && !profile && (
            <p role="status">Loading your profile…</p>
          )}

          {profile && !loadError && (
            <form className="profile-form" onSubmit={saveProfile}>
              <div className="input-group">
                <label htmlFor="profile-name">Your name</label>
                <input
                  id="profile-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={profile.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  disabled={saving}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="profile-email">Account email</label>
                <input
                  id="profile-email"
                  type="email"
                  value={user.email || ""}
                  readOnly
                />
              </div>

              <div className="input-group">
                <label htmlFor="profile-education">Current education</label>
                <select
                  id="profile-education"
                  value={profile.education}
                  onChange={(event) =>
                    updateField("education", event.target.value)
                  }
                  disabled={saving}
                >
                  <option value="">Select your education</option>
                  {educationOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {profile.previousLocation && !locationEdited && (
                <p>
                  Previously saved location: <strong>{profile.previousLocation}</strong>
                </p>
              )}

              <div className="input-group">
                <label htmlFor="profile-city">City</label>
                <input
                  id="profile-city"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="e.g. Roorkee"
                  value={profile.city}
                  onChange={(event) => updateField("city", event.target.value)}
                  disabled={saving}
                />
              </div>

              <div className="input-group">
                <label htmlFor="profile-country">Country</label>
                <input
                  id="profile-country"
                  type="text"
                  autoComplete="country-name"
                  placeholder="e.g. India"
                  value={profile.country}
                  onChange={(event) =>
                    updateField("country", event.target.value)
                  }
                  disabled={saving}
                />
              </div>

              {selectionGroups.map(({ field, label, options }) => (
                <div
                  key={field}
                  className="selection-group"
                  role="group"
                  aria-labelledby={`profile-${field}`}
                >
                  <label id={`profile-${field}`}>{label}</label>

                  <div className="selection-grid">
                    {options.map((item) => {
                      const selected = profile[field].includes(item);

                      return (
                        <button
                          key={item}
                          type="button"
                          className={selected ? "selection active" : "selection"}
                          aria-pressed={selected}
                          onClick={() => toggleItem(field, item)}
                          disabled={saving}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {saveError && (
                <div className="auth-error" role="alert">
                  {saveError}
                </div>
              )}

              <button
                type="submit"
                className="profile-submit"
                disabled={saving}
              >
                {saving ? "Saving profile…" : "Save Profile & Continue →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
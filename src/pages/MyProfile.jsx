import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import "./MyProfile.css";
import AvatarPicker from "../components/AvatarPicker";

const defaultProfile = {
    name: "",
    avatarId: "student-boy",
    username: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bio: "",

    location: "",
    country: "",
    city: "",
    timezone: "",

    education: "",
    institution: "",
    course: "",
    specialization: "",
    studyYear: "",
    graduationYear: "",
    cgpa: "",

    interests: [],
    skills: [],
    technicalSkills: [],
    strengths: [],
    learningStyle: "",

    dreamCareer: "",
    preferredIndustry: "",
    workPreference: "",
    careerGoal: "",
    targetRole: "",
    targetCompany: "",

    shortTermGoal: "",
    longTermGoal: "",
    weeklyLearningHours: "",

    certifications: "",
    achievements: "",
    projects: "",
    languages: "",

    github: "",
    linkedin: "",
    portfolio: "",

    resumeUrl: "",

    publicProfile: false,
    showEmail: false,
    showPhone: false,
  };

function MyProfile() {
  const { currentUser, loading } = useAuth();
  if (loading) return <p role="status">Checking your account…</p>;
  if (!currentUser) return <Navigate to="/login" replace />;
  return <MyProfileForm key={currentUser.uid} currentUser={currentUser} />;
}

function MyProfileForm({ currentUser }) {
  const navigate = useNavigate();
  const baseline = useRef(null);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [, setPhotoPreview] = useState("");
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const [profile, setProfile] = useState(defaultProfile);

  const interests = [
    "Technology",
    "Healthcare",
    "Science",
    "Business",
    "Design",
    "Finance",
    "Government",
    "Research",
  ];

  const skills = [
    "Problem Solving",
    "Communication",
    "Programming",
    "Creativity",
    "Leadership",
    "Analytical Thinking",
    "Teamwork",
    "Critical Thinking",
  ];

  const technicalSkills = [
    "Python",
    "C++",
    "Java",
    "JavaScript",
    "HTML/CSS",
    "SQL",
    "Data Analysis",
    "AI/ML",
    "Cybersecurity",
    "Cloud",
  ];

  // =========================================================
  // LOAD PROFILE
  // =========================================================

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      try {
        const snapshot = await getDoc(doc(db, "users", currentUser.uid));
        if (!active) return;
        const data = snapshot.data() || {};
        const loaded = {
          ...defaultProfile,
          ...data,
          city: data.city || "",
          country: data.country || "",
          email: currentUser.email || data.email || "",
          name: data.name || currentUser.displayName || "",
        };
        baseline.current = loaded;
        setProfile(loaded);
      } catch (err) {
        if (active) setLoadError("Unable to load your profile (" + err.code + ").");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProfile();
    return () => { active = false; };
  }, [currentUser, attempt]);

  // =========================================================
  // FIELD HELPERS
  // =========================================================

  const updateField = (field, value) => {
    setProfile((previous) => {
      const next = { ...previous, [field]: value };
      if (field === "city" || field === "country") {
        next.location = [next.city.trim(), next.country.trim()].filter(Boolean).join(", ");
      }
      return next;
    });

    setMessage("");
  };

  const toggleItem = (field, item) => {
    setProfile((previous) => {
      const current = previous[field] || [];

      return {
        ...previous,
        [field]: current.includes(item)
          ? current.filter((value) => value !== item)
          : [...current, item],
      };
    });

    setMessage("");
  };

  // =========================================================
  // PROFILE COMPLETION
  // =========================================================

  const completionData = useMemo(() => {
    const sections = [
      {
        key: "personal",
        label: "Personal Information",
        fields: [
          profile.name,
          profile.username,
          profile.bio,
        ],
      },
      {
        key: "location",
        label: "Location",
        fields: [
          profile.location,
          profile.country,
          profile.city,
          profile.timezone,
        ],
      },
      {
        key: "education",
        label: "Education",
        fields: [
          profile.education,
          profile.institution,
          profile.course,
          profile.specialization,
          profile.studyYear,
          profile.graduationYear,
          profile.cgpa,
        ],
      },
      {
        key: "interests",
        label: "Interests",
        fields: [
          profile.interests?.length > 0,
        ],
      },
      {
        key: "skills",
        label: "Skills & Strengths",
        fields: [
          profile.skills?.length > 0,
          profile.technicalSkills?.length > 0,
          profile.learningStyle,
        ],
      },
      {
        key: "career",
        label: "Career Preferences",
        fields: [
          profile.dreamCareer,
          profile.preferredIndustry,
          profile.workPreference,
          profile.careerGoal,
          profile.targetRole,
        ],
      },
      {
        key: "goals",
        label: "Goals & Planning",
        fields: [
          profile.weeklyLearningHours,
          profile.shortTermGoal,
          profile.longTermGoal,
        ],
      },
      {
        key: "experience",
        label: "Achievements & Experience",
        fields: [
          profile.certifications,
          profile.achievements,
          profile.projects,
        ],
      },
      {
        key: "languages",
        label: "Languages",
        fields: [profile.languages],
      },
      {
        key: "social",
        label: "Portfolio & Social",
        fields: [
          profile.github,
          profile.linkedin,
          profile.portfolio,
        ],
      },
    ];

    const isCompleted = (field) => {
      if (typeof field === "boolean") {
        return field;
      }

      return String(field || "").trim().length > 0;
    };

    const completed = sections.filter((section) =>
      section.fields.some(isCompleted)
    );

    const missing = sections.filter(
      (section) => !section.fields.some(isCompleted)
    );

    const percentage = Math.round(
      (completed.length / sections.length) * 100
    );

    return {
      percentage,
      completed,
      missing,
      total: sections.length,
    };
  }, [profile]);

  // =========================================================
  // PHOTO
  // =========================================================

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Profile photo must be smaller than 5 MB.");
      return;
    }

    setError("");
    setMessage("");

    const previewUrl = URL.createObjectURL(file);

    setPhotoPreview(previewUrl);
  };

  // =========================================================
  // SAVE
  // =========================================================

  const saveProfile = async () => {
    if (saving || !baseline.current || auth.currentUser?.uid !== currentUser.uid) return;

    if (!profile.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const userRef = doc(db, "users", currentUser.uid);

      const changes = {
        uid: currentUser.uid,
        email: currentUser.email || profile.email,
        updatedAt: serverTimestamp(),
      };
      for (const field of Object.keys(defaultProfile)) {
        if (profile[field] !== baseline.current[field]) {
          changes[field] = profile[field];
        }
      }
      if ("city" in changes || "country" in changes || "location" in changes) {
        changes.city = profile.city.trim();
        changes.country = profile.country.trim();
        changes.location = [changes.city, changes.country].filter(Boolean).join(", ");
      }
      await setDoc(userRef, changes, { merge: true });
      baseline.current = profile;

      setMessage("Profile updated successfully! ✓");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("Profile save error:", err);
      setError("Unable to save your profile.");
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loadError) {
    return (
      <div className="my-profile-loading">
        <p role="alert">{loadError}</p>
        <button type="button" onClick={() => {
          setLoadError("");
          setLoading(true);
          setAttempt((n) => n + 1);
        }}>Try again</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="my-profile-loading">
        <div className="profile-loader">
          <div className="loader-orbit"></div>
          <div className="loader-core">CS</div>
        </div>

        <h3>Loading your career profile</h3>
        <p>Preparing your CareerSaathi workspace...</p>
      </div>
    );
  }

  // =========================================================
  // MAIN UI
  // =========================================================

  return (
    <div className="my-profile-page">

      <div className="profile-bg-orb profile-bg-orb-one"></div>
      <div className="profile-bg-orb profile-bg-orb-two"></div>

      <div className="my-profile-container">

        {/* =====================================================
            TOP NAV
        ===================================================== */}

        <header className="my-profile-top">

          <button
            className="profile-back"
            onClick={() => navigate("/dashboard")}
          >
            <span>←</span>
            Dashboard
          </button>

          <div className="profile-top-title">

            <div className="profile-eyebrow">
              CAREERSAATHI ACCOUNT
            </div>

            <h1>My Profile</h1>

            <p>
              Build your digital career identity and help Saathi
              understand your goals.
            </p>

          </div>

          <div className="profile-top-badge">
            <span className="badge-dot"></span>
            Profile Active
          </div>

        </header>


        {/* =====================================================
            PROFILE HERO
        ===================================================== */}

        <section className="profile-hero">

          <div className="profile-hero-glow"></div>

          <div className="profile-photo-section">

            <div className="profile-photo-wrapper">

              <div className="profile-photo-ring">

                <div className="profile-photo avatar-profile-photo">
  <img
    src={`/avatars/${profile.avatarId || "student-boy"}.png`}
    alt="CareerSaathi Avatar"
  />
</div>

              </div>

              <div className="photo-status-dot"></div>

            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              hidden
            />

            <button
  className="change-photo-btn"
  type="button"
  onClick={() => setShowAvatarPicker(true)}
>
  ✨ Change Avatar
</button>

            <small>
              JPG, PNG or WEBP · Max 5 MB
            </small>

          </div>


          <div className="profile-identity">

            <div className="identity-label">
              YOUR CAREER IDENTITY
            </div>

            <h2>
              {profile.name || "Your Name"}
            </h2>

            <p className="identity-career">
              {profile.dreamCareer ||
                profile.targetRole ||
                "Career Explorer"}
            </p>

            <div className="identity-meta">

              <span>
                📍{" "}
                {[profile.city.trim(), profile.country.trim()].filter(Boolean).join(", ") ||
                  profile.location || "Location not added"}
              </span>

              {profile.course && (
                <span>
                  🎓 {profile.course}
                </span>
              )}

            </div>

          </div>


          <div className="hero-profile-score">

            <div className="score-ring">

              <div className="score-ring-inner">
                <strong>
                  {completionData.percentage}%
                </strong>

                <span>Complete</span>
              </div>

            </div>

            <p>Profile Strength</p>

          </div>

        </section>


        {/* =====================================================
            ALERTS
        ===================================================== */}

        {message && (
          <div className="profile-success">
            <span>✓</span>
            <div>
              <strong>Saved successfully</strong>
              <p>{message}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="profile-error">
            <span>!</span>
            <div>
              <strong>Something needs attention</strong>
              <p>{error}</p>
            </div>
          </div>
        )}


        {/* =====================================================
            PROFILE STRENGTH
        ===================================================== */}

        <section className="profile-completion-card">

          <div className="completion-card-top">

            <div>

              <div className="completion-eyebrow">
                CAREER PROFILE STRENGTH
              </div>

              <h2>
                {completionData.percentage >= 90
                  ? "Your profile is looking excellent! 🚀"
                  : completionData.percentage >= 70
                  ? "Your profile is getting stronger! ✨"
                  : completionData.percentage >= 40
                  ? "Good start — let's build it further."
                  : "Let's build your career profile."}
              </h2>

              <p>
                A complete profile helps CareerSaathi
                personalize your career recommendations,
                roadmap and future AI guidance.
              </p>

            </div>

            <div className="completion-big-score">
              {completionData.percentage}%
            </div>

          </div>


          <div className="completion-progress">

            <div className="completion-progress-track">

              <div
                className="completion-progress-fill"
                style={{
                  width: `${completionData.percentage}%`,
                }}
              />

            </div>

          </div>


          <div className="completion-status-title">

            <span>
              Profile Checklist
            </span>

            <small>
              {completionData.completed.length}/
              {completionData.total} sections completed
            </small>

          </div>


          <div className="completion-items">

            {completionData.completed.map((item) => (
              <div
                key={item.key}
                className="completion-item completed"
              >
                <span>✓</span>
                {item.label}
              </div>
            ))}

            {completionData.missing.map((item) => (
              <div
                key={item.key}
                className="completion-item missing"
              >
                <span>○</span>
                {item.label}
              </div>
            ))}

          </div>


          {completionData.missing.length > 0 && (
            <div className="completion-tip">

              <span>💡</span>

              <div>
                <strong>
                  Recommended next steps
                </strong>

                <p>
                  {completionData.missing
                    .slice(0, 3)
                    .map((item) => item.label)
                    .join(" • ")}
                </p>
              </div>

            </div>
          )}

        </section>


        {/* =====================================================
            PERSONAL INFORMATION
        ===================================================== */}

        <ProfileSection
          icon="👤"
          title="Personal Information"
          description="Basic information that represents you."
        >

          <div className="profile-grid">

            <Field
              label="Full Name"
              value={profile.name}
              onChange={(value) =>
                updateField("name", value)
              }
              placeholder="Your full name"
            />

            <Field
              label="Username"
              value={profile.username}
              onChange={(value) =>
                updateField("username", value)
              }
              placeholder="@username"
            />

            <Field
              label="Email"
              value={profile.email}
              disabled
              onChange={() => {}}
              placeholder="Email"
            />

            <Field
              label="Phone Number"
              value={profile.phone}
              onChange={(value) =>
                updateField("phone", value)
              }
              placeholder="+91 XXXXX XXXXX"
            />

            <Field
              label="Date of Birth"
              type="date"
              value={profile.dateOfBirth}
              onChange={(value) =>
                updateField("dateOfBirth", value)
              }
            />

            <SelectField
              label="Gender"
              value={profile.gender}
              onChange={(value) =>
                updateField("gender", value)
              }
              options={[
                "Male",
                "Female",
                "Non-binary",
                "Prefer not to say",
              ]}
            />

          </div>

          <TextAreaField
            label="About Me"
            value={profile.bio}
            onChange={(value) =>
              updateField("bio", value)
            }
            placeholder="Tell Saathi a little about yourself..."
            rows={4}
          />

        </ProfileSection>


        {/* =====================================================
            LOCATION
        ===================================================== */}

        <ProfileSection
          icon="🌍"
          title="Location"
          description="Useful for location-specific opportunities and recommendations."
        >

          <div className="profile-grid">

            <Field
              label="Country"
              value={profile.country}
              onChange={(value) =>
                updateField("country", value)
              }
              placeholder="India"
            />

            <Field
              label="City"
              value={profile.city}
              onChange={(value) =>
                updateField("city", value)
              }
              placeholder="New Delhi"
            />

            <Field
              label="Time Zone"
              value={profile.timezone}
              onChange={(value) =>
                updateField("timezone", value)
              }
              placeholder="Asia/Kolkata"
            />

          </div>

        </ProfileSection>


        {/* =====================================================
            EDUCATION
        ===================================================== */}

        <ProfileSection
          icon="🎓"
          title="Education"
          description="Help Saathi understand your academic background."
        >

          <div className="profile-grid">

            <SelectField
              label="Current Education"
              value={profile.education}
              onChange={(value) =>
                updateField("education", value)
              }
              options={[
                "Class 10",
                "Class 12",
                "Diploma",
                "Undergraduate",
                "Postgraduate",
                "PhD",
                "Other",
              ]}
            />

            <Field
              label="School / College / University"
              value={profile.institution}
              onChange={(value) =>
                updateField("institution", value)
              }
              placeholder="Institution name"
            />

            <Field
              label="Course / Degree"
              value={profile.course}
              onChange={(value) =>
                updateField("course", value)
              }
              placeholder="B.Tech, B.Pharm, BCA..."
            />

            <Field
              label="Branch / Specialization"
              value={profile.specialization}
              onChange={(value) =>
                updateField("specialization", value)
              }
              placeholder="Computer Science..."
            />

            <Field
              label="Current Year / Semester"
              value={profile.studyYear}
              onChange={(value) =>
                updateField("studyYear", value)
              }
              placeholder="3rd Year / 6th Semester"
            />

            <Field
              label="Expected Graduation"
              value={profile.graduationYear}
              onChange={(value) =>
                updateField("graduationYear", value)
              }
              placeholder="2027"
            />

            <Field
              label="CGPA / Percentage"
              value={profile.cgpa}
              onChange={(value) =>
                updateField("cgpa", value)
              }
              placeholder="8.5 CGPA"
            />

          </div>

        </ProfileSection>


        {/* =====================================================
            INTERESTS
        ===================================================== */}

        <ProfileSection
          icon="💡"
          title="Interests"
          description="Choose the areas you enjoy exploring."
        >

          <TagSelector
            items={interests}
            selected={profile.interests}
            onToggle={(item) =>
              toggleItem("interests", item)
            }
          />

        </ProfileSection>


        {/* =====================================================
            SKILLS
        ===================================================== */}

        <ProfileSection
          icon="🧠"
          title="Skills & Strengths"
          description="Tell Saathi what you're good at."
        >

          <h3 className="sub-heading">
            Core Strengths
          </h3>

          <TagSelector
            items={skills}
            selected={profile.skills}
            onToggle={(item) =>
              toggleItem("skills", item)
            }
          />

          <h3 className="sub-heading">
            Technical Skills
          </h3>

          <TagSelector
            items={technicalSkills}
            selected={profile.technicalSkills}
            onToggle={(item) =>
              toggleItem("technicalSkills", item)
            }
          />

          <div className="profile-grid single-grid">

            <SelectField
              label="Learning Style"
              value={profile.learningStyle}
              onChange={(value) =>
                updateField("learningStyle", value)
              }
              options={[
                "Visual",
                "Reading / Writing",
                "Hands-on",
                "Video Learning",
                "Mixed",
              ]}
            />

          </div>

        </ProfileSection>


        {/* =====================================================
            CAREER PREFERENCES
        ===================================================== */}

        <ProfileSection
          icon="🎯"
          title="Career Preferences"
          description="These preferences help personalize your career recommendations."
        >

          <div className="profile-grid">

            <Field
              label="Dream Career"
              value={profile.dreamCareer}
              onChange={(value) =>
                updateField("dreamCareer", value)
              }
              placeholder="AI Engineer..."
            />

            <Field
              label="Preferred Industry"
              value={profile.preferredIndustry}
              onChange={(value) =>
                updateField(
                  "preferredIndustry",
                  value
                )
              }
              placeholder="Technology, Healthcare..."
            />

            <SelectField
              label="Work Preference"
              value={profile.workPreference}
              onChange={(value) =>
                updateField(
                  "workPreference",
                  value
                )
              }
              options={[
                "Remote",
                "Hybrid",
                "On-site",
                "No Preference",
              ]}
            />

            <Field
              label="Target Role"
              value={profile.targetRole}
              onChange={(value) =>
                updateField("targetRole", value)
              }
              placeholder="Software Developer..."
            />

            <Field
              label="Target Company"
              value={profile.targetCompany}
              onChange={(value) =>
                updateField(
                  "targetCompany",
                  value
                )
              }
              placeholder="Optional"
            />

          </div>

          <TextAreaField
            label="Career Goal"
            value={profile.careerGoal}
            onChange={(value) =>
              updateField("careerGoal", value)
            }
            placeholder="What kind of career do you want to build?"
            rows={4}
          />

        </ProfileSection>


        {/* =====================================================
            GOALS
        ===================================================== */}

        <ProfileSection
          icon="🚀"
          title="Goals & Planning"
          description="Define where you want your career to go."
        >

          <div className="profile-grid single-grid">

            <Field
              label="Weekly Learning Hours"
              value={profile.weeklyLearningHours}
              onChange={(value) =>
                updateField(
                  "weeklyLearningHours",
                  value
                )
              }
              placeholder="e.g. 10"
            />

          </div>

          <TextAreaField
            label="Short-Term Goal"
            value={profile.shortTermGoal}
            onChange={(value) =>
              updateField(
                "shortTermGoal",
                value
              )
            }
            placeholder="What do you want to achieve in the next 3–6 months?"
            rows={3}
          />

          <TextAreaField
            label="Long-Term Goal"
            value={profile.longTermGoal}
            onChange={(value) =>
              updateField(
                "longTermGoal",
                value
              )
            }
            placeholder="Where do you want to be in the next 3–5 years?"
            rows={3}
          />

        </ProfileSection>


        {/* =====================================================
            EXPERIENCE
        ===================================================== */}

        <ProfileSection
          icon="🏆"
          title="Achievements & Experience"
          description="Showcase your learning journey and accomplishments."
        >

          <TextAreaField
            label="Certifications"
            value={profile.certifications}
            onChange={(value) =>
              updateField(
                "certifications",
                value
              )
            }
            placeholder="AWS, Google, Coursera, NPTEL..."
            rows={3}
          />

          <TextAreaField
            label="Achievements / Awards"
            value={profile.achievements}
            onChange={(value) =>
              updateField(
                "achievements",
                value
              )
            }
            placeholder="Hackathons, awards, competitions..."
            rows={3}
          />

          <TextAreaField
            label="Projects"
            value={profile.projects}
            onChange={(value) =>
              updateField("projects", value)
            }
            placeholder="Describe your important projects..."
            rows={4}
          />

        </ProfileSection>


        {/* =====================================================
            LANGUAGES
        ===================================================== */}

        <ProfileSection
          icon="🌐"
          title="Languages"
          description="Languages you can communicate in."
        >

          <TextAreaField
            label="Languages"
            value={profile.languages}
            onChange={(value) =>
              updateField("languages", value)
            }
            placeholder="Hindi — Native, English — Professional..."
            rows={3}
          />

        </ProfileSection>


        {/* =====================================================
            SOCIAL
        ===================================================== */}

        <ProfileSection
          icon="🔗"
          title="Portfolio & Social"
          description="Connect your professional profiles."
        >

          <div className="profile-grid">

            <Field
              label="GitHub"
              value={profile.github}
              onChange={(value) =>
                updateField("github", value)
              }
              placeholder="https://github.com/..."
            />

            <Field
              label="LinkedIn"
              value={profile.linkedin}
              onChange={(value) =>
                updateField("linkedin", value)
              }
              placeholder="https://linkedin.com/in/..."
            />

            <Field
              label="Portfolio"
              value={profile.portfolio}
              onChange={(value) =>
                updateField("portfolio", value)
              }
              placeholder="https://yourwebsite.com"
            />

            <Field
              label="Resume URL"
              value={profile.resumeUrl}
              onChange={(value) =>
                updateField("resumeUrl", value)
              }
              placeholder="Optional"
            />

          </div>

        </ProfileSection>


        {/* =====================================================
            PRIVACY
        ===================================================== */}

        <ProfileSection
          icon="🔐"
          title="Privacy"
          description="Control what information you want to make visible."
        >

          <div className="privacy-options">

            <PrivacyToggle
              checked={profile.publicProfile}
              onChange={(value) =>
                updateField(
                  "publicProfile",
                  value
                )
              }
              title="Make my profile publicly visible"
              description="Allow your career profile to be discovered in the future."
            />

            <PrivacyToggle
              checked={profile.showEmail}
              onChange={(value) =>
                updateField(
                  "showEmail",
                  value
                )
              }
              title="Show my email"
              description="Allow your email to appear on your public profile."
            />

            <PrivacyToggle
              checked={profile.showPhone}
              onChange={(value) =>
                updateField(
                  "showPhone",
                  value
                )
              }
              title="Show my phone number"
              description="Allow your phone number to appear on your public profile."
            />

          </div>

        </ProfileSection>


        {/* =====================================================
            SAVE
        ===================================================== */}

        <div className="profile-save-area">

          <div className="save-info">

            <span className="save-icon">
              ✓
            </span>

            <div>
              <strong>
                Your career profile
              </strong>

              <p>
                Changes are saved securely to your CareerSaathi account.
              </p>
            </div>

          </div>

          <button
            className="save-profile-btn"
            onClick={saveProfile}
            disabled={saving}
          >

            {saving ? (
              <>
                <span className="button-spinner"></span>
                Saving Changes...
              </>
            ) : (
              <>
                Save Profile Changes
                <span>→</span>
              </>
            )}

          </button>

        </div>

      </div>
              {showAvatarPicker && (
          <AvatarPicker
            currentUser={currentUser}
            selectedAvatar={profile.avatarId}
            onClose={() => setShowAvatarPicker(false)}
            onSaved={(avatarId) => {
              setProfile((previous) => ({
                ...previous,
                avatarId,
              }));

              setMessage("Avatar updated successfully! ✓");
            }}
          />
        )}
    </div>
  );
}


// =============================================================
// PROFILE SECTION
// =============================================================

function ProfileSection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="profile-section">

      <div className="section-title">

        <div className="section-icon">
          {icon}
        </div>

        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

      </div>

      {children}

    </section>
  );
}


// =============================================================
// FIELD
// =============================================================

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}) {
  return (
    <label className="profile-field">

      <span>{label}</span>

      <input
        type={type}
        value={value || ""}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) =>
          onChange(e.target.value)
        }
      />

    </label>
  );
}


// =============================================================
// SELECT
// =============================================================

function SelectField({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <label className="profile-field">

      <span>{label}</span>

      <select
        value={value || ""}
        onChange={(e) =>
          onChange(e.target.value)
        }
      >

        <option value="">
          Select
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}

      </select>

    </label>
  );
}


// =============================================================
// TEXT AREA
// =============================================================

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}) {
  return (
    <label className="full-field">

      <span>{label}</span>

      <textarea
        value={value || ""}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder={placeholder}
        rows={rows}
      />

    </label>
  );
}


// =============================================================
// TAG SELECTOR
// =============================================================

function TagSelector({
  items,
  selected,
  onToggle,
}) {
  return (
    <div className="tag-grid">

      {items.map((item) => {

        const active =
          selected?.includes(item);

        return (
          <button
            key={item}
            type="button"
            className={
              active
                ? "profile-tag active"
                : "profile-tag"
            }
            onClick={() =>
              onToggle(item)
            }
          >

            <span>
              {active ? "✓" : "+"}
            </span>

            {item}

          </button>
        );
      })}

    </div>
  );
}


// =============================================================
// PRIVACY TOGGLE
// =============================================================

function PrivacyToggle({
  checked,
  onChange,
  title,
  description,
}) {
  return (
    <label className="privacy-card">

      <div className="privacy-copy">

        <strong>{title}</strong>

        <p>{description}</p>

      </div>

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) =>
          onChange(e.target.checked)
        }
      />

      <span className="privacy-switch">
        <span></span>
      </span>

    </label>
  );
}

export default MyProfile;
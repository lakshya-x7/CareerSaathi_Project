import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

import SaathiAI from "../components/SaathiAI";
import { useAuth } from "../context/AuthContext";

import {
  doc,
  getDoc,
  updateDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

import {
  CAREERS,
  generateRoadmap,
  createRoadmapKey,
} from "../utils/roadmapEngine";

import {
  getPersonalizedCareers,
} from "../utils/careerMatcher";


function Dashboard() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  // =========================================================
  // STATE
  // =========================================================

  const [profile, setProfile] = useState(null);

  const [selectedCareer, setSelectedCareer] =
    useState("Software Developer");

  const [roadmapProgress, setRoadmapProgress] = useState({
    completed: 0,
    total: 30,
    percentage: 0,
  });

  const [careerMatches, setCareerMatches] = useState([]);

  const [loadingProfile, setLoadingProfile] = useState(true);


  // =========================================================
  // LOAD PROFILE
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadProfile = async () => {
      setLoadingProfile(true);

      let mergedProfile = {};

      // -----------------------------------------
      // Local profile
      // -----------------------------------------

      const savedProfile =
        localStorage.getItem("careerSaathiProfile");

      if (savedProfile) {
        try {
          mergedProfile = JSON.parse(savedProfile);
        } catch (error) {
          console.error(
            "Local profile loading error:",
            error
          );
        }
      }

      // -----------------------------------------
      // Firebase profile
      // -----------------------------------------

      if (currentUser) {
        try {
          const userRef = doc(
            db,
            "users",
            currentUser.uid
          );

          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const firebaseProfile = userSnap.data();

            mergedProfile = {
              ...mergedProfile,
              ...firebaseProfile,
            };

            // Keep local cache updated
            localStorage.setItem(
              "careerSaathiProfile",
              JSON.stringify(mergedProfile)
            );
          }
        } catch (error) {
          console.error(
            "Firebase profile loading error:",
            error
          );
        }
      }

      if (!cancelled) {
        setProfile(
          Object.keys(mergedProfile).length > 0
            ? mergedProfile
            : null
        );

        setLoadingProfile(false);
      }
    };

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [currentUser]);


  // =========================================================
  // LOAD SELECTED CAREER
  // =========================================================

  useEffect(() => {
    const savedCareer =
      localStorage.getItem(
        "careerSaathiSelectedCareer"
      );

    if (savedCareer) {
      const exists = CAREERS.some(
        (career) =>
          career.title === savedCareer
      );

      if (exists) {
        setSelectedCareer(savedCareer);
      }
    }
  }, []);


  // =========================================================
  // PROFILE → CAREER MATCHES
  // =========================================================

  useEffect(() => {
    const savedAssessment =
      localStorage.getItem(
        "careerSaathiAssessmentResult"
      );

    let assessmentScores = {};

    if (savedAssessment) {
      try {
        const parsed =
          JSON.parse(savedAssessment);

        assessmentScores =
          parsed?.scores || {};
      } catch (error) {
        console.error(
          "Assessment loading error:",
          error
        );
      }
    }

    try {
      const personalized =
        getPersonalizedCareers(
          CAREERS,
          assessmentScores,
          profile || {}
        );

      const topMatches =
        personalized.slice(0, 3);

      setCareerMatches(topMatches);
    } catch (error) {
      console.error(
        "Career matching error:",
        error
      );

      // Safe fallback
      setCareerMatches(
        CAREERS.slice(0, 3).map(
          (career, index) => ({
            ...career,
            match:
              index === 0
                ? 91
                : index === 1
                ? 87
                : 82,
          })
        )
      );
    }
  }, [profile]);


  // =========================================================
  // LOAD ROADMAP PROGRESS
  // =========================================================

  const loadRoadmapProgress =
    async () => {
      try {
        const career =
          CAREERS.find(
            (item) =>
              item.title === selectedCareer
          ) || CAREERS[0];

        // -----------------------------------------
        // Generate exact roadmap
        // -----------------------------------------

        const roadmap =
          generateRoadmap(career);

        const total =
          roadmap.reduce(
            (sum, phase) =>
              sum + phase.plan.length,
            0
          );

        const roadmapKey =
          createRoadmapKey(
            career.title
          );

        const localKey =
          `careerSaathiRoadmap_${career.title}`;

        let completedSteps = {};


        // -----------------------------------------
        // Local progress
        // -----------------------------------------

        const localProgress =
          localStorage.getItem(localKey);

        if (localProgress) {
          try {
            const parsed =
              JSON.parse(localProgress);

            // New roadmap format
            if (
              parsed &&
              typeof parsed === "object" &&
              !Array.isArray(parsed)
            ) {
              completedSteps =
                parsed;
            }

            // Old format protection
            if (Array.isArray(parsed)) {
              const converted = {};

              parsed.forEach(
                (value, index) => {
                  if (value) {
                    converted[
                      String(index)
                    ] = true;
                  }
                }
              );

              completedSteps =
                converted;
            }
          } catch (error) {
            console.error(
              "Local roadmap progress error:",
              error
            );
          }
        }


        // -----------------------------------------
        // Firebase progress
        // -----------------------------------------

        if (currentUser) {
          try {
            const userRef = doc(
              db,
              "users",
              currentUser.uid
            );

            const userSnap =
              await getDoc(userRef);

            if (userSnap.exists()) {
              const userData =
                userSnap.data();

              const cloudProgress =
                userData?.roadmapProgress?.[
                  roadmapKey
                ];

              if (
                cloudProgress &&
                typeof cloudProgress ===
                  "object"
              ) {
                completedSteps =
                  cloudProgress;

                localStorage.setItem(
                  localKey,
                  JSON.stringify(
                    cloudProgress
                  )
                );
              }
            }
          } catch (error) {
            console.error(
              "Firebase roadmap progress error:",
              error
            );
          }
        }


        // -----------------------------------------
        // Calculate
        // -----------------------------------------

        const completed =
          Object.values(
            completedSteps
          ).filter(Boolean).length;

        const percentage =
          total > 0
            ? Math.min(
                100,
                Math.round(
                  (completed / total) *
                    100
                )
              )
            : 0;

        setRoadmapProgress({
          completed,
          total,
          percentage,
        });

      } catch (error) {
        console.error(
          "Roadmap progress error:",
          error
        );

        setRoadmapProgress({
          completed: 0,
          total: 30,
          percentage: 0,
        });
      }
    };


  // =========================================================
  // RUN ROADMAP PROGRESS
  // =========================================================

  useEffect(() => {
    loadRoadmapProgress();
  }, [
    selectedCareer,
    currentUser,
  ]);


  // =========================================================
  // REFRESH WHEN ROADMAP CHANGES
  // =========================================================

  useEffect(() => {
    const refreshProgress = () => {
      loadRoadmapProgress();
    };

    window.addEventListener(
      "careerSaathiRoadmapUpdated",
      refreshProgress
    );

    window.addEventListener(
      "focus",
      refreshProgress
    );

    return () => {
      window.removeEventListener(
        "careerSaathiRoadmapUpdated",
        refreshProgress
      );

      window.removeEventListener(
        "focus",
        refreshProgress
      );
    };
  }, [
    selectedCareer,
    currentUser,
  ]);


  // =========================================================
  // PROFILE VALUES
  // =========================================================

  const userName =
    profile?.name ||
    profile?.fullName ||
    currentUser?.displayName ||
    "Explorer";


  // =========================================================
  // INTERESTS
  // =========================================================

  const interests = useMemo(() => {
    if (!profile) return [];

    if (
      Array.isArray(
        profile.interests
      )
    ) {
      return profile.interests;
    }

    if (
      typeof profile.interests ===
      "string"
    ) {
      return profile.interests
        .split(",")
        .map((item) =>
          item.trim()
        )
        .filter(Boolean);
    }

    return [];
  }, [profile]);


  // =========================================================
  // STRENGTHS
  // =========================================================

  const strengths = useMemo(() => {
    if (!profile) return [];

    if (
      Array.isArray(
        profile.strengths
      )
    ) {
      return profile.strengths;
    }

    if (
      typeof profile.strengths ===
      "string"
    ) {
      return profile.strengths
        .split(",")
        .map((item) =>
          item.trim()
        )
        .filter(Boolean);
    }

    return [];
  }, [profile]);


  // =========================================================
  // SELECTED CAREER OBJECT
  // =========================================================

  const selectedCareerData =
    useMemo(() => {
      return (
        CAREERS.find(
          (career) =>
            career.title ===
            selectedCareer
        ) || CAREERS[0]
      );
    }, [selectedCareer]);


  // =========================================================
  // CONTINUE ROADMAP
  // =========================================================

  const continueRoadmap = () => {
    localStorage.setItem(
      "careerSaathiSelectedCareer",
      selectedCareer
    );

    navigate(
      `/roadmap?career=${encodeURIComponent(
        selectedCareer
      )}`
    );
  };


  // =========================================================
  // CHANGE CAREER
  // =========================================================

  const changeCareer = (
    career
  ) => {
    setSelectedCareer(career);

    localStorage.setItem(
      "careerSaathiSelectedCareer",
      career
    );
  };


  // =========================================================
  // CAREER DETAIL
  // =========================================================

  const openCareer = (
    career
  ) => {
    navigate(
      `/career-detail/${encodeURIComponent(
        career.title
      )}`,
      {
        state: {
          career,
        },
      }
    );
  };


  // =========================================================
  // LOADING
  // =========================================================

  if (
    loadingProfile &&
    !profile
  ) {
    return (
      <div className="dashboard-page">
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "inherit",
            fontSize: "18px",
          }}
        >
          Loading your CareerSaathi dashboard...
        </div>
      </div>
    );
  }


  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="dashboard-page">

      {/* =====================================================
          TOP NAVBAR
      ====================================================== */}

      <nav className="dashboard-nav">

        <div
          className="dashboard-logo"
          onClick={() =>
            navigate("/")
          }
        >
          <span className="logo-icon">
            ✦
          </span>

          Career
          <span>Saathi</span>
        </div>


        <div className="dashboard-nav-links">

          <button
            onClick={() =>
              navigate("/dashboard")
            }
            className="active"
          >
            Dashboard
          </button>

          <button
            onClick={() =>
              navigate("/assessment")
            }
          >
            Assessment
          </button>

          <button
            onClick={() =>
              navigate("/careers")
            }
          >
            Careers
          </button>

          <button
            onClick={() =>
              navigate("/roadmap")
            }
          >
            Roadmap
          </button>

        </div>


        <div className="dashboard-user">

          <button
            type="button"
            className="dashboard-avatar"
            onClick={() =>
              navigate("/my-profile")
            }
            aria-label="Open my profile"
          >
            <img
              src={`/avatars/${
                profile?.avatarId ||
                "student-boy"
              }.png`}
              alt="My Avatar"
            />
          </button>

          <div>
            <strong>
              {userName}
            </strong>

            <span>
              Career Explorer
            </span>
          </div>

        </div>

      </nav>


      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <main className="dashboard-content">

        {/* ===================================================
            WELCOME
        ==================================================== */}

        <section className="dashboard-welcome">

          <div>

            <p className="welcome-small">
              YOUR PERSONAL CAREER SPACE
            </p>

            <h1>
              Welcome back{" "}
              <span>
                {userName}
              </span>{" "}
              👋
            </h1>

            <p>
              Your career journey is already
              in motion. Keep exploring,
              learning and building your
              future.
            </p>

          </div>

          <div className="welcome-orbit">
            ✦
          </div>

        </section>


        {/* ===================================================
            STAT CARDS
        ==================================================== */}

        <section className="dashboard-stats">

          {/* Career Match */}

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              🎯
            </div>

            <div>
              <span>
                Career Match
              </span>

              <strong>
                {careerMatches[0]?.match ||
                  0}
                %
              </strong>
            </div>

          </div>


          {/* Assessment */}

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              🧠
            </div>

            <div>
              <span>
                Assessment
              </span>

              <strong>
                {localStorage.getItem(
                  "careerSaathiAssessmentResult"
                )
                  ? "Completed"
                  : "Pending"}
              </strong>
            </div>

          </div>


          {/* Roadmap */}

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              🚀
            </div>

            <div>
              <span>
                Roadmap Progress
              </span>

              <strong>
                {roadmapProgress.percentage}%
              </strong>
            </div>

          </div>


          {/* Level */}

          <div className="dashboard-stat-card">

            <div className="stat-icon">
              ⭐
            </div>

            <div>
              <span>
                Career Level
              </span>

              <strong>
                {roadmapProgress.percentage >=
                70
                  ? "Advanced"
                  : roadmapProgress.percentage >=
                    35
                  ? "Growing"
                  : "Beginner"}
              </strong>
            </div>

          </div>

        </section>


        {/* ===================================================
            ROADMAP PROGRESS
        ==================================================== */}

        <section className="dashboard-roadmap-section">

          <div className="dashboard-section-heading">

            <div>

              <span className="section-label">
                YOUR JOURNEY
              </span>

              <h2>
                Roadmap Progress
              </h2>

              <p>
                Continue learning exactly
                where you left off.
              </p>

            </div>


            {/* 60+ CAREER SELECTOR */}

            <select
              value={selectedCareer}
              onChange={(event) =>
                changeCareer(
                  event.target.value
                )
              }
            >

              {CAREERS.map(
                (career) => (
                  <option
                    key={
                      career.title
                    }
                    value={
                      career.title
                    }
                  >
                    {career.icon}{" "}
                    {career.title}
                  </option>
                )
              )}

            </select>

          </div>


          <div className="dashboard-roadmap-card">

            <div className="roadmap-card-left">

              <div className="roadmap-career-icon">
                {selectedCareerData?.icon ||
                  "🚀"}
              </div>

              <div>

                <span className="roadmap-mini-label">
                  CURRENT ROADMAP
                </span>

                <h3>
                  {selectedCareer}
                </h3>

                <p>
                  {selectedCareerData?.category ||
                    "Career"}{" "}
                  •{" "}
                  {selectedCareerData?.domain ||
                    "Professional"}{" "}
                  pathway
                </p>

              </div>

            </div>


            <div className="roadmap-progress-area">

              <div className="roadmap-progress-top">

                <span>
                  {
                    roadmapProgress.completed
                  }{" "}
                  /{" "}
                  {
                    roadmapProgress.total
                  }{" "}
                  steps completed
                </span>

                <strong>
                  {
                    roadmapProgress.percentage
                  }%
                </strong>

              </div>


              <div className="dashboard-progress-bar">

                <div
                  className="dashboard-progress-fill"
                  style={{
                    width: `${roadmapProgress.percentage}%`,
                  }}
                />

              </div>


              <div className="roadmap-progress-bottom">

                <span>

                  {roadmapProgress.percentage ===
                  100
                    ? "🎉 Roadmap completed!"
                    : roadmapProgress.percentage ===
                      0
                    ? "Start your first milestone"
                    : "Keep going — you're doing great!"}

                </span>


                <button
                  onClick={
                    continueRoadmap
                  }
                >
                  Continue Roadmap →
                </button>

              </div>

            </div>

          </div>

        </section>


        {/* ===================================================
            SAATHI AI
        ==================================================== */}

        <SaathiAI />


        {/* ===================================================
            CAREER MATCHES
        ==================================================== */}

        <section className="dashboard-careers">

          <div className="dashboard-section-heading">

            <div>

              <span className="section-label">
                AI INSIGHTS
              </span>

              <h2>
                Your Top Career Matches
              </h2>

              <p>
                Careers that align with
                your profile and assessment.
              </p>

            </div>


            <button
              className="view-all-btn"
              onClick={() =>
                navigate("/careers")
              }
            >
              View all →
            </button>

          </div>


          <div className="dashboard-career-grid">

            {careerMatches
              .slice(0, 3)
              .map(
                (career) => (

                  <div
                    className="dashboard-career-card"
                    key={
                      career.title
                    }
                  >

                    <div className="career-card-top">

                      <div className="career-mini-icon">
                        {career.icon ||
                          "🎯"}
                      </div>

                      <span>
                        {career.match}%
                        Match
                      </span>

                    </div>


                    <h3>
                      {career.title}
                    </h3>


                    <div className="mini-match-bar">

                      <div
                        style={{
                          width: `${career.match}%`,
                        }}
                      />

                    </div>


                    <button
                      onClick={() =>
                        openCareer(
                          career
                        )
                      }
                    >
                      Explore Career →
                    </button>

                  </div>

                )
              )}


            {/* Safe empty state */}

            {careerMatches.length ===
              0 && (

              <div
                className="dashboard-career-card"
              >

                <div className="career-card-top">

                  <div className="career-mini-icon">
                    ✨
                  </div>

                  <span>
                    Discover
                  </span>

                </div>

                <h3>
                  Complete your assessment
                </h3>

                <div className="mini-match-bar">
                  <div
                    style={{
                      width: "20%",
                    }}
                  />
                </div>

                <button
                  onClick={() =>
                    navigate(
                      "/assessment"
                    )
                  }
                >
                  Take Assessment →
                </button>

              </div>

            )}

          </div>

        </section>


        {/* ===================================================
            PROFILE INSIGHTS
        ==================================================== */}

        <section className="dashboard-insights">

          {/* Interests */}

          <div className="insight-box">

            <div className="insight-heading">

              <span>
                💡
              </span>

              <div>

                <span className="section-label">
                  YOUR PROFILE
                </span>

                <h3>
                  Interests
                </h3>

              </div>

            </div>


            <div className="tag-container">

              {interests.length >
              0 ? (

                interests.map(
                  (
                    interest,
                    index
                  ) => (

                    <span
                      key={
                        `${interest}-${index}`
                      }
                    >
                      {interest}
                    </span>

                  )
                )

              ) : (

                <>
                  <span>
                    Technology
                  </span>

                  <span>
                    Innovation
                  </span>

                  <span>
                    Problem Solving
                  </span>
                </>

              )}

            </div>

          </div>


          {/* Strengths */}

          <div className="insight-box">

            <div className="insight-heading">

              <span>
                ⚡
              </span>

              <div>

                <span className="section-label">
                  YOUR PROFILE
                </span>

                <h3>
                  Strengths
                </h3>

              </div>

            </div>


            <div className="tag-container">

              {strengths.length >
              0 ? (

                strengths.map(
                  (
                    strength,
                    index
                  ) => (

                    <span
                      key={
                        `${strength}-${index}`
                      }
                    >
                      {strength}
                    </span>

                  )
                )

              ) : (

                <>
                  <span>
                    Learning
                  </span>

                  <span>
                    Creativity
                  </span>

                  <span>
                    Analytical Thinking
                  </span>
                </>

              )}

            </div>

          </div>

        </section>


        {/* ===================================================
            QUICK ACTIONS
        ==================================================== */}

        <section className="dashboard-actions">

          <h2>
            What's next?
          </h2>


          <div className="action-grid">

            {/* Assessment */}

            <button
              onClick={() =>
                navigate(
                  "/assessment"
                )
              }
            >

              <span>
                🧠
              </span>

              <div>

                <strong>
                  Retake Assessment
                </strong>

                <small>
                  Discover updated career
                  matches
                </small>

              </div>

              →

            </button>


            {/* Careers */}

            <button
              onClick={() =>
                navigate(
                  "/careers"
                )
              }
            >

              <span>
                🔎
              </span>

              <div>

                <strong>
                  Explore Careers
                </strong>

                <small>
                  Find careers that fit you
                </small>

              </div>

              →

            </button>


            {/* Roadmap */}

            <button
              onClick={
                continueRoadmap
              }
            >

              <span>
                🗺️
              </span>

              <div>

                <strong>
                  Continue Roadmap
                </strong>

                <small>
                  Keep building your career
                </small>

              </div>

              →

            </button>

          </div>

        </section>

      </main>


      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="dashboard-footer">

        <div>

          <strong>
            ✦ CareerSaathi
          </strong>

          <span>
            Your AI-powered career
            companion.
          </span>

        </div>


        <span>
          © 2026 CareerSaathi
        </span>

      </footer>

    </div>
  );
}


export default Dashboard;
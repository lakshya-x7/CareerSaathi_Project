
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";

import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { getPersonalizedCareers } from "../utils/careerMatcher";

import "./Careers.css";

const CAREERS = [
  {
    title: "Software Developer",
    icon: "💻",
    match: 91,
    category: "Technology",
    description: "Build software, applications and digital products.",
    skills: ["Programming", "Problem Solving", "Git"],
    education: "B.Tech / BCA / MCA / Computer Science",
    roles: ["Software Engineer", "Application Developer"],
  },
  {
    title: "Full Stack Developer",
    icon: "🌐",
    match: 89,
    category: "Technology",
    description: "Develop frontend, backend, databases and APIs.",
    skills: ["JavaScript", "React", "Node.js", "SQL"],
    education: "B.Tech / BCA / MCA",
    roles: ["Full Stack Engineer", "Web Developer"],
  },
  {
    title: "Mobile App Developer",
    icon: "📱",
    match: 86,
    category: "Technology",
    description: "Build Android, iOS and cross-platform applications.",
    skills: ["Flutter", "Dart", "Java", "UI Development"],
    education: "B.Tech / BCA / Computer Science",
    roles: ["Android Developer", "Flutter Developer"],
  },
  {
    title: "Frontend Developer",
    icon: "🖥️",
    match: 85,
    category: "Technology",
    description: "Create interactive and responsive website interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    education: "B.Tech / BCA / MCA",
    roles: ["Frontend Developer", "React Developer"],
  },
  {
    title: "Backend Developer",
    icon: "⚙️",
    match: 84,
    category: "Technology",
    description: "Build server-side applications, databases and APIs.",
    skills: ["Python", "Node.js", "Java", "SQL"],
    education: "B.Tech / BCA / MCA",
    roles: ["Backend Engineer", "API Developer"],
  },
  {
    title: "Cloud Engineer",
    icon: "☁️",
    match: 82,
    category: "Technology",
    description: "Manage cloud infrastructure and scalable systems.",
    skills: ["Cloud", "Linux", "Networking", "DevOps"],
    education: "B.Tech / BCA / IT",
    roles: ["Cloud Engineer", "Cloud Architect"],
  },
  {
    title: "DevOps Engineer",
    icon: "🔧",
    match: 81,
    category: "Technology",
    description: "Automate software deployment and infrastructure.",
    skills: ["Linux", "Docker", "CI/CD", "Cloud"],
    education: "B.Tech / BCA / IT",
    roles: ["DevOps Engineer", "Platform Engineer"],
  },
  {
    title: "AI / ML Engineer",
    icon: "🤖",
    match: 88,
    category: "Technology",
    description: "Build machine-learning models and intelligent systems.",
    skills: ["Python", "Machine Learning", "Mathematics"],
    education: "B.Tech / B.Sc / AI & ML",
    roles: ["AI Engineer", "ML Engineer"],
  },
  {
    title: "Data Scientist",
    icon: "📊",
    match: 86,
    category: "Technology",
    description: "Analyze data and build predictive models.",
    skills: ["Python", "Statistics", "SQL", "Machine Learning"],
    education: "B.Tech / B.Sc / Statistics",
    roles: ["Data Scientist", "Research Analyst"],
  },
  {
    title: "Data Analyst",
    icon: "📈",
    match: 84,
    category: "Technology",
    description: "Turn data into useful insights and dashboards.",
    skills: ["Excel", "SQL", "Power BI", "Statistics"],
    education: "BCA / BBA / B.Tech / B.Sc",
    roles: ["Data Analyst", "Reporting Analyst"],
  },
  {
    title: "Cybersecurity Analyst",
    icon: "🛡️",
    match: 87,
    category: "Technology",
    description: "Protect systems and investigate cyber threats.",
    skills: ["Networking", "Linux", "Security", "SIEM"],
    education: "B.Tech / BCA / Cybersecurity",
    roles: ["Security Analyst", "SOC Analyst"],
  },
  {
    title: "Ethical Hacker",
    icon: "🔐",
    match: 83,
    category: "Technology",
    description: "Test systems legally to identify security weaknesses.",
    skills: ["Linux", "Networking", "Web Security"],
    education: "Cybersecurity / Computer Science / IT",
    roles: ["Penetration Tester", "Security Consultant"],
  },
  {
    title: "Doctor / Physician",
    icon: "🩺",
    match: 73,
    category: "Healthcare",
    description: "Diagnose and treat patients in clinical settings.",
    skills: ["Clinical Knowledge", "Communication", "Empathy"],
    education: "MBBS followed by relevant specialization",
    roles: ["Physician", "Medical Officer", "Specialist"],
  },
  {
    title: "Pharmacist",
    icon: "💊",
    match: 80,
    category: "Healthcare",
    description: "Support safe medicine use and patient counselling.",
    skills: ["Pharmacology", "Drug Safety", "Patient Care"],
    education: "D.Pharm / B.Pharm / M.Pharm",
    roles: ["Community Pharmacist", "Hospital Pharmacist"],
  },
  {
    title: "Clinical Pharmacist",
    icon: "🏥",
    match: 82,
    category: "Healthcare",
    description: "Help healthcare teams optimize medication use.",
    skills: ["Clinical Pharmacy", "Pharmacology", "Counselling"],
    education: "B.Pharm / Pharm.D / M.Pharm",
    roles: ["Clinical Pharmacist", "Medication Specialist"],
  },
  {
    title: "Medical Laboratory Scientist",
    icon: "🧪",
    match: 76,
    category: "Healthcare",
    description: "Perform laboratory tests that support medical diagnosis.",
    skills: ["Laboratory Techniques", "Biology", "Accuracy"],
    education: "B.Sc MLT / Medical Laboratory Science",
    roles: ["Lab Scientist", "Laboratory Technologist"],
  },
  {
    title: "Nutritionist / Dietitian",
    icon: "🥗",
    match: 72,
    category: "Healthcare",
    description: "Provide evidence-based nutrition and dietary guidance.",
    skills: ["Nutrition", "Biology", "Communication"],
    education: "Nutrition / Dietetics degree",
    roles: ["Dietitian", "Clinical Nutritionist"],
  },
  {
    title: "Biotechnologist",
    icon: "🧬",
    match: 85,
    category: "Science",
    description: "Apply biological science to healthcare and industry.",
    skills: ["Biology", "Laboratory Skills", "Research"],
    education: "B.Sc / B.Tech Biotechnology / M.Sc",
    roles: ["Biotechnologist", "Research Associate"],
  },
  {
    title: "Research Scientist",
    icon: "🔬",
    match: 78,
    category: "Science",
    description: "Conduct experiments and develop scientific knowledge.",
    skills: ["Research", "Scientific Writing", "Critical Thinking"],
    education: "B.Sc / M.Sc / Ph.D. depending on the role",
    roles: ["Research Scientist", "Research Associate"],
  },
  {
    title: "Chemist",
    icon: "⚗️",
    match: 73,
    category: "Science",
    description: "Study chemicals, reactions and materials.",
    skills: ["Chemistry", "Laboratory Skills", "Analysis"],
    education: "B.Sc Chemistry / M.Sc Chemistry",
    roles: ["Chemist", "Quality Control Analyst"],
  },
  {
    title: "Physicist",
    icon: "🌌",
    match: 70,
    category: "Science",
    description: "Study matter, energy and physical phenomena.",
    skills: ["Physics", "Mathematics", "Research"],
    education: "B.Sc / M.Sc Physics",
    roles: ["Physicist", "Researcher"],
  },
  {
    title: "Environmental Scientist",
    icon: "🌍",
    match: 74,
    category: "Science",
    description: "Study environmental systems and sustainability.",
    skills: ["Environmental Science", "Research", "Data Analysis"],
    education: "B.Sc / M.Sc Environmental Science",
    roles: ["Environmental Scientist", "Consultant"],
  },
  {
    title: "Agricultural Scientist",
    icon: "🌾",
    match: 72,
    category: "Science",
    description: "Improve crop production and agricultural methods.",
    skills: ["Biology", "Agriculture", "Research"],
    education: "B.Sc Agriculture / Agricultural Sciences",
    roles: ["Agricultural Scientist", "Agronomist"],
  },
  {
    title: "Mechanical Engineer",
    icon: "⚙️",
    match: 69,
    category: "Engineering",
    description: "Design machines and mechanical systems.",
    skills: ["CAD", "Mechanics", "Problem Solving"],
    education: "B.Tech / B.E. Mechanical Engineering",
    roles: ["Mechanical Engineer", "Design Engineer"],
  },
  {
    title: "Civil Engineer",
    icon: "🏗️",
    match: 67,
    category: "Engineering",
    description: "Design and manage buildings and infrastructure.",
    skills: ["Structural Analysis", "CAD", "Planning"],
    education: "B.Tech / B.E. Civil Engineering",
    roles: ["Civil Engineer", "Site Engineer"],
  },
  {
    title: "Electrical Engineer",
    icon: "⚡",
    match: 70,
    category: "Engineering",
    description: "Develop electrical and power systems.",
    skills: ["Electrical Circuits", "Power Systems", "Mathematics"],
    education: "B.Tech / B.E. Electrical Engineering",
    roles: ["Electrical Engineer", "Power Engineer"],
  },
  {
    title: "Robotics Engineer",
    icon: "🦾",
    match: 77,
    category: "Engineering",
    description: "Develop robots and automated systems.",
    skills: ["Robotics", "Programming", "Electronics"],
    education: "Engineering / Robotics",
    roles: ["Robotics Engineer", "Automation Engineer"],
  },
  {
    title: "UI/UX Designer",
    icon: "🎨",
    match: 78,
    category: "Creative",
    description: "Design intuitive digital products and user experiences.",
    skills: ["Figma", "UI Design", "UX Research"],
    education: "Design / Computer Science / Relevant portfolio",
    roles: ["UI Designer", "UX Designer"],
  },
  {
    title: "Graphic Designer",
    icon: "🖌️",
    match: 72,
    category: "Creative",
    description: "Create visual content for brands and digital platforms.",
    skills: ["Typography", "Branding", "Illustration"],
    education: "Design / Diploma / Relevant portfolio",
    roles: ["Graphic Designer", "Visual Designer"],
  },
  {
    title: "Product Designer",
    icon: "✨",
    match: 76,
    category: "Creative",
    description: "Design product experiences using research and prototyping.",
    skills: ["UX", "UI", "Research", "Prototyping"],
    education: "Design / Relevant portfolio",
    roles: ["Product Designer", "UX Designer"],
  },
  {
    title: "Animator",
    icon: "🎬",
    match: 69,
    category: "Creative",
    description: "Create animated visuals and motion graphics.",
    skills: ["Animation", "Storytelling", "3D"],
    education: "Animation / Fine Arts / Design",
    roles: ["2D Animator", "3D Animator"],
  },
  {
    title: "Content Creator",
    icon: "🎥",
    match: 70,
    category: "Creative",
    description: "Create useful or entertaining content for audiences.",
    skills: ["Storytelling", "Creativity", "Editing"],
    education: "Any degree / Media / Relevant portfolio",
    roles: ["Content Creator", "Digital Creator"],
  },
  {
    title: "Video Editor",
    icon: "🎞️",
    match: 68,
    category: "Creative",
    description: "Turn raw footage into polished video content.",
    skills: ["Video Editing", "Storytelling", "Creativity"],
    education: "Media / Editing course / Portfolio",
    roles: ["Video Editor", "Film Editor"],
  },
  {
    title: "Business Analyst",
    icon: "📈",
    match: 78,
    category: "Business & Finance",
    description: "Connect business needs with data and solutions.",
    skills: ["Analytics", "Communication", "Excel"],
    education: "BBA / BCA / B.Tech / MBA",
    roles: ["Business Analyst", "Strategy Analyst"],
  },
  {
    title: "Financial Analyst",
    icon: "💰",
    match: 74,
    category: "Business & Finance",
    description: "Analyze financial data for business decisions.",
    skills: ["Finance", "Excel", "Financial Modelling"],
    education: "B.Com / BBA / Economics / Finance",
    roles: ["Financial Analyst", "FP&A Analyst"],
  },
  {
    title: "Investment Analyst",
    icon: "📊",
    match: 72,
    category: "Business & Finance",
    description: "Research markets and investment opportunities.",
    skills: ["Financial Analysis", "Research", "Economics"],
    education: "Finance / Economics / Commerce",
    roles: ["Investment Analyst", "Equity Analyst"],
  },
  {
    title: "Marketing Manager",
    icon: "📣",
    match: 73,
    category: "Business & Finance",
    description: "Plan strategies to grow products and brands.",
    skills: ["Marketing", "Communication", "Analytics"],
    education: "BBA / MBA Marketing / Relevant experience",
    roles: ["Marketing Manager", "Brand Manager"],
  },
  {
    title: "Digital Marketer",
    icon: "📱",
    match: 75,
    category: "Business & Finance",
    description: "Use digital channels to reach and grow audiences.",
    skills: ["SEO", "Social Media", "Analytics"],
    education: "Any degree / Marketing course",
    roles: ["Digital Marketer", "SEO Specialist"],
  },
  {
    title: "Entrepreneur",
    icon: "🚀",
    match: 76,
    category: "Business & Finance",
    description: "Build and operate a business around a real need.",
    skills: ["Leadership", "Strategy", "Problem Solving"],
    education: "Any degree / Business education",
    roles: ["Founder", "Business Owner"],
  },
  {
    title: "Lawyer",
    icon: "⚖️",
    match: 69,
    category: "Law & Government",
    description: "Interpret laws and advise or represent clients.",
    skills: ["Legal Research", "Reasoning", "Communication"],
    education: "LLB / BA LLB / BBA LLB",
    roles: ["Advocate", "Corporate Lawyer"],
  },
  {
    title: "Civil Services Officer",
    icon: "🏛️",
    match: 70,
    category: "Law & Government",
    description: "Work in public administration and governance.",
    skills: ["General Knowledge", "Leadership", "Decision Making"],
    education: "Graduation plus applicable competitive examination",
    roles: ["IAS", "IPS", "Government Officer"],
  },
  {
    title: "Government Policy Analyst",
    icon: "📜",
    match: 68,
    category: "Law & Government",
    description: "Research public issues and evaluate policy options.",
    skills: ["Research", "Writing", "Economics"],
    education: "Public Policy / Economics / Political Science / Law",
    roles: ["Policy Analyst", "Research Associate"],
  },
  {
    title: "Teacher / Educator",
    icon: "👨‍🏫",
    match: 70,
    category: "Education",
    description: "Help learners develop knowledge and practical skills.",
    skills: ["Communication", "Teaching", "Patience"],
    education: "Relevant degree and applicable teaching qualification",
    roles: ["Teacher", "Educator", "Academic Coordinator"],
  },
  {
    title: "Psychologist",
    icon: "🧠",
    match: 72,
    category: "Education",
    description: "Study human behaviour and support mental wellbeing.",
    skills: ["Psychology", "Empathy", "Observation"],
    education: "Psychology degree and further qualifications as required",
    roles: ["Psychologist", "Behavioural Specialist"],
  },
  {
    title: "Career Counselor",
    icon: "🧭",
    match: 75,
    category: "Education",
    description: "Help people make informed education and career decisions.",
    skills: ["Counselling", "Communication", "Career Knowledge"],
    education: "Psychology / Education / Counselling",
    roles: ["Career Counselor", "Student Advisor"],
  },
  {
    title: "Pilot",
    icon: "✈️",
    match: 66,
    category: "Emerging Careers",
    description: "Operate aircraft under required safety procedures.",
    skills: ["Decision Making", "Discipline", "Technical Knowledge"],
    education: "Required school qualifications and approved pilot training",
    roles: ["Commercial Pilot", "First Officer"],
  },
  {
    title: "Aviation Manager",
    icon: "🛫",
    match: 67,
    category: "Emerging Careers",
    description: "Coordinate airline, airport and aviation operations.",
    skills: ["Management", "Operations", "Communication"],
    education: "Aviation / Management / Relevant degree",
    roles: ["Airport Manager", "Operations Manager"],
  },
  {
    title: "Sustainability Consultant",
    icon: "♻️",
    match: 71,
    category: "Emerging Careers",
    description: "Help organizations improve environmental performance.",
    skills: ["Sustainability", "Research", "Analytics"],
    education: "Environmental Science / Engineering / Management",
    roles: ["ESG Analyst", "Sustainability Consultant"],
  },
  {
    title: "Sports Analyst",
    icon: "🏆",
    match: 68,
    category: "Emerging Careers",
    description: "Use performance data to support sports decisions.",
    skills: ["Statistics", "Data Analysis", "Sports Knowledge"],
    education: "Sports Science / Statistics / Data Science",
    roles: ["Sports Analyst", "Performance Analyst"],
  },
];

const GROUP_CATEGORIES = {
  Technology: [
    "Technology",
  ],
  "Healthcare & Science": [
    "Healthcare",
    "Science",
  ],
  "Business & Finance": [
    "Business & Finance",
  ],
  "Creative Careers": [
    "Creative",
  ],
  "Law & Government": [
    "Law & Government",
  ],
  "Emerging Careers": [
    "Emerging Careers",
  ],
};

function Careers() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { currentUser } = useAuth();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("match");
  const [profile, setProfile] = useState({});
  const [assessmentScores, setAssessmentScores] = useState({});
  const [loadingPersonalization, setLoadingPersonalization] =
    useState(true);

  const requestedGroup = searchParams.get("group");
  const selectedGroup = Object.hasOwn(GROUP_CATEGORIES, requestedGroup)
    ? requestedGroup
    : "All";

  useEffect(() => {
    let cancelled = false;

    async function loadCareerData() {
      try {
        setLoadingPersonalization(true);

        let loadedProfile = {};
        let loadedScores = {};

        try {
          const savedProfile = localStorage.getItem("careerSaathiProfile");
          if (savedProfile) {
            loadedProfile = JSON.parse(savedProfile);
          }
        } catch {
          loadedProfile = {};
        }

        try {
          const savedAssessment = localStorage.getItem(
            "careerSaathiAssessmentResult"
          );

          if (savedAssessment) {
            const parsed = JSON.parse(savedAssessment);
            loadedScores =
              parsed?.scores ||
              parsed?.domainScores ||
              {};
          }
        } catch {
          loadedScores = {};
        }

        if (currentUser) {
          try {
            const userSnapshot = await getDoc(
              doc(db, "users", currentUser.uid)
            );

            if (userSnapshot.exists()) {
              const data = userSnapshot.data();

              loadedProfile = {
                ...loadedProfile,
                ...data,
              };

              if (data?.careerDNA?.scores) {
                loadedScores = {
                  ...loadedScores,
                  ...data.careerDNA.scores,
                };
              }
            }
          } catch (error) {
            console.warn("Could not load Firebase career data:", error);
          }
        }

        if (!cancelled) {
          setProfile(loadedProfile);
          setAssessmentScores(loadedScores);
        }
      } catch (error) {
        console.error("Career loading error:", error);
      } finally {
        if (!cancelled) {
          setLoadingPersonalization(false);
        }
      }
    }

    loadCareerData();

    return () => {
      cancelled = true;
    };
  }, [currentUser]);

  const personalizedCareers = useMemo(
    () =>
      getPersonalizedCareers(
        CAREERS,
        assessmentScores,
        profile
      ),
    [assessmentScores, profile]
  );

  const categories = useMemo(
    () => [
      "All",
      ...new Set(personalizedCareers.map((career) => career.category)),
    ],
    [personalizedCareers]
  );

  const filteredCareers = useMemo(() => {
    const searchText = search.toLowerCase().trim();
    const allowedCategories = GROUP_CATEGORIES[selectedGroup];

    const result = personalizedCareers.filter((career) => {
      const searchableText = [
        career.title,
        career.category,
        career.description,
        ...(career.skills || []),
        ...(career.roles || []),
        career.education,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchText || searchableText.includes(searchText);

      const matchesCategory =
        category === "All" || career.category === category;

      const matchesGroup =
        selectedGroup === "All" ||
        allowedCategories.includes(career.category);

      return matchesSearch && matchesCategory && matchesGroup;
    });

    if (sortBy === "match") {
      result.sort((a, b) => (b.match || 0) - (a.match || 0));
    } else {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [personalizedCareers, search, category, sortBy, selectedGroup]);

  const topMatches = filteredCareers.slice(0, 3);

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setSortBy("match");
    setSearchParams({}, { replace: true });
  }

  function openCareer(career) {
    navigate(
      `/career-detail/${encodeURIComponent(career.title)}`,
      { state: { career } }
    );
  }

  return (
    <div className="careers-page">
      <div className="career-glow glow-one" />
      <div className="career-glow glow-two" />

      <nav className="careers-nav">
        <div
          className="career-logo"
          role="button"
          tabIndex={0}
          onClick={() => navigate("/")}
          onKeyDown={(event) => {
            if (event.key === "Enter") navigate("/");
          }}
        >
          ✦ Career<span>Saathi</span>
        </div>

        <div className="career-nav-links">
          <button type="button" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button type="button" onClick={() => navigate("/career-dna")}>
            Career DNA
          </button>
          <button type="button" onClick={() => navigate("/my-profile")}>
            Profile
          </button>
        </div>
      </nav>

      <section className="careers-hero">
        <div className="hero-badge">✨ CAREERS FOR YOUR FUTURE</div>

        <h1>
          Explore careers that
          <span> fit your direction.</span>
        </h1>

        <p>
          Explore career paths, compare skills and education requirements,
          and discover options that align with your interests.
        </p>

        <div className="match-summary">
          <div className="summary-icon">🧠</div>
          <div>
            <span>
              {loadingPersonalization
                ? "Loading your profile"
                : selectedGroup === "All"
                  ? "Your career explorer"
                  : selectedGroup}
            </span>
            <strong>
              {loadingPersonalization
                ? "Personalizing recommendations..."
                : `${filteredCareers.length} careers available`}
            </strong>
          </div>
        </div>
      </section>

      <section className="matches-section">
        <div className="section-heading">
          <div>
            <span className="section-label">CAREER EXPLORER</span>
            <h2>
              Find your next
              <span> opportunity.</span>
            </h2>
            <p>
              {selectedGroup === "All"
                ? "Search and compare career options across different fields."
                : `Showing careers related to ${selectedGroup}.`}
            </p>
          </div>

          <div className="match-count">
            <strong>{filteredCareers.length}</strong>
            <span>Careers Found</span>
          </div>
        </div>

        {selectedGroup === "All" && topMatches.length > 0 && (
          <div className="top-match-strip">
            <div className="top-match-heading">
              <span>✦ CAREER MATCHES</span>
              <p>Based on your saved profile and assessment information.</p>
            </div>

            <div className="top-match-items">
              {topMatches.map((career, index) => (
                <button
                  key={career.title}
                  type="button"
                  className="top-match-item"
                  onClick={() => openCareer(career)}
                >
                  <span className="top-rank">#{index + 1}</span>
                  <span className="top-icon">{career.icon}</span>
                  <span className="top-name">{career.title}</span>
                  <strong>{career.match}%</strong>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="career-explorer-controls">
          <div className="career-search-box">
            <span className="search-icon">🔎</span>
            <input
              type="search"
              value={search}
              placeholder="Search careers, skills or roles..."
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="career-filter-box">
            <span>🏷️</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by career category"
            >
              <option value="All">All categories</option>
              {categories
                .filter((item) => item !== "All")
                .filter(
                  (item) =>
                    selectedGroup === "All" ||
                    GROUP_CATEGORIES[selectedGroup].includes(item)
                )
                .map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
            </select>
          </div>

          <div className="career-filter-box">
            <span>↕️</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort careers"
            >
              <option value="match">Best Match</option>
              <option value="az">A → Z</option>
            </select>
          </div>
        </div>

        {(search || category !== "All" || selectedGroup !== "All") && (
          <div className="active-career-filters">
            <span>
              {selectedGroup !== "All" ? `${selectedGroup}: ` : "Showing "}
              <strong>{filteredCareers.length}</strong> matching careers
            </span>
            <button type="button" onClick={clearFilters}>
              Clear Filters ×
            </button>
          </div>
        )}

        <div className="careers-grid">
          {filteredCareers.length === 0 ? (
            <div className="careers-empty-state">
              <div className="empty-icon">🔎</div>
              <h3>No careers found</h3>
              <p>Try a different search or clear your filters.</p>
              <button type="button" onClick={clearFilters}>
                Show All Careers
              </button>
            </div>
          ) : (
            filteredCareers.map((career, index) => (
              <div
                className="career-card"
                key={career.title}
                style={{ "--delay": `${index * 0.04}s` }}
              >
                <div className="career-card-top">
                  <div className="career-icon">{career.icon}</div>
                  <div className="match-pill">
                    <span>{career.match}%</span>
                    <small>Match</small>
                  </div>
                </div>

                <div className="career-category">{career.category}</div>
                <h3>{career.title}</h3>
                <p className="career-description">{career.description}</p>

                <div className="match-progress">
                  <div className="progress-info">
                    <span>Profile Match</span>
                    <strong>{career.match}%</strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${career.match}%` }}
                    />
                  </div>
                </div>

      
<div className="career-insights">
  <div className="insight-heading">
    <span>✦</span>
    <h4>Why This Career?</h4>
  </div>

  <ul className="match-reasons-list">
    {(career.matchReasons || []).slice(0, 3).map((reason, index) => (
      <li key={`${career.title}-reason-${index}`}>
        <span className="reason-check">✓</span>
        {reason}
      </li>
    ))}
  </ul>

  {career.matchedSkills?.length > 0 && (
    <div className="insight-block">
      <h4>✓ Your Matching Skills</h4>
      <div className="skill-list">
        {career.matchedSkills.map((skill) => (
          <span className="skill-matched" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  )}

  {career.skillGaps?.length > 0 && (
    <div className="insight-block">
      <h4>🎯 Skills to Develop</h4>
      <div className="skill-list">
        {career.skillGaps.slice(0, 4).map((skill) => (
          <span className="skill-gap" key={skill}>
            + {skill}
          </span>
        ))}
      </div>
    </div>
  )}

  {career.matchBreakdown?.isPersonalized && (
    <div className="match-breakdown">
      <div className="breakdown-heading">
        <span>📊 Match Insights</span>
        <strong>{career.match}%</strong>
      </div>

      <div className="breakdown-row">
        <span>Assessment alignment</span>
        <strong>{career.matchBreakdown.domainScore ?? 0}%</strong>
      </div>
      <div className="breakdown-track">
        <div
          className="breakdown-fill"
          style={{
            width: `${career.matchBreakdown.domainScore ?? 0}%`,
          }}
        />
      </div>

      <div className="breakdown-row">
        <span>Interest & keyword alignment</span>
        <strong>{career.matchBreakdown.keywordScore ?? 0}%</strong>
      </div>
      <div className="breakdown-track">
        <div
          className="breakdown-fill keyword-fill"
          style={{
            width: `${career.matchBreakdown.keywordScore ?? 0}%`,
          }}
        />
      </div>
    </div>
  )}
</div>


                <div className="career-card-footer">
                  <div className="education-info">
                    <span>🎓 Education</span>
                    <p>{career.education}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCareer(career)}
                  >
                    Explore <span>→</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="career-ai-section">
        <div className="ai-orb">
          <span>✦</span>
        </div>
        <div className="ai-content">
          <span className="ai-label">YOUR NEXT STEP</span>
          <h2>
            Make your career choice
            <span> more informed.</span>
          </h2>
          <p>
            Complete your assessment to make your career recommendations
            more personalized.
          </p>
          <button type="button" onClick={() => navigate("/assessment")}>
            Improve My Match <span>→</span>
          </button>
        </div>
      </section>

      <footer className="careers-footer">
        <div>
          ✦ Career<span>Saathi</span>
        </div>
        <p>Your journey. Your strengths. Your future.</p>
      </footer>
    </div>
  );
}

export default Careers;

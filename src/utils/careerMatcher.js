/* =========================================================
   CAREERSAATHI — CAREER MATCHING ENGINE
========================================================= */

const normalize = (value = "") =>
  String(value).toLowerCase().trim();

/* =========================================================
   CAREER SIGNALS
========================================================= */

const CAREER_SIGNALS = {
  "Software Developer": {
    domains: ["technology"],
    keywords: [
      "programming",
      "coding",
      "technology",
      "problem solving",
      "logical thinking",
      "computers",
    ],
  },

  "Full Stack Developer": {
    domains: ["technology"],
    keywords: [
      "programming",
      "web",
      "coding",
      "technology",
      "problem solving",
    ],
  },

  "Mobile App Developer": {
    domains: ["technology"],
    keywords: [
      "programming",
      "mobile",
      "apps",
      "technology",
      "coding",
    ],
  },

  "Cloud Engineer": {
    domains: ["technology"],
    keywords: ["cloud", "technology", "networking", "linux", "systems"],
  },

  "DevOps Engineer": {
    domains: ["technology"],
    keywords: ["technology", "automation", "linux", "cloud", "systems"],
  },

  "Frontend Developer": {
    domains: ["technology", "design"],
    keywords: ["web", "design", "creativity", "programming", "technology"],
  },

  "Backend Developer": {
    domains: ["technology"],
    keywords: [
      "programming",
      "databases",
      "logic",
      "technology",
      "problem solving",
    ],
  },

  "AI / ML Engineer": {
    domains: ["ai", "technology", "mathematics"],
    keywords: [
      "artificial intelligence",
      "machine learning",
      "mathematics",
      "programming",
      "data",
    ],
  },

  "Data Scientist": {
    domains: ["data", "ai", "mathematics"],
    keywords: [
      "data",
      "statistics",
      "mathematics",
      "analysis",
      "python",
      "research",
    ],
  },

  "Data Analyst": {
    domains: ["data", "business", "mathematics"],
    keywords: ["data", "analysis", "statistics", "excel", "business"],
  },

  "Data Engineer": {
    domains: ["data", "technology"],
    keywords: [
      "data",
      "programming",
      "databases",
      "technology",
      "systems",
    ],
  },

  "AI Research Scientist": {
    domains: ["ai", "research", "mathematics"],
    keywords: [
      "research",
      "artificial intelligence",
      "mathematics",
      "science",
      "machine learning",
    ],
  },

  "Cybersecurity Analyst": {
    domains: ["cybersecurity", "technology"],
    keywords: [
      "cybersecurity",
      "security",
      "networking",
      "linux",
      "problem solving",
    ],
  },

  "SOC Analyst": {
    domains: ["cybersecurity"],
    keywords: [
      "cybersecurity",
      "security",
      "networking",
      "monitoring",
      "investigation",
    ],
  },

  "Ethical Hacker": {
    domains: ["cybersecurity"],
    keywords: [
      "cybersecurity",
      "hacking",
      "security",
      "linux",
      "networking",
    ],
  },

  "Digital Forensics Analyst": {
    domains: ["cybersecurity", "research"],
    keywords: [
      "investigation",
      "security",
      "forensics",
      "cybersecurity",
      "research",
    ],
  },

  "Cloud Security Engineer": {
    domains: ["cybersecurity", "technology"],
    keywords: [
      "security",
      "cloud",
      "networking",
      "technology",
      "cybersecurity",
    ],
  },

  "Doctor / Physician": {
    domains: ["healthcare"],
    keywords: [
      "medicine",
      "biology",
      "healthcare",
      "patient",
      "science",
      "helping people",
    ],
  },

  Pharmacist: {
    domains: ["pharmacy", "healthcare"],
    keywords: [
      "medicine",
      "pharmacy",
      "drugs",
      "healthcare",
      "chemistry",
      "biology",
    ],
  },

  "Clinical Pharmacist": {
    domains: ["pharmacy", "healthcare"],
    keywords: [
      "pharmacy",
      "medicine",
      "clinical",
      "patient",
      "healthcare",
    ],
  },

  Biotechnologist: {
    domains: ["biotechnology", "science"],
    keywords: [
      "biology",
      "biotechnology",
      "research",
      "laboratory",
      "science",
    ],
  },

  "Medical Laboratory Scientist": {
    domains: ["healthcare", "science"],
    keywords: [
      "laboratory",
      "biology",
      "medicine",
      "science",
      "research",
    ],
  },

  "Nutritionist / Dietitian": {
    domains: ["healthcare"],
    keywords: [
      "nutrition",
      "biology",
      "health",
      "food",
      "helping people",
    ],
  },

  "Mechanical Engineer": {
    domains: ["engineering"],
    keywords: [
      "mechanical",
      "machines",
      "engineering",
      "design",
      "problem solving",
    ],
  },

  "Civil Engineer": {
    domains: ["engineering"],
    keywords: [
      "construction",
      "engineering",
      "design",
      "buildings",
      "infrastructure",
    ],
  },

  "Electrical Engineer": {
    domains: ["engineering", "electrical"],
    keywords: [
      "electricity",
      "electronics",
      "engineering",
      "circuits",
      "power",
    ],
  },

  "Electronics Engineer": {
    domains: ["engineering", "electrical"],
    keywords: [
      "electronics",
      "circuits",
      "hardware",
      "technology",
      "engineering",
    ],
  },

  "Robotics Engineer": {
    domains: ["engineering", "technology", "ai"],
    keywords: [
      "robotics",
      "robots",
      "programming",
      "electronics",
      "engineering",
      "automation",
    ],
  },

  "UI/UX Designer": {
    domains: ["design"],
    keywords: [
      "design",
      "creativity",
      "ui",
      "ux",
      "visual",
      "technology",
    ],
  },

  "Graphic Designer": {
    domains: ["design", "media"],
    keywords: ["design", "creativity", "art", "visual", "graphics"],
  },

  "Product Designer": {
    domains: ["design", "technology"],
    keywords: ["design", "creativity", "product", "ux", "research"],
  },

  Animator: {
    domains: ["design", "media", "entertainment"],
    keywords: [
      "animation",
      "creativity",
      "art",
      "storytelling",
      "design",
    ],
  },

  "Business Analyst": {
    domains: ["business", "data"],
    keywords: [
      "business",
      "analysis",
      "data",
      "communication",
      "strategy",
    ],
  },

  "Financial Analyst": {
    domains: ["finance", "business", "economics"],
    keywords: ["finance", "money", "analysis", "economics", "numbers"],
  },

  "Investment Analyst": {
    domains: ["finance", "economics"],
    keywords: [
      "investment",
      "finance",
      "markets",
      "economics",
      "analysis",
    ],
  },

  "Marketing Manager": {
    domains: ["business", "marketing"],
    keywords: [
      "marketing",
      "business",
      "communication",
      "creativity",
      "strategy",
    ],
  },

  Entrepreneur: {
    domains: ["entrepreneurship", "business"],
    keywords: [
      "business",
      "startup",
      "leadership",
      "innovation",
      "risk",
      "ideas",
    ],
  },

  Lawyer: {
    domains: ["law"],
    keywords: [
      "law",
      "justice",
      "argument",
      "communication",
      "research",
      "writing",
    ],
  },

  "Civil Services Officer": {
    domains: ["government", "social"],
    keywords: [
      "government",
      "leadership",
      "public service",
      "society",
      "administration",
    ],
  },

  "Government Policy Analyst": {
    domains: ["government", "economics", "research"],
    keywords: [
      "government",
      "policy",
      "research",
      "economics",
      "society",
    ],
  },

  "Research Scientist": {
    domains: ["science", "research"],
    keywords: [
      "science",
      "research",
      "laboratory",
      "discovery",
      "experiments",
    ],
  },

  Chemist: {
    domains: ["science", "chemistry"],
    keywords: [
      "chemistry",
      "laboratory",
      "science",
      "research",
      "experiments",
    ],
  },

  Physicist: {
    domains: ["science", "physics", "mathematics"],
    keywords: [
      "physics",
      "science",
      "mathematics",
      "research",
      "universe",
    ],
  },

  Mathematician: {
    domains: ["mathematics", "research"],
    keywords: [
      "mathematics",
      "logic",
      "numbers",
      "statistics",
      "problem solving",
    ],
  },

  Teacher: {
    domains: ["education"],
    keywords: [
      "teaching",
      "education",
      "communication",
      "learning",
      "helping people",
    ],
  },

  "Content Creator": {
    domains: ["media", "creative"],
    keywords: [
      "content",
      "creativity",
      "writing",
      "video",
      "communication",
    ],
  },

  Journalist: {
    domains: ["media", "research"],
    keywords: [
      "journalism",
      "writing",
      "communication",
      "research",
      "news",
    ],
  },

  "Psychologist / Counselor": {
    domains: ["psychology", "healthcare"],
    keywords: [
      "psychology",
      "behavior",
      "mental health",
      "listening",
      "helping people",
    ],
  },

  "Agriculture Specialist": {
    domains: ["agriculture", "science"],
    keywords: [
      "agriculture",
      "farming",
      "plants",
      "science",
      "environment",
    ],
  },

  "Environmental Scientist": {
    domains: ["environment", "science"],
    keywords: [
      "environment",
      "climate",
      "sustainability",
      "research",
      "science",
    ],
  },

  Pilot: {
    domains: ["aviation"],
    keywords: [
      "aviation",
      "aircraft",
      "pilot",
      "travel",
      "navigation",
    ],
  },

  "Hotel Manager": {
    domains: ["hospitality", "business"],
    keywords: [
      "hospitality",
      "hotel",
      "management",
      "communication",
      "customer service",
    ],
  },

  "Fitness Trainer": {
    domains: ["sports", "healthcare"],
    keywords: [
      "fitness",
      "sports",
      "health",
      "training",
      "helping people",
    ],
  },

  "Electrician": {
    domains: ["vocational", "electrical"],
    keywords: [
      "electrical",
      "electricity",
      "repair",
      "technical",
      "practical",
    ],
  },

  "Automobile Technician": {
    domains: ["vocational", "engineering"],
    keywords: [
      "automobile",
      "cars",
      "mechanical",
      "repair",
      "technical",
    ],
  },
};

/* =========================================================
   DOMAIN ALIASES
========================================================= */

const DOMAIN_ALIASES = {
  technology: ["technology", "tech", "computer", "it", "programming"],
  ai: ["ai", "artificial intelligence", "machine learning"],
  cybersecurity: ["cybersecurity", "cyber security", "security", "hacking"],
  data: ["data", "analytics", "data science"],
  engineering: ["engineering"],
  electrical: ["electrical", "electronics"],
  science: ["science", "research"],
  mathematics: ["mathematics", "math", "statistics"],
  healthcare: ["healthcare", "medical", "medicine"],
  pharmacy: ["pharmacy", "pharmacology", "pharmaceutical"],
  biotechnology: ["biotechnology", "biology", "biotech"],
  psychology: ["psychology", "behavior", "mental health"],
  law: ["law", "legal", "justice"],
  business: ["business", "management", "strategy"],
  finance: ["finance", "financial", "investment"],
  economics: ["economics", "economy"],
  government: ["government", "public service", "administration"],
  defence: ["defence", "defense", "military"],
  education: ["education", "teaching"],
  media: ["media", "content", "journalism"],
  design: ["design", "creative", "ui", "ux"],
  entertainment: ["entertainment", "film", "animation"],
  agriculture: ["agriculture", "farming"],
  environment: ["environment", "sustainability", "climate"],
  aviation: ["aviation", "aircraft", "pilot"],
  hospitality: ["hospitality", "hotel", "tourism"],
  sports: ["sports", "fitness", "athletics"],
  entrepreneurship: ["entrepreneurship", "startup", "business"],
  vocational: ["vocational", "technical", "trade"],
};

/* =========================================================
   DOMAIN SCORE
========================================================= */

function getDomainScore(scores, domain) {
  if (!scores || typeof scores !== "object" || Array.isArray(scores)) {
    return 0;
  }

  const aliases = DOMAIN_ALIASES[domain] || [domain];
  const matches = [];

  Object.entries(scores).forEach(([key, value]) => {
    const normalizedKey = normalize(key);

    const aliasMatch = aliases.some((alias) => {
      const normalizedAlias = normalize(alias);

      return (
        normalizedKey === normalizedAlias ||
        normalizedKey.includes(normalizedAlias) ||
        normalizedAlias.includes(normalizedKey)
      );
    });

    if (!aliasMatch) return;

    const numeric = Number(value);

    if (!Number.isFinite(numeric)) return;

    const safeScore = Math.min(
      100,
      Math.max(0, numeric <= 1 ? numeric * 100 : numeric)
    );

    matches.push(safeScore);
  });

  return matches.length ? Math.max(...matches) : 0;
}

/* =========================================================
   PROFILE HELPERS
========================================================= */

function flattenProfileValue(value) {
  if (value == null) return "";

  if (Array.isArray(value)) {
    return value.map(flattenProfileValue).filter(Boolean).join(" ");
  }

  if (typeof value === "object") {
    return Object.values(value).map(flattenProfileValue).filter(Boolean).join(" ");
  }

  return String(value);
}

function buildProfileText(profile = {}) {
  const values = [
    profile.interests,
    profile.skills,
    profile.technicalSkills,
    profile.strengths,
    profile.learningStyle,
    profile.dreamCareer,
    profile.preferredIndustry,
    profile.careerGoal,
    profile.targetRole,
    profile.targetCompany,
    profile.shortTermGoal,
    profile.longTermGoal,
    profile.course,
    profile.specialization,
    profile.education,
    profile.subjects,
    profile.hobbies,
    profile.favoriteSubjects,
    profile.workStyle,
    profile.values,
  ];

  return values
    .map(flattenProfileValue)
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function containsPhrase(text, phrase) {
  const normalizedText = normalize(text)
    .replace(/[^a-z0-9+#.\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const normalizedPhrase = normalize(phrase)
    .replace(/[^a-z0-9+#.\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalizedText || !normalizedPhrase) return false;

  const escaped = normalizedPhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(`(^|\\s)${escaped}(?=$|\\s)`, "i").test(normalizedText);
}

function getProfileSkillTerms(profile = {}) {
  const keys = [
    "skills",
    "technicalSkills",
    "strengths",
    "interests",
    "subjects",
    "hobbies",
    "favoriteSubjects",
  ];

  return keys.flatMap((key) => {
    const value = profile?.[key];

    if (Array.isArray(value)) {
      return value.map(String).map((item) => item.trim()).filter(Boolean);
    }

    if (typeof value === "string") {
      return value
        .split(/[,;|\n]/)
        .map((item) => item.trim())
        .filter(Boolean);
    }

    return [];
  });
}

/* =========================================================
   CAREER SIGNAL FALLBACK
========================================================= */

function getCareerSignals(career) {
  const direct = CAREER_SIGNALS[career?.title];

  if (direct) return direct;

  const title = normalize(career?.title || "");
  const category = normalize(career?.category || "");

  const domainByCategory = {
    technology: "technology",
    tech: "technology",
    cybersecurity: "cybersecurity",
    healthcare: "healthcare",
    pharmacy: "pharmacy",
    biotechnology: "biotechnology",
    engineering: "engineering",
    design: "design",
    business: "business",
    finance: "finance",
    education: "education",
    science: "science",
    research: "research",
    media: "media",
    government: "government",
    agriculture: "agriculture",
    environment: "environment",
    aviation: "aviation",
    hospitality: "hospitality",
    sports: "sports",
    law: "law",
    data: "data",
  };

  const domain = domainByCategory[category];

  const words = title
    .split(/[^a-z0-9+#]+/)
    .filter((word) => word.length > 2);

  return {
    domains: domain ? [domain] : [],
    keywords: [...new Set([...words, ...(career?.skills || [])])],
  };
}

/* =========================================================
   PERSONALIZED MATCH DETAILS
========================================================= */

export function getCareerMatchDetails(
  career,
  assessmentScores = {},
  profile = {}
) {
  const signals = getCareerSignals(career);
  const domains = signals.domains || [];
  const keywords = signals.keywords || [];

  const domainScores = domains.map((domain) => ({
    domain,
    score: getDomainScore(assessmentScores, domain),
  }));

  const activeDomainScores = domainScores.filter((item) => item.score > 0);

  let normalizedDomainScore = 0;

  if (activeDomainScores.length) {
    const sortedScores = activeDomainScores
      .map((item) => item.score)
      .sort((a, b) => b - a);

    const strongest = sortedScores[0];

    const supportingAverage =
      sortedScores.length > 1
        ? sortedScores.slice(1).reduce((sum, value) => sum + value, 0) /
          (sortedScores.length - 1)
        : strongest;

    normalizedDomainScore = strongest * 0.65 + supportingAverage * 0.35;
  }

  const profileText = buildProfileText(profile);

  const keywordHits = keywords.filter((keyword) =>
    containsPhrase(profileText, keyword)
  );

  const keywordScore = keywords.length
    ? (keywordHits.length / keywords.length) * 100
    : 0;

  const profileTerms = getProfileSkillTerms(profile);

  const requiredSkills = Array.isArray(career?.skills) ? career.skills : [];

  const matchedSkills = requiredSkills.filter(
    (skill) =>
      profileTerms.some(
        (term) =>
          containsPhrase(term, skill) || containsPhrase(skill, term)
      ) || containsPhrase(profileText, skill)
  );

  const skillGaps = requiredSkills.filter(
    (skill) => !matchedSkills.includes(skill)
  );

  const hasPersonalData =
    activeDomainScores.length > 0 ||
    keywordHits.length > 0 ||
    profileTerms.length > 0;

  const seedScore = Number(career?.match);
  let finalScore;

  if (!hasPersonalData) {
    finalScore = Number.isFinite(seedScore) ? seedScore : 50;
  } else {
    const availableWeights = [];

    if (activeDomainScores.length) {
      availableWeights.push({
        score: normalizedDomainScore,
        weight: 0.65,
      });
    }

    if (keywords.length) {
      availableWeights.push({
        score: keywordScore,
        weight: 0.25,
      });
    }

    if (requiredSkills.length && profileTerms.length) {
      availableWeights.push({
        score: (matchedSkills.length / requiredSkills.length) * 100,
        weight: 0.10,
      });
    }

    const totalWeight = availableWeights.reduce(
      (sum, item) => sum + item.weight,
      0
    );

    finalScore = totalWeight
      ? availableWeights.reduce(
          (sum, item) => sum + item.score * item.weight,
          0
        ) / totalWeight
      : Number.isFinite(seedScore)
        ? seedScore
        : 50;
  }

  finalScore = Math.round(Math.min(98, Math.max(35, finalScore)));

  const reasons = [];

  if (activeDomainScores.length) {
    const strongestDomain = [...activeDomainScores].sort(
      (a, b) => b.score - a.score
    )[0];

    reasons.push(
      `Your ${strongestDomain.domain} assessment score supports this career`
    );

    if (activeDomainScores.length > 1) {
      reasons.push(
        `Also considers ${activeDomainScores.length - 1} related assessment area(s)`
      );
    }
  }

  if (keywordHits.length) {
    reasons.push(
      `Your profile matches ${keywordHits.slice(0, 3).join(", ")}`
    );
  }

  if (matchedSkills.length) {
    reasons.push(`${matchedSkills.length} listed skill(s) match your profile`);
  }

  if (!reasons.length) {
    reasons.push(
      "Complete your profile and career assessment for a more personalized result"
    );
  }

  return {
    match: finalScore,
    reasons,
    matchedSkills,
    skillGaps,
    domainScore: Math.round(normalizedDomainScore),
    keywordScore: Math.round(keywordScore),
    isPersonalized: hasPersonalData,
  };
}

/* =========================================================
   CALCULATE CAREER MATCH
========================================================= */

export function calculateCareerMatch(
  career,
  assessmentScores = {},
  profile = {}
) {
  return getCareerMatchDetails(career, assessmentScores, profile).match;
}

/* =========================================================
   GET PERSONALIZED CAREERS
========================================================= */

export function getPersonalizedCareers(
  careers,
  assessmentScores = {},
  profile = {}
) {
  return careers
    .map((career) => {
      const details = getCareerMatchDetails(
        career,
        assessmentScores,
        profile
      );

      return {
        ...career,
        match: details.match,
        matchReasons: details.reasons,
        matchedSkills: details.matchedSkills,
        skillGaps: details.skillGaps,
        matchBreakdown: {
          domainScore: details.domainScore,
          keywordScore: details.keywordScore,
          isPersonalized: details.isPersonalized,
        },
      };
    })
    .sort((a, b) => b.match - a.match);
}

/* =========================================================
   GET TOP CAREERS
========================================================= */

export function getTopCareerMatches(
  careers,
  assessmentScores = {},
  profile = {},
  limit = 5
) {
  return getPersonalizedCareers(
    careers,
    assessmentScores,
    profile
  ).slice(0, limit);
}
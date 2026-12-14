import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";

import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

import "./CareerDNA.css";

/*
=========================================================
CAREERSAATHI — CAREER DNA ENGINE
=========================================================

Assessment
    ↓
Domain Scores
    ↓
Top Career Domains
    ↓
Career Families
    ↓
Degree / Course Suggestions
    ↓
Career Recommendations
    ↓
Personalized Insight
=========================================================
*/


const DOMAIN_DATA = {

  technology: {
    name: "Computer Science & IT",
    icon: "💻",
    color: "Technology",

    description:
      "Building software, applications, digital systems and technology products.",

    careers: [
      "Software Developer",
      "Full Stack Developer",
      "Mobile App Developer",
      "Web Developer",
      "Cloud Engineer",
      "DevOps Engineer",
      "System Engineer",
      "Solutions Architect",
    ],

    courses: [
      "B.Tech / B.E. Computer Science",
      "BCA",
      "B.Sc Computer Science",
      "Software Engineering",
      "Information Technology",
      "Cloud Computing",
      "DevOps",
    ],

    skills: [
      "Programming",
      "Data Structures",
      "Databases",
      "Web Development",
      "Git & GitHub",
      "Problem Solving",
    ],

    environment:
      "Technology companies, startups, software teams, product companies and IT services.",

  },


  ai: {
    name: "AI, Machine Learning & Data Science",
    icon: "🤖",
    color: "Artificial Intelligence",

    description:
      "Using data, mathematics and intelligent systems to solve complex problems.",

    careers: [
      "AI Engineer",
      "Machine Learning Engineer",
      "Data Scientist",
      "Data Analyst",
      "NLP Engineer",
      "Computer Vision Engineer",
      "AI Researcher",
      "Data Engineer",
    ],

    courses: [
      "B.Tech AI & ML",
      "B.Tech Data Science",
      "B.Sc Data Science",
      "BCA with AI",
      "Statistics",
      "Applied Mathematics",
      "Machine Learning",
    ],

    skills: [
      "Python",
      "Statistics",
      "Machine Learning",
      "Data Analysis",
      "NumPy",
      "Pandas",
      "SQL",
    ],

    environment:
      "AI startups, research labs, technology companies, analytics teams and data-driven organizations.",
  },


  cybersecurity: {
    name: "Cybersecurity",
    icon: "🔐",
    color: "Cybersecurity",

    description:
      "Protecting digital systems, networks, applications and information from threats.",

    careers: [
      "Cybersecurity Analyst",
      "Security Engineer",
      "SOC Analyst",
      "Penetration Tester",
      "Ethical Hacker",
      "Digital Forensics Analyst",
      "Security Consultant",
      "Incident Responder",
    ],

    courses: [
      "B.Tech Cybersecurity",
      "BCA Cybersecurity",
      "B.Sc Cybersecurity",
      "Information Security",
      "Digital Forensics",
      "Network Security",
    ],

    skills: [
      "Networking",
      "Linux",
      "Security Fundamentals",
      "Web Security",
      "SIEM",
      "Digital Forensics",
      "Threat Intelligence",
    ],

    environment:
      "Security operations centres, consulting firms, banks, technology companies and government organizations.",
  },


  engineering: {
    name: "Engineering",
    icon: "⚙️",
    color: "Engineering",

    description:
      "Designing, developing and improving machines, systems, infrastructure and technology.",

    careers: [
      "Mechanical Engineer",
      "Industrial Engineer",
      "Automotive Engineer",
      "Production Engineer",
      "Robotics Engineer",
      "Manufacturing Engineer",
      "Mechatronics Engineer",
    ],

    courses: [
      "Mechanical Engineering",
      "Industrial Engineering",
      "Automobile Engineering",
      "Mechatronics",
      "Robotics",
      "Manufacturing Engineering",
    ],

    skills: [
      "Mathematics",
      "Physics",
      "CAD",
      "Engineering Design",
      "Problem Solving",
      "Technical Analysis",
    ],

    environment:
      "Manufacturing, automotive, robotics, industrial companies and engineering organizations.",
  },


  architecture: {
    name: "Architecture & Civil Design",
    icon: "🏗️",
    color: "Architecture",

    description:
      "Designing buildings, infrastructure, spaces and sustainable environments.",

    careers: [
      "Architect",
      "Civil Engineer",
      "Structural Engineer",
      "Urban Planner",
      "Construction Manager",
      "Interior Architect",
      "Landscape Designer",
    ],

    courses: [
      "B.Arch",
      "B.Tech Civil Engineering",
      "Urban Planning",
      "Construction Management",
      "Interior Design",
      "Landscape Architecture",
    ],

    skills: [
      "Design",
      "Mathematics",
      "CAD",
      "Planning",
      "Structural Thinking",
      "Project Management",
    ],

    environment:
      "Architecture firms, construction companies, infrastructure organizations and urban development.",
  },


  electrical: {
    name: "Electrical & Electronics",
    icon: "⚡",
    color: "Electronics",

    description:
      "Working with electrical systems, electronics, communication and intelligent devices.",

    careers: [
      "Electrical Engineer",
      "Electronics Engineer",
      "Embedded Systems Engineer",
      "VLSI Engineer",
      "IoT Engineer",
      "Control Systems Engineer",
      "Telecommunications Engineer",
    ],

    courses: [
      "Electrical Engineering",
      "Electronics Engineering",
      "ECE",
      "Embedded Systems",
      "VLSI",
      "Instrumentation",
      "IoT",
    ],

    skills: [
      "Circuit Design",
      "Electronics",
      "Microcontrollers",
      "Embedded Programming",
      "Communication Systems",
      "Control Systems",
    ],

    environment:
      "Electronics companies, semiconductor companies, manufacturing, telecom and embedded systems.",
  },


  science: {
    name: "Pure Science",
    icon: "🔬",
    color: "Science",

    description:
      "Understanding natural phenomena through scientific investigation, experimentation and theory.",

    careers: [
      "Research Scientist",
      "Physicist",
      "Chemist",
      "Laboratory Scientist",
      "Scientific Analyst",
      "Science Educator",
    ],

    courses: [
      "B.Sc Physics",
      "B.Sc Chemistry",
      "B.Sc Biology",
      "B.Sc General Science",
      "M.Sc",
      "PhD",
    ],

    skills: [
      "Scientific Thinking",
      "Experimentation",
      "Research",
      "Data Analysis",
      "Mathematics",
      "Critical Thinking",
    ],

    environment:
      "Universities, research laboratories, scientific organizations and industries.",
  },


  mathematics: {
    name: "Mathematics & Statistics",
    icon: "📐",
    color: "Mathematics",

    description:
      "Using mathematical reasoning, statistics and quantitative methods to understand problems.",

    careers: [
      "Statistician",
      "Data Scientist",
      "Quantitative Analyst",
      "Actuary",
      "Mathematician",
      "Operations Research Analyst",
      "Risk Analyst",
    ],

    courses: [
      "B.Sc Mathematics",
      "B.Sc Statistics",
      "Actuarial Science",
      "Applied Mathematics",
      "Statistics",
      "Data Science",
    ],

    skills: [
      "Statistics",
      "Probability",
      "Calculus",
      "Linear Algebra",
      "Data Analysis",
      "Logical Reasoning",
    ],

    environment:
      "Finance, technology, research, analytics, insurance and academic organizations.",
  },


  biotechnology: {
    name: "Biotechnology & Life Sciences",
    icon: "🧬",
    color: "Life Sciences",

    description:
      "Combining biology, technology and laboratory science to solve problems in health, agriculture and industry.",

    careers: [
      "Biotechnologist",
      "Research Scientist",
      "Clinical Research Associate",
      "Bioinformatics Analyst",
      "Quality Control Scientist",
      "Molecular Biologist",
      "Genetics Researcher",
    ],

    courses: [
      "B.Tech Biotechnology",
      "B.Sc Biotechnology",
      "B.Sc Life Sciences",
      "Microbiology",
      "Biochemistry",
      "Genetics",
      "Bioinformatics",
    ],

    skills: [
      "Molecular Biology",
      "Laboratory Techniques",
      "Genetics",
      "Biochemistry",
      "Research",
      "Data Analysis",
    ],

    environment:
      "Research laboratories, pharmaceutical companies, biotechnology companies and universities.",
  },


  healthcare: {
    name: "Medicine & Healthcare",
    icon: "🩺",
    color: "Healthcare",

    description:
      "Improving human health through diagnosis, treatment, patient care and medical science.",

    careers: [
      "Doctor",
      "Medical Researcher",
      "Healthcare Administrator",
      "Clinical Researcher",
      "Public Health Professional",
      "Healthcare Consultant",
    ],

    courses: [
      "MBBS",
      "BDS",
      "B.Sc Nursing",
      "Physiotherapy",
      "Public Health",
      "Allied Health Sciences",
    ],

    skills: [
      "Biology",
      "Clinical Thinking",
      "Communication",
      "Empathy",
      "Decision Making",
      "Scientific Knowledge",
    ],

    environment:
      "Hospitals, clinics, research centres, healthcare companies and public health organizations.",
  },


  pharmacy: {
    name: "Pharmacy & Pharmaceutical Sciences",
    icon: "💊",
    color: "Pharmaceutical",

    description:
      "Studying medicines, drug development, formulation, quality and safe medication use.",

    careers: [
      "Clinical Pharmacist",
      "Hospital Pharmacist",
      "Pharmaceutical Scientist",
      "Drug Safety Associate",
      "Regulatory Affairs Associate",
      "Quality Control Analyst",
      "Formulation Scientist",
      "Clinical Research Associate",
    ],

    courses: [
      "B.Pharm",
      "D.Pharm",
      "M.Pharm",
      "Pharmaceutical Biotechnology",
      "Pharmacology",
      "Pharmaceutics",
      "Pharmaceutical Chemistry",
    ],

    skills: [
      "Pharmacology",
      "Pharmaceutics",
      "Drug Research",
      "Quality Control",
      "Clinical Knowledge",
      "Regulatory Knowledge",
    ],

    environment:
      "Hospitals, pharmaceutical companies, laboratories, research organizations and regulatory environments.",
  },


  psychology: {
    name: "Psychology & Behavioural Science",
    icon: "🧠",
    color: "Psychology",

    description:
      "Understanding human behaviour, cognition, emotions and mental processes.",

    careers: [
      "Psychologist",
      "Counsellor",
      "Organizational Psychologist",
      "Behavioural Researcher",
      "HR Specialist",
      "Mental Health Professional",
      "UX Researcher",
    ],

    courses: [
      "B.A Psychology",
      "B.Sc Psychology",
      "Clinical Psychology",
      "Counselling Psychology",
      "Organizational Psychology",
      "Behavioural Science",
    ],

    skills: [
      "Communication",
      "Observation",
      "Empathy",
      "Research",
      "Behaviour Analysis",
      "Critical Thinking",
    ],

    environment:
      "Hospitals, schools, organizations, research institutions, counselling centres and HR teams.",
  },


  law: {
    name: "Law & Legal Studies",
    icon: "⚖️",
    color: "Legal",

    description:
      "Interpreting laws, resolving disputes, protecting rights and supporting organizations.",

    careers: [
      "Lawyer",
      "Legal Advisor",
      "Corporate Lawyer",
      "Legal Researcher",
      "Compliance Specialist",
      "Public Prosecutor",
      "Legal Consultant",
    ],

    courses: [
      "LLB",
      "BA LLB",
      "BBA LLB",
      "B.Com LLB",
      "Corporate Law",
      "Criminal Law",
      "Cyber Law",
    ],

    skills: [
      "Legal Research",
      "Communication",
      "Argumentation",
      "Critical Thinking",
      "Writing",
      "Negotiation",
    ],

    environment:
      "Law firms, courts, corporations, government organizations and legal departments.",
  },


  business: {
    name: "Business & Management",
    icon: "💼",
    color: "Business",

    description:
      "Managing organizations, people, operations, strategy and business growth.",

    careers: [
      "Business Analyst",
      "Product Manager",
      "Project Manager",
      "HR Manager",
      "Marketing Manager",
      "Operations Manager",
      "Management Consultant",
      "Business Development Manager",
    ],

    courses: [
      "BBA",
      "BBM",
      "BMS",
      "MBA",
      "Business Analytics",
      "Management",
      "Marketing",
    ],

    skills: [
      "Leadership",
      "Communication",
      "Strategy",
      "Project Management",
      "Negotiation",
      "Business Analysis",
    ],

    environment:
      "Corporations, startups, consulting firms, financial organizations and businesses.",
  },


  finance: {
    name: "Commerce, Finance & Accounting",
    icon: "💰",
    color: "Finance",

    description:
      "Working with money, accounting, investments, financial planning and business numbers.",

    careers: [
      "Accountant",
      "Financial Analyst",
      "Investment Analyst",
      "Auditor",
      "Tax Consultant",
      "Financial Planner",
      "Banking Professional",
      "FinTech Analyst",
    ],

    courses: [
      "B.Com",
      "B.Com Honours",
      "CA",
      "CMA",
      "CS",
      "Finance",
      "Banking",
      "Financial Analytics",
    ],

    skills: [
      "Accounting",
      "Financial Analysis",
      "Excel",
      "Statistics",
      "Taxation",
      "Financial Modelling",
    ],

    environment:
      "Banks, financial institutions, accounting firms, corporations and investment organizations.",
  },


  economics: {
    name: "Economics",
    icon: "📈",
    color: "Economics",

    description:
      "Understanding markets, economies, policies, resources and financial behaviour.",

    careers: [
      "Economist",
      "Economic Analyst",
      "Policy Analyst",
      "Market Research Analyst",
      "Financial Analyst",
      "Development Economist",
    ],

    courses: [
      "B.A Economics",
      "B.Sc Economics",
      "Econometrics",
      "Financial Economics",
      "Development Economics",
      "Public Policy",
    ],

    skills: [
      "Economics",
      "Statistics",
      "Research",
      "Data Analysis",
      "Policy Analysis",
      "Critical Thinking",
    ],

    environment:
      "Government, banks, research institutions, consulting firms and international organizations.",
  },


  government: {
    name: "Government & Public Administration",
    icon: "🏛️",
    color: "Public Service",

    description:
      "Working on public policy, administration, governance and national development.",

    careers: [
      "Civil Services Officer",
      "Policy Analyst",
      "Administrative Officer",
      "Public Administrator",
      "Government Consultant",
      "Development Officer",
    ],

    courses: [
      "Political Science",
      "Public Administration",
      "Public Policy",
      "Law",
      "Economics",
      "International Relations",
    ],

    skills: [
      "General Knowledge",
      "Communication",
      "Policy Analysis",
      "Leadership",
      "Administration",
      "Decision Making",
    ],

    environment:
      "Government departments, public institutions, policy organizations and development bodies.",
  },


  defence: {
    name: "Defence, Police & Public Safety",
    icon: "🛡️",
    color: "Security",

    description:
      "Protecting people, organizations and national interests through security and public service.",

    careers: [
      "Defence Officer",
      "Police Officer",
      "Intelligence Analyst",
      "Cybersecurity Officer",
      "Forensic Investigator",
      "Security Analyst",
      "Emergency Management Professional",
    ],

    courses: [
      "Defence Studies",
      "Criminology",
      "Forensic Science",
      "Cybersecurity",
      "Law",
      "Public Administration",
    ],

    skills: [
      "Discipline",
      "Leadership",
      "Investigation",
      "Decision Making",
      "Physical Fitness",
      "Situational Awareness",
    ],

    environment:
      "Defence services, police organizations, intelligence, security and emergency response.",
  },


  education: {
    name: "Education & Teaching",
    icon: "📚",
    color: "Education",

    description:
      "Helping people learn, develop skills and reach their academic and personal potential.",

    careers: [
      "Teacher",
      "Professor",
      "Academic Researcher",
      "Instructional Designer",
      "Education Consultant",
      "Academic Counsellor",
      "EdTech Specialist",
    ],

    courses: [
      "B.Ed",
      "B.A Education",
      "B.Sc Education",
      "M.Ed",
      "Educational Psychology",
      "Instructional Design",
    ],

    skills: [
      "Communication",
      "Teaching",
      "Presentation",
      "Patience",
      "Research",
      "Mentoring",
    ],

    environment:
      "Schools, colleges, universities, EdTech companies and training organizations.",
  },


  media: {
    name: "Media, Journalism & Communication",
    icon: "📰",
    color: "Media",

    description:
      "Creating, researching and communicating information through modern media.",

    careers: [
      "Journalist",
      "Content Strategist",
      "Copywriter",
      "Public Relations Specialist",
      "Digital Media Manager",
      "News Researcher",
      "Communications Specialist",
    ],

    courses: [
      "Journalism",
      "Mass Communication",
      "Media Studies",
      "Public Relations",
      "Digital Marketing",
      "Communication Studies",
    ],

    skills: [
      "Writing",
      "Communication",
      "Research",
      "Storytelling",
      "Presentation",
      "Digital Media",
    ],

    environment:
      "News organizations, media companies, agencies, brands and digital platforms.",
  },


  design: {
    name: "Design, UX & Creative Arts",
    icon: "🎨",
    color: "Creative Design",

    description:
      "Creating visual systems, products and experiences that are useful and engaging.",

    careers: [
      "UI Designer",
      "UX Designer",
      "Product Designer",
      "Graphic Designer",
      "Visual Designer",
      "UX Researcher",
      "Brand Designer",
    ],

    courses: [
      "B.Des",
      "Graphic Design",
      "UI/UX Design",
      "Product Design",
      "Visual Communication",
      "Interaction Design",
    ],

    skills: [
      "Visual Design",
      "Typography",
      "UX Research",
      "Prototyping",
      "Figma",
      "Creative Thinking",
    ],

    environment:
      "Design studios, product companies, agencies, startups and creative organizations.",
  },


  entertainment: {
    name: "Film, Animation & Content",
    icon: "🎬",
    color: "Entertainment",

    description:
      "Creating stories, films, animation, games and digital entertainment.",

    careers: [
      "Film Director",
      "Video Editor",
      "Animator",
      "3D Artist",
      "Game Designer",
      "Screenwriter",
      "Content Creator",
      "Motion Graphics Designer",
    ],

    courses: [
      "Animation",
      "Film Making",
      "Game Design",
      "VFX",
      "3D Design",
      "Mass Communication",
      "Digital Content",
    ],

    skills: [
      "Storytelling",
      "Editing",
      "Animation",
      "Visual Design",
      "Creative Direction",
      "Communication",
    ],

    environment:
      "Film studios, animation companies, gaming companies, media agencies and digital platforms.",
  },


  agriculture: {
    name: "Agriculture & Food Sciences",
    icon: "🌱",
    color: "Agriculture",

    description:
      "Improving food production, farming, biological systems and rural development.",

    careers: [
      "Agricultural Scientist",
      "Agronomist",
      "Food Technologist",
      "Agricultural Officer",
      "Agri-Business Manager",
      "Plant Scientist",
      "Food Quality Analyst",
    ],

    courses: [
      "B.Sc Agriculture",
      "Agronomy",
      "Horticulture",
      "Food Technology",
      "Agricultural Biotechnology",
      "Food Science",
    ],

    skills: [
      "Biology",
      "Agricultural Science",
      "Research",
      "Data Analysis",
      "Sustainability",
      "Field Work",
    ],

    environment:
      "Agricultural organizations, food industries, research institutions and rural development.",
  },


  environment: {
    name: "Environment & Sustainability",
    icon: "🌍",
    color: "Sustainability",

    description:
      "Solving environmental challenges through science, technology, policy and sustainable design.",

    careers: [
      "Environmental Scientist",
      "Sustainability Consultant",
      "Environmental Engineer",
      "Climate Analyst",
      "Conservation Scientist",
      "Environmental Policy Analyst",
    ],

    courses: [
      "Environmental Science",
      "Environmental Engineering",
      "Ecology",
      "Climate Science",
      "Sustainability",
      "Environmental Management",
    ],

    skills: [
      "Environmental Science",
      "Research",
      "Data Analysis",
      "Sustainability",
      "Policy",
      "Scientific Thinking",
    ],

    environment:
      "Research institutions, government, sustainability teams, NGOs and environmental organizations.",
  },


  hospitality: {
    name: "Hospitality & Tourism",
    icon: "🏨",
    color: "Hospitality",

    description:
      "Creating excellent travel, hospitality, food and customer experiences.",

    careers: [
      "Hotel Manager",
      "Event Manager",
      "Travel Consultant",
      "Tourism Manager",
      "Restaurant Manager",
      "Hospitality Consultant",
      "Guest Experience Manager",
    ],

    courses: [
      "Hotel Management",
      "Hospitality Management",
      "Tourism Management",
      "Culinary Arts",
      "Event Management",
    ],

    skills: [
      "Communication",
      "Customer Service",
      "Leadership",
      "Organization",
      "Problem Solving",
      "Event Management",
    ],

    environment:
      "Hotels, resorts, airlines, travel companies, restaurants and event organizations.",
  },


  aviation: {
    name: "Aviation & Travel",
    icon: "✈️",
    color: "Aviation",

    description:
      "Working with aviation operations, travel, aircraft and passenger experiences.",

    careers: [
      "Pilot",
      "Aviation Manager",
      "Airport Operations Manager",
      "Cabin Crew",
      "Aviation Safety Specialist",
      "Travel Manager",
      "Airline Operations Specialist",
    ],

    courses: [
      "Commercial Pilot Training",
      "Aviation Management",
      "Airport Management",
      "Aviation Safety",
      "Travel & Tourism",
    ],

    skills: [
      "Communication",
      "Discipline",
      "Situational Awareness",
      "Customer Service",
      "Operations",
      "Decision Making",
    ],

    environment:
      "Airlines, airports, aviation organizations, travel companies and aviation services.",
  },


  sports: {
    name: "Sports & Fitness",
    icon: "🏃",
    color: "Sports",

    description:
      "Working with physical performance, sports, fitness, health and athletic development.",

    careers: [
      "Professional Athlete",
      "Fitness Trainer",
      "Sports Coach",
      "Sports Psychologist",
      "Sports Manager",
      "Strength & Conditioning Coach",
      "Sports Analyst",
    ],

    courses: [
      "Physical Education",
      "Sports Science",
      "Fitness Training",
      "Sports Management",
      "Exercise Science",
      "Sports Psychology",
    ],

    skills: [
      "Fitness",
      "Discipline",
      "Coaching",
      "Communication",
      "Performance Analysis",
      "Leadership",
    ],

    environment:
      "Sports academies, fitness centres, professional teams, schools and sports organizations.",
  },


  research: {
    name: "Research & Academia",
    icon: "🧪",
    color: "Research",

    description:
      "Discovering new knowledge through systematic investigation, experimentation and analysis.",

    careers: [
      "Research Scientist",
      "Academic Researcher",
      "Research Associate",
      "R&D Scientist",
      "Research Analyst",
      "University Professor",
    ],

    courses: [
      "B.Sc",
      "B.Tech",
      "M.Sc",
      "M.Tech",
      "PhD",
      "Research Methodology",
    ],

    skills: [
      "Research",
      "Scientific Thinking",
      "Data Analysis",
      "Writing",
      "Experimentation",
      "Critical Thinking",
    ],

    environment:
      "Universities, research laboratories, R&D departments and scientific institutions.",
  },


  entrepreneurship: {
    name: "Entrepreneurship",
    icon: "🚀",
    color: "Entrepreneurship",

    description:
      "Building new products, companies and solutions around real-world problems.",

    careers: [
      "Founder",
      "Startup Entrepreneur",
      "Product Founder",
      "Business Owner",
      "Startup Operator",
      "Innovation Consultant",
      "Venture Builder",
    ],

    courses: [
      "Entrepreneurship",
      "BBA",
      "MBA",
      "Business Management",
      "Innovation",
      "Startup Management",
    ],

    skills: [
      "Leadership",
      "Communication",
      "Problem Solving",
      "Sales",
      "Strategy",
      "Financial Thinking",
    ],

    environment:
      "Startups, businesses, innovation labs, incubators and entrepreneurial ecosystems.",
  },


  social: {
    name: "Social Work & Development",
    icon: "🤝",
    color: "Social Impact",

    description:
      "Working with communities, social development, welfare and meaningful public impact.",

    careers: [
      "Social Worker",
      "NGO Professional",
      "Community Development Officer",
      "Development Consultant",
      "Humanitarian Worker",
      "Social Researcher",
      "CSR Professional",
    ],

    courses: [
      "BSW",
      "Social Work",
      "Development Studies",
      "Public Policy",
      "Sociology",
      "Community Development",
    ],

    skills: [
      "Empathy",
      "Communication",
      "Research",
      "Leadership",
      "Community Engagement",
      "Problem Solving",
    ],

    environment:
      "NGOs, government organizations, CSR teams, development organizations and communities.",
  },


  vocational: {
    name: "Vocational & Skilled Careers",
    icon: "🛠️",
    color: "Skilled Careers",

    description:
      "Practical, technical and hands-on careers that solve real-world problems.",

    careers: [
      "Electrician",
      "Technician",
      "Automotive Technician",
      "Machine Operator",
      "Welder",
      "HVAC Technician",
      "Industrial Technician",
      "Skilled Trades Professional",
    ],

    courses: [
      "ITI",
      "Diploma",
      "Polytechnic",
      "Electrical Trades",
      "Mechanical Trades",
      "Automotive",
      "Technical Certification",
    ],

    skills: [
      "Hands-on Skills",
      "Technical Knowledge",
      "Repair",
      "Safety",
      "Problem Solving",
      "Practical Thinking",
    ],

    environment:
      "Workshops, manufacturing, construction, maintenance and technical industries.",
  },

};


/*
=========================================================
COMPONENT
=========================================================
*/

function CareerDNA() {

  const navigate = useNavigate();

  const { currentUser } = useAuth();

  const [assessment, setAssessment] =
    useState(null);

  const [saving, setSaving] =
    useState(true);

  const [saved, setSaved] =
    useState(false);

  const [activeDomain, setActiveDomain] =
    useState(null);


  /*
  =======================================================
  LOAD ASSESSMENT
  =======================================================
  */

  useEffect(() => {

    try {

      const stored =
        localStorage.getItem(
          "careerSaathiAssessmentResult"
        );

      if (!stored) {

        navigate("/assessment");

        return;

      }

      const parsed =
        JSON.parse(stored);

      setAssessment(parsed);

    } catch (error) {

      console.error(
        "Career DNA loading error:",
        error
      );

      navigate("/assessment");

    }

  }, [navigate]);


  /*
  =======================================================
  RANK DOMAINS
  =======================================================
  */

  const rankedDomains = useMemo(() => {

    if (!assessment?.scores) {
      return [];
    }

    return Object.entries(
      assessment.scores
    )
      .filter(
        ([domain]) =>
          DOMAIN_DATA[domain]
      )
      .map(
        ([domain, score]) => ({
          domain,
          score,
          ...DOMAIN_DATA[domain],
        })
      )
      .sort(
        (a, b) =>
          b.score - a.score
      );

  }, [assessment]);


  const topDomains =
    rankedDomains.slice(0, 5);


  /*
  =======================================================
  TOP CAREERS
  =======================================================
  */

  const careerRecommendations =
    useMemo(() => {

      const careers = [];

      rankedDomains
        .slice(0, 8)
        .forEach((domain) => {

          domain.careers
            .slice(0, 3)
            .forEach((career) => {

              careers.push({

                career,

                domain:
                  domain.name,

                icon:
                  domain.icon,

                score:
                  domain.score,

                domainKey:
                  domain.domain,

              });

            });

        });


      /*
        Remove duplicate career names.
      */

      return careers.filter(
        (career, index, array) =>
          array.findIndex(
            (item) =>
              item.career ===
              career.career
          ) === index
      );

    }, [rankedDomains]);


  /*
  =======================================================
  PERSONALIZED SUMMARY
  =======================================================
  */

  const summary = useMemo(() => {

    if (!topDomains.length) {

      return {
        title:
          "Your Career DNA is ready to discover.",
        text:
          "Complete the assessment to unlock your personalized career direction.",
      };

    }

    const first =
      topDomains[0];

    const second =
      topDomains[1];

    return {

      title:
        `Your strongest direction is ${first.name}.`,

      text:
        `Your responses show a strong alignment with ${first.name}${
          second
            ? `, with additional interest in ${second.name}`
            : ""
        }. CareerSaathi can use these signals to build a more personalized career path for you.`,

    };

  }, [topDomains]);


  /*
  =======================================================
  SAVE TO FIRESTORE
  =======================================================
  */

  useEffect(() => {

    const saveDNA = async () => {

      if (
        !assessment ||
        !currentUser
      ) {

        setSaving(false);

        return;

      }

      try {

        setSaving(true);

        const dnaData = {

          version:
            assessment.version || 2,

          completedAt:
            assessment.completedAt ||
            new Date().toISOString(),

          scores:
            assessment.scores || {},

          rankedDomains:
            rankedDomains.map(
              ({
                domain,
                score,
              }) => ({
                domain,
                score,
              })
            ),

          topDomains:
            topDomains.map(
              ({
                domain,
                name,
                score,
              }) => ({
                domain,
                name,
                score,
              })
            ),

          recommendedCareers:
            careerRecommendations
              .slice(0, 12),

          updatedAt:
            new Date().toISOString(),

        };


        await setDoc(

          doc(
            db,
            "users",
            currentUser.uid
          ),

          {
            careerDNA: dnaData,
          },

          {
            merge: true,
          }

        );


        localStorage.setItem(

          "careerSaathiCareerDNA",

          JSON.stringify(
            dnaData
          )

        );

        setSaved(true);

      } catch (error) {

        console.error(
          "Career DNA save error:",
          error
        );

      } finally {

        setSaving(false);

      }

    };


    saveDNA();

  }, [
    assessment,
    currentUser,
    rankedDomains,
    topDomains,
    careerRecommendations,
  ]);


  /*
  =======================================================
  DOMAIN DETAIL
  =======================================================
  */

  const selectedDomain =
    activeDomain
      ? DOMAIN_DATA[activeDomain]
      : null;


  /*
  =======================================================
  LOADING
  =======================================================
  */

  if (!assessment) {

    return (

      <div className="career-dna-loading">

        <div className="dna-loader">

          <span></span>
          <span></span>
          <span></span>

        </div>

        <p>
          Building your Career DNA...
        </p>

      </div>

    );

  }


  /*
  =======================================================
  MAIN UI
  =======================================================
  */

  return (

    <div className="career-dna-page">


      {/* BACKGROUND */}

      <div className="dna-glow dna-glow-one"></div>

      <div className="dna-glow dna-glow-two"></div>


      {/* NAVBAR */}

      <nav className="dna-nav">

        <button
          className="dna-back"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          ← Dashboard
        </button>


        <div className="dna-brand">

          <span>✦</span>

          Career<span>Saathi</span>

        </div>


        <div className="dna-status">

          {saving
            ? "Saving..."
            : saved
            ? "✓ Saved"
            : "Career DNA"}

        </div>

      </nav>


      {/* HERO */}

      <section className="dna-hero">

        <div className="dna-badge">

          ✦ PERSONALIZED CAREER INTELLIGENCE

        </div>


        <h1>

          Your Career
          <span> DNA</span>

        </h1>


        <p>

          Your assessment has been transformed
          into a personalized map of career
          possibilities.

        </p>


        <div className="dna-summary-card">

          <div className="summary-icon">

            🧬

          </div>


          <div>

            <h2>
              {summary.title}
            </h2>

            <p>
              {summary.text}
            </p>

          </div>

        </div>

      </section>


      {/* TOP MATCHES */}

      <section className="dna-section">

        <div className="section-heading">

          <div>

            <span>
              YOUR STRONGEST DIRECTIONS
            </span>

            <h2>
              Top Career Domains
            </h2>

          </div>

          <p>
            Based on your assessment responses
          </p>

        </div>


        <div className="domain-grid">

          {topDomains.map(
            (domain, index) => (

              <button
                key={domain.domain}
                className={
                  `domain-card ${
                    index === 0
                      ? "domain-card-primary"
                      : ""
                  }`
                }
                onClick={() =>
                  setActiveDomain(
                    domain.domain
                  )
                }
              >

                <div className="domain-rank">

                  #{index + 1}

                </div>


                <div className="domain-icon">

                  {domain.icon}

                </div>


                <div className="domain-info">

                  <h3>
                    {domain.name}
                  </h3>

                  <p>
                    {domain.description}
                  </p>

                </div>


                <div className="domain-score">

                  <strong>
                    {domain.score}%
                  </strong>

                  <span>
                    match
                  </span>

                </div>


                <div className="domain-progress">

                  <div
                    style={{
                      width:
                        `${domain.score}%`,
                    }}
                  ></div>

                </div>

              </button>

            )
          )}

        </div>

      </section>


      {/* CAREER RECOMMENDATIONS */}

      <section className="dna-section">

        <div className="section-heading">

          <div>

            <span>
              CAREER POSSIBILITIES
            </span>

            <h2>
              Careers worth exploring
            </h2>

          </div>

          <button
            className="explore-all-btn"
            onClick={() =>
              navigate("/careers")
            }
          >
            Explore all careers →
          </button>

        </div>


        <div className="career-recommendation-grid">

          {careerRecommendations
            .slice(0, 12)
            .map(
              (item, index) => (

                <div
                  className="career-recommendation"
                  key={`${item.career}-${index}`}
                >

                  <div className="recommendation-top">

                    <span className="recommendation-icon">

                      {item.icon}

                    </span>

                    <span className="recommendation-score">

                      {item.score}%

                    </span>

                  </div>


                  <h3>
                    {item.career}
                  </h3>


                  <p>
                    {item.domain}
                  </p>


                  <button
                    onClick={() =>
                      navigate(
                        `/careers`
                      )
                    }
                  >
                    Explore career →
                  </button>

                </div>

              )
            )}

        </div>

      </section>


      {/* CAREER DNA SIGNALS */}

      <section className="dna-section">

        <div className="section-heading">

          <div>

            <span>
              YOUR CAREER SIGNALS
            </span>

            <h2>
              What your answers suggest
            </h2>

          </div>

        </div>


        <div className="signals-grid">

          <div className="signal-card">

            <div>🎯</div>

            <h3>
              Primary Direction
            </h3>

            <strong>
              {topDomains[0]?.name}
            </strong>

            <p>
              This is currently your
              strongest career domain based
              on your assessment responses.
            </p>

          </div>


          <div className="signal-card">

            <div>🧭</div>

            <h3>
              Secondary Direction
            </h3>

            <strong>
              {topDomains[1]?.name ||
                "Still discovering"}
            </strong>

            <p>
              A second area that may complement
              your primary career direction.
            </p>

          </div>


          <div className="signal-card">

            <div>🚀</div>

            <h3>
              Career Potential
            </h3>

            <strong>
              {topDomains[0]?.score || 0}%
            </strong>

            <p>
              Relative alignment with your
              strongest career domain.
            </p>

          </div>

        </div>

      </section>


      {/* COURSE EXPLORER */}

      <section className="dna-section">

        <div className="section-heading">

          <div>

            <span>
              ACADEMIC PATHWAYS
            </span>

            <h2>
              Courses you can explore
            </h2>

          </div>

          <p>
            Start with your strongest domains
          </p>

        </div>


        <div className="course-pathways">

          {topDomains
            .slice(0, 4)
            .map((domain) => (

              <div
                className="course-pathway"
                key={domain.domain}
              >

                <div className="pathway-header">

                  <span>
                    {domain.icon}
                  </span>

                  <div>

                    <h3>
                      {domain.name}
                    </h3>

                    <small>
                      {domain.score}% match
                    </small>

                  </div>

                </div>


                <div className="course-list">

                  {domain.courses
                    .slice(0, 6)
                    .map(
                      (course) => (

                        <span
                          key={course}
                        >
                          {course}
                        </span>

                      )
                    )}

                </div>

              </div>

            ))}

        </div>

      </section>


      {/* SKILLS */}

      <section className="dna-section">

        <div className="section-heading">

          <div>

            <span>
              FUTURE SKILLS
            </span>

            <h2>
              Skills worth building
            </h2>

          </div>

          <p>
            Based on your strongest directions
          </p>

        </div>


        <div className="skills-cloud">

          {[
            ...new Set(
              topDomains.flatMap(
                (domain) =>
                  domain.skills
              )
            ),
          ]
            .slice(0, 24)
            .map((skill) => (

              <span
                key={skill}
              >
                ✦ {skill}
              </span>

            ))}

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="dna-final">

        <div className="dna-final-icon">

          ✦

        </div>


        <div>

          <span>
            NEXT STEP
          </span>

          <h2>
            Turn your Career DNA into a roadmap.
          </h2>

          <p>
            CareerSaathi can now use your
            strongest career directions to build
            a step-by-step learning and career
            roadmap.
          </p>

        </div>


        <button
          onClick={() =>
            navigate("/roadmap")
          }
        >
          Build My Roadmap →
        </button>

      </section>


      {/* DOMAIN MODAL */}

      {selectedDomain && (

        <div
          className="dna-modal-overlay"
          onClick={() =>
            setActiveDomain(null)
          }
        >

          <div
            className="dna-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setActiveDomain(null)
              }
            >
              ×
            </button>


            <div className="modal-icon">

              {selectedDomain.icon}

            </div>


            <span className="modal-eyebrow">

              CAREER DOMAIN

            </span>


            <h2>
              {selectedDomain.name}
            </h2>


            <p>
              {selectedDomain.description}
            </p>


            <h3>
              Careers
            </h3>

            <div className="modal-tags">

              {selectedDomain.careers.map(
                (career) => (

                  <span key={career}>
                    {career}
                  </span>

                )
              )}

            </div>


            <h3>
              Suggested courses
            </h3>

            <div className="modal-tags">

              {selectedDomain.courses.map(
                (course) => (

                  <span key={course}>
                    {course}
                  </span>

                )
              )}

            </div>


            <h3>
              Important skills
            </h3>

            <div className="modal-tags">

              {selectedDomain.skills.map(
                (skill) => (

                  <span key={skill}>
                    {skill}
                  </span>

                )
              )}

            </div>


            <button
              className="modal-roadmap-btn"
              onClick={() =>
                navigate(
                  `/roadmap?career=${encodeURIComponent(
                    selectedDomain.careers[0]
                  )}`
                )
              }
            >
              Explore Roadmap →
            </button>

          </div>

        </div>

      )}

    </div>

  );

}


export default CareerDNA;
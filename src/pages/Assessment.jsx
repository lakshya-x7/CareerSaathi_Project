import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { auth, db } from "../firebase";
import "./Assessment.css";

/*
=========================================================
CAREERSAATHI — ADVANCED CAREER DISCOVERY ASSESSMENT
=========================================================

This assessment evaluates:

• Career interests
• Problem-solving style
• Academic preferences
• Work environment
• Learning style
• Strengths
• Motivation
• Leadership
• Creativity
• Technical inclination
• People orientation
• Research orientation
• Entrepreneurship
• Social impact
• Practical / hands-on preference
• Career stability
• Communication
• Analytical thinking

Major domains covered:

Technology
AI / Data
Cybersecurity
Engineering
Architecture
Science
Biotechnology
Healthcare
Pharmacy
Psychology
Law
Business
Finance
Economics
Government
Defence
Education
Media
Design
Animation
Agriculture
Environment
Hospitality
Tourism
Aviation
Sports
Research
Entrepreneurship
Social Work
Vocational Careers
=========================================================
*/


const DOMAIN_NAMES = {
  technology: "Computer Science & IT",
  ai: "AI / Machine Learning / Data Science",
  cybersecurity: "Cybersecurity",
  engineering: "Engineering",
  architecture: "Architecture & Civil Design",
  electrical: "Electrical & Electronics",
  science: "Pure Science",
  mathematics: "Mathematics & Statistics",
  biotechnology: "Biotechnology & Life Sciences",
  healthcare: "Medicine & Healthcare",
  pharmacy: "Pharmacy & Pharmaceutical Sciences",
  psychology: "Psychology & Behavioural Science",
  law: "Law & Legal Studies",
  business: "Business & Management",
  finance: "Commerce, Finance & Accounting",
  economics: "Economics",
  government: "Government & Public Administration",
  defence: "Defence, Police & Public Safety",
  education: "Education & Teaching",
  media: "Media, Journalism & Communication",
  design: "Design, UX & Creative Arts",
  entertainment: "Film, Animation & Content",
  agriculture: "Agriculture & Food Sciences",
  environment: "Environment & Sustainability",
  hospitality: "Hospitality & Tourism",
  aviation: "Aviation & Travel",
  sports: "Sports & Fitness",
  research: "Research & Academia",
  entrepreneurship: "Entrepreneurship",
  social: "Social Work & Development",
  vocational: "Vocational & Skilled Careers",
};


/*
=========================================================
QUESTION BANK
=========================================================
*/

const questions = [

  // =====================================================
  // INTEREST
  // =====================================================

  {
    category: "CAREER INTEREST",
    question:
      "Which kind of work would you naturally enjoy spending hours doing?",
    options: [
      {
        text: "Building software, apps, websites or digital systems",
        domains: ["technology", "ai", "cybersecurity"],
      },
      {
        text: "Understanding the human body, health and diseases",
        domains: ["healthcare", "pharmacy", "biotechnology"],
      },
      {
        text: "Managing people, money, organizations or businesses",
        domains: ["business", "finance", "economics"],
      },
      {
        text: "Creating visual, artistic, media or creative experiences",
        domains: ["design", "entertainment", "media"],
      },
    ],
  },

  {
    category: "ACADEMIC INTEREST",
    question:
      "Which subject group would you be most excited to study deeply?",
    options: [
      {
        text: "Computer Science, Programming, AI or Cybersecurity",
        domains: ["technology", "ai", "cybersecurity"],
      },
      {
        text: "Biology, Chemistry, Medicine or Pharmaceutical Science",
        domains: ["healthcare", "pharmacy", "biotechnology"],
      },
      {
        text: "Mathematics, Physics, Engineering or Electronics",
        domains: ["mathematics", "science", "engineering", "electrical"],
      },
      {
        text: "Economics, Business, Law, Psychology or Social Science",
        domains: ["economics", "business", "law", "psychology", "social"],
      },
    ],
  },

  // =====================================================
  // TECHNOLOGY
  // =====================================================

  {
    category: "TECHNOLOGY",
    question:
      "Which technology challenge sounds most interesting?",
    options: [
      {
        text: "Developing applications and software",
        domains: ["technology"],
      },
      {
        text: "Training intelligent systems and analysing data",
        domains: ["ai", "mathematics"],
      },
      {
        text: "Protecting systems from cyber attacks",
        domains: ["cybersecurity"],
      },
      {
        text: "Designing physical machines and technical systems",
        domains: ["engineering", "electrical"],
      },
    ],
  },

  {
    category: "DIGITAL FUTURE",
    question:
      "Which future technology would you most like to work with?",
    options: [
      {
        text: "Artificial Intelligence and autonomous systems",
        domains: ["ai", "technology"],
      },
      {
        text: "Cybersecurity, ethical hacking and digital forensics",
        domains: ["cybersecurity"],
      },
      {
        text: "Robotics, electronics and smart machines",
        domains: ["engineering", "electrical"],
      },
      {
        text: "Digital products, UX and interactive experiences",
        domains: ["design", "technology"],
      },
    ],
  },

  // =====================================================
  // ENGINEERING
  // =====================================================

  {
    category: "ENGINEERING",
    question:
      "Which engineering problem would you prefer to solve?",
    options: [
      {
        text: "Software, algorithms and computer systems",
        domains: ["technology", "ai"],
      },
      {
        text: "Machines, manufacturing and mechanical systems",
        domains: ["engineering"],
      },
      {
        text: "Electric circuits, electronics and communication systems",
        domains: ["electrical", "engineering"],
      },
      {
        text: "Buildings, infrastructure, transportation and cities",
        domains: ["architecture", "engineering"],
      },
    ],
  },

  {
    category: "DESIGN & BUILD",
    question:
      "What would you rather create?",
    options: [
      {
        text: "A digital product or software platform",
        domains: ["technology", "design"],
      },
      {
        text: "A building, structure or urban space",
        domains: ["architecture", "engineering"],
      },
      {
        text: "A machine, device or industrial product",
        domains: ["engineering", "electrical"],
      },
      {
        text: "A beautiful visual or user experience",
        domains: ["design", "entertainment"],
      },
    ],
  },

  // =====================================================
  // SCIENCE
  // =====================================================

  {
    category: "PURE SCIENCE",
    question:
      "Which scientific activity sounds most rewarding?",
    options: [
      {
        text: "Conducting experiments and discovering how nature works",
        domains: ["science", "research"],
      },
      {
        text: "Working with mathematical models and numerical patterns",
        domains: ["mathematics", "research"],
      },
      {
        text: "Studying living organisms, cells and genetics",
        domains: ["biotechnology", "research"],
      },
      {
        text: "Applying science to health and medicines",
        domains: ["healthcare", "pharmacy"],
      },
    ],
  },

  {
    category: "RESEARCH",
    question:
      "How do you feel about spending months investigating one difficult question?",
    options: [
      {
        text: "I would love discovering something nobody has understood",
        domains: ["research", "science", "biotechnology"],
      },
      {
        text: "I would enjoy solving computational or mathematical problems",
        domains: ["ai", "mathematics", "technology"],
      },
      {
        text: "I would enjoy laboratory and experimental work",
        domains: ["biotechnology", "pharmacy", "science"],
      },
      {
        text: "I prefer applying existing knowledge to practical problems",
        domains: ["engineering", "business", "healthcare"],
      },
    ],
  },

  // =====================================================
  // HEALTHCARE
  // =====================================================

  {
    category: "HEALTHCARE",
    question:
      "Which healthcare role sounds closest to your personality?",
    options: [
      {
        text: "Diagnosing diseases and directly treating patients",
        domains: ["healthcare"],
      },
      {
        text: "Developing, studying and managing medicines",
        domains: ["pharmacy"],
      },
      {
        text: "Understanding cells, genetics and biological processes",
        domains: ["biotechnology"],
      },
      {
        text: "Understanding behaviour, emotions and mental wellbeing",
        domains: ["psychology", "healthcare"],
      },
    ],
  },

  {
    category: "PHARMACEUTICAL SCIENCE",
    question:
      "Which pharmaceutical activity would interest you most?",
    options: [
      {
        text: "Drug discovery and formulation",
        domains: ["pharmacy", "research"],
      },
      {
        text: "Clinical and patient-focused pharmacy",
        domains: ["pharmacy", "healthcare"],
      },
      {
        text: "Pharmaceutical manufacturing and quality",
        domains: ["pharmacy", "engineering"],
      },
      {
        text: "Pharmacology, biotechnology and drug research",
        domains: ["pharmacy", "biotechnology", "research"],
      },
    ],
  },

  // =====================================================
  // PSYCHOLOGY
  // =====================================================

  {
    category: "HUMAN BEHAVIOUR",
    question:
      "What would you most enjoy understanding?",
    options: [
      {
        text: "How people think, learn and behave",
        domains: ["psychology", "education"],
      },
      {
        text: "How societies, cultures and communities work",
        domains: ["social", "psychology"],
      },
      {
        text: "How organizations and employees behave",
        domains: ["business", "psychology"],
      },
      {
        text: "How communication influences people",
        domains: ["media", "psychology", "business"],
      },
    ],
  },

  // =====================================================
  // BUSINESS / FINANCE
  // =====================================================

  {
    category: "BUSINESS",
    question:
      "Which business challenge sounds most exciting?",
    options: [
      {
        text: "Starting and growing a company",
        domains: ["entrepreneurship", "business"],
      },
      {
        text: "Managing teams, operations and strategy",
        domains: ["business"],
      },
      {
        text: "Understanding investments, accounting and financial systems",
        domains: ["finance", "economics"],
      },
      {
        text: "Understanding customers, markets and branding",
        domains: ["business", "media", "psychology"],
      },
    ],
  },

  {
    category: "FINANCE",
    question:
      "Which activity sounds most interesting?",
    options: [
      {
        text: "Analysing financial statements and accounting",
        domains: ["finance"],
      },
      {
        text: "Studying markets, investments and risk",
        domains: ["finance", "economics"],
      },
      {
        text: "Understanding national economies and policies",
        domains: ["economics", "government"],
      },
      {
        text: "Building financial products or fintech systems",
        domains: ["finance", "technology", "business"],
      },
    ],
  },

  // =====================================================
  // LAW / GOVERNMENT
  // =====================================================

  {
    category: "LAW",
    question:
      "Which activity would you prefer?",
    options: [
      {
        text: "Arguing cases and interpreting laws",
        domains: ["law"],
      },
      {
        text: "Researching legal documents and regulations",
        domains: ["law", "research"],
      },
      {
        text: "Working on corporate contracts and business law",
        domains: ["law", "business"],
      },
      {
        text: "Working on constitutional, civil or social justice issues",
        domains: ["law", "government", "social"],
      },
    ],
  },

  {
    category: "PUBLIC SERVICE",
    question:
      "What kind of contribution appeals to you most?",
    options: [
      {
        text: "Designing policies and improving public systems",
        domains: ["government", "economics"],
      },
      {
        text: "Protecting citizens and maintaining public safety",
        domains: ["defence", "government"],
      },
      {
        text: "Working for social development and communities",
        domains: ["social", "government"],
      },
      {
        text: "Managing public organizations and administration",
        domains: ["government", "business"],
      },
    ],
  },

  // =====================================================
  // DEFENCE / POLICE
  // =====================================================

  {
    category: "DEFENCE & SECURITY",
    question:
      "Which environment would you handle best?",
    options: [
      {
        text: "Disciplined, physically demanding and mission-oriented",
        domains: ["defence"],
      },
      {
        text: "Investigative and evidence-based",
        domains: ["defence", "cybersecurity", "law"],
      },
      {
        text: "Technology-driven security operations",
        domains: ["cybersecurity", "defence", "technology"],
      },
      {
        text: "Emergency response and public safety",
        domains: ["defence", "healthcare", "government"],
      },
    ],
  },

  // =====================================================
  // EDUCATION
  // =====================================================

  {
    category: "EDUCATION",
    question:
      "How would you feel about teaching someone a difficult concept?",
    options: [
      {
        text: "I would genuinely enjoy it",
        domains: ["education", "psychology"],
      },
      {
        text: "I prefer mentoring or coaching",
        domains: ["education", "sports", "psychology"],
      },
      {
        text: "I prefer researching how people learn",
        domains: ["education", "psychology", "research"],
      },
      {
        text: "I prefer building technology for education",
        domains: ["technology", "education", "ai"],
      },
    ],
  },

  // =====================================================
  // MEDIA
  // =====================================================

  {
    category: "MEDIA & COMMUNICATION",
    question:
      "Which activity would you most enjoy?",
    options: [
      {
        text: "Writing articles, news or investigative stories",
        domains: ["media", "law", "social"],
      },
      {
        text: "Creating videos, podcasts or digital content",
        domains: ["media", "entertainment"],
      },
      {
        text: "Public speaking, presenting and communication",
        domains: ["media", "business", "education"],
      },
      {
        text: "Advertising, branding and marketing campaigns",
        domains: ["media", "business", "psychology"],
      },
    ],
  },

  // =====================================================
  // DESIGN
  // =====================================================

  {
    category: "DESIGN",
    question:
      "What would you enjoy creating most?",
    options: [
      {
        text: "User interfaces and digital experiences",
        domains: ["design", "technology"],
      },
      {
        text: "Buildings, spaces and architectural concepts",
        domains: ["architecture", "design"],
      },
      {
        text: "Graphics, illustrations and visual identities",
        domains: ["design", "entertainment"],
      },
      {
        text: "Products, objects and physical experiences",
        domains: ["design", "engineering"],
      },
    ],
  },

  // =====================================================
  // FILM / ANIMATION
  // =====================================================

  {
    category: "CREATIVE MEDIA",
    question:
      "Which creative project would excite you most?",
    options: [
      {
        text: "Making a film or documentary",
        domains: ["entertainment", "media"],
      },
      {
        text: "Creating animation or 3D worlds",
        domains: ["entertainment", "design"],
      },
      {
        text: "Writing stories, scripts or concepts",
        domains: ["media", "entertainment"],
      },
      {
        text: "Building interactive games or digital experiences",
        domains: ["technology", "design", "entertainment"],
      },
    ],
  },

  // =====================================================
  // AGRICULTURE / ENVIRONMENT
  // =====================================================

  {
    category: "AGRICULTURE",
    question:
      "Which challenge would interest you most?",
    options: [
      {
        text: "Improving farming through technology",
        domains: ["agriculture", "technology", "ai"],
      },
      {
        text: "Plant science, genetics and biotechnology",
        domains: ["agriculture", "biotechnology"],
      },
      {
        text: "Food production and quality",
        domains: ["agriculture", "science"],
      },
      {
        text: "Agricultural business and rural development",
        domains: ["agriculture", "business", "social"],
      },
    ],
  },

  {
    category: "ENVIRONMENT",
    question:
      "Which environmental problem would you most like to solve?",
    options: [
      {
        text: "Climate change and sustainability",
        domains: ["environment", "science"],
      },
      {
        text: "Pollution and waste management",
        domains: ["environment", "engineering"],
      },
      {
        text: "Biodiversity and conservation",
        domains: ["environment", "biotechnology"],
      },
      {
        text: "Sustainable cities and infrastructure",
        domains: ["environment", "architecture", "engineering"],
      },
    ],
  },

  // =====================================================
  // HOSPITALITY / TOURISM
  // =====================================================

  {
    category: "HOSPITALITY",
    question:
      "Which environment would you enjoy most?",
    options: [
      {
        text: "Hotels, resorts and guest experiences",
        domains: ["hospitality"],
      },
      {
        text: "Travel planning and tourism",
        domains: ["hospitality", "aviation"],
      },
      {
        text: "Food, culinary and restaurant operations",
        domains: ["hospitality"],
      },
      {
        text: "Managing large events and experiences",
        domains: ["hospitality", "business", "media"],
      },
    ],
  },

  // =====================================================
  // AVIATION
  // =====================================================

  {
    category: "AVIATION & TRAVEL",
    question:
      "Which part of aviation interests you most?",
    options: [
      {
        text: "Aircraft, aviation technology and operations",
        domains: ["aviation", "engineering"],
      },
      {
        text: "Flying and cockpit-related careers",
        domains: ["aviation"],
      },
      {
        text: "Airport management and aviation business",
        domains: ["aviation", "business"],
      },
      {
        text: "Passenger services and travel experiences",
        domains: ["aviation", "hospitality"],
      },
    ],
  },

  // =====================================================
  // SPORTS
  // =====================================================

  {
    category: "SPORTS & FITNESS",
    question:
      "Which role sounds most interesting?",
    options: [
      {
        text: "Professional athlete or competitive sports",
        domains: ["sports"],
      },
      {
        text: "Fitness, strength and physical training",
        domains: ["sports", "healthcare"],
      },
      {
        text: "Sports psychology and performance",
        domains: ["sports", "psychology"],
      },
      {
        text: "Sports management and business",
        domains: ["sports", "business"],
      },
    ],
  },

  // =====================================================
  // VOCATIONAL
  // =====================================================

  {
    category: "PRACTICAL SKILLS",
    question:
      "Which type of work would you prefer?",
    options: [
      {
        text: "Hands-on technical repair and maintenance",
        domains: ["vocational", "engineering"],
      },
      {
        text: "Electrical, electronics or machine work",
        domains: ["vocational", "electrical"],
      },
      {
        text: "Automotive, manufacturing or mechanical work",
        domains: ["vocational", "engineering"],
      },
      {
        text: "Craft, construction or practical creative work",
        domains: ["vocational", "architecture", "design"],
      },
    ],
  },

  // =====================================================
  // WORK STYLE
  // =====================================================

  {
    category: "WORK STYLE",
    question:
      "Which working environment sounds most comfortable?",
    options: [
      {
        text: "A technology-driven office or digital environment",
        domains: ["technology", "ai", "cybersecurity"],
      },
      {
        text: "A laboratory, hospital or research environment",
        domains: ["healthcare", "pharmacy", "biotechnology", "research"],
      },
      {
        text: "A business, leadership or professional environment",
        domains: ["business", "finance", "law"],
      },
      {
        text: "A creative, field-based or people-focused environment",
        domains: ["design", "media", "social", "hospitality"],
      },
    ],
  },

  // =====================================================
  // PROBLEM SOLVING
  // =====================================================

  {
    category: "PROBLEM SOLVING",
    question:
      "When you face a difficult problem, what is your natural approach?",
    options: [
      {
        text: "Break it into logical steps and analyse the data",
        domains: ["technology", "ai", "mathematics", "science"],
      },
      {
        text: "Understand the people and situation involved",
        domains: ["psychology", "social", "healthcare"],
      },
      {
        text: "Organize resources and create a practical plan",
        domains: ["business", "engineering"],
      },
      {
        text: "Experiment with unusual and creative solutions",
        domains: ["design", "entertainment", "entrepreneurship"],
      },
    ],
  },

  // =====================================================
  // MATHEMATICS
  // =====================================================

  {
    category: "MATHEMATICAL THINKING",
    question:
      "How do you feel about mathematics?",
    options: [
      {
        text: "I genuinely enjoy difficult mathematical problems",
        domains: ["mathematics", "ai", "science"],
      },
      {
        text: "I like mathematics when it has practical applications",
        domains: ["engineering", "finance", "technology"],
      },
      {
        text: "I can work with numbers but prefer people or concepts",
        domains: ["business", "psychology", "law"],
      },
      {
        text: "I prefer creative or language-based subjects",
        domains: ["design", "media", "entertainment"],
      },
    ],
  },

  // =====================================================
  // COMMUNICATION
  // =====================================================

  {
    category: "COMMUNICATION",
    question:
      "Which communication activity comes naturally to you?",
    options: [
      {
        text: "Explaining complex technical concepts",
        domains: ["technology", "education", "science"],
      },
      {
        text: "Listening to people and understanding their concerns",
        domains: ["psychology", "healthcare", "social"],
      },
      {
        text: "Negotiating, convincing and presenting ideas",
        domains: ["business", "law", "media"],
      },
      {
        text: "Expressing ideas through writing or creative content",
        domains: ["media", "design", "entertainment"],
      },
    ],
  },

  // =====================================================
  // LEADERSHIP
  // =====================================================

  {
    category: "LEADERSHIP",
    question:
      "If you are placed in charge of a team, what would you naturally do?",
    options: [
      {
        text: "Set a technical direction and solve difficult problems",
        domains: ["technology", "engineering"],
      },
      {
        text: "Support everyone and make sure people work well together",
        domains: ["psychology", "education", "social"],
      },
      {
        text: "Set goals, manage resources and deliver results",
        domains: ["business", "entrepreneurship"],
      },
      {
        text: "Create a vision and motivate people around an idea",
        domains: ["entrepreneurship", "media", "design"],
      },
    ],
  },

  // =====================================================
  // ENTREPRENEURSHIP
  // =====================================================

  {
    category: "ENTREPRENEURSHIP",
    question:
      "You notice a problem nobody has solved properly. What would you do?",
    options: [
      {
        text: "Build a technology solution",
        domains: ["technology", "ai", "entrepreneurship"],
      },
      {
        text: "Research the problem and validate the science",
        domains: ["research", "science", "biotechnology"],
      },
      {
        text: "Create a business around the solution",
        domains: ["entrepreneurship", "business", "finance"],
      },
      {
        text: "Create a social solution that helps communities",
        domains: ["social", "government", "entrepreneurship"],
      },
    ],
  },

  // =====================================================
  // SOCIAL IMPACT
  // =====================================================

  {
    category: "SOCIAL IMPACT",
    question:
      "What kind of impact would make your career meaningful?",
    options: [
      {
        text: "Building technology that improves people's lives",
        domains: ["technology", "ai", "engineering"],
      },
      {
        text: "Improving health and wellbeing",
        domains: ["healthcare", "pharmacy", "psychology"],
      },
      {
        text: "Creating jobs, businesses and economic opportunities",
        domains: ["business", "entrepreneurship", "economics"],
      },
      {
        text: "Helping communities and protecting the environment",
        domains: ["social", "environment", "government"],
      },
    ],
  },

  // =====================================================
  // LEARNING
  // =====================================================

  {
    category: "LEARNING STYLE",
    question:
      "How do you learn best?",
    options: [
      {
        text: "Coding, solving problems and experimenting",
        domains: ["technology", "engineering", "ai"],
      },
      {
        text: "Reading, theory, research and understanding concepts",
        domains: ["science", "law", "research"],
      },
      {
        text: "Practising with real people and real situations",
        domains: ["healthcare", "education", "hospitality"],
      },
      {
        text: "Creating projects, designs or presentations",
        domains: ["design", "media", "entrepreneurship"],
      },
    ],
  },

  // =====================================================
  // CAREER STABILITY
  // =====================================================

  {
    category: "CAREER VALUES",
    question:
      "Which career priority matters most to you?",
    options: [
      {
        text: "Innovation and constantly learning new technology",
        domains: ["technology", "ai", "cybersecurity"],
      },
      {
        text: "Meaningful service and helping people",
        domains: ["healthcare", "education", "social"],
      },
      {
        text: "Financial growth, leadership and professional success",
        domains: ["business", "finance", "entrepreneurship"],
      },
      {
        text: "Freedom, creativity and independence",
        domains: ["design", "media", "entertainment", "entrepreneurship"],
      },
    ],
  },

  // =====================================================
  // FUTURE
  // =====================================================

  {
    category: "FUTURE VISION",
    question:
      "Imagine yourself 10 years from now. Which description feels most exciting?",
    options: [
      {
        text: "Leading advanced technology or AI projects",
        domains: ["technology", "ai", "cybersecurity"],
      },
      {
        text: "Working in healthcare, science or research",
        domains: ["healthcare", "pharmacy", "biotechnology", "research"],
      },
      {
        text: "Leading a company, organization or major initiative",
        domains: ["business", "entrepreneurship", "government"],
      },
      {
        text: "Creating influential designs, media or social ideas",
        domains: ["design", "media", "entertainment", "social"],
      },
    ],
  },

  // =====================================================
  // FINAL OPEN PREFERENCE
  // =====================================================

  {
    category: "CAREER IDENTITY",
    question:
      "If you could become exceptionally good at one thing, what would you choose?",
    options: [
      {
        text: "Solving complex technical and scientific problems",
        domains: [
          "technology",
          "ai",
          "cybersecurity",
          "engineering",
          "science",
        ],
      },
      {
        text: "Understanding and helping people",
        domains: [
          "healthcare",
          "psychology",
          "education",
          "social",
        ],
      },
      {
        text: "Building organizations, businesses and opportunities",
        domains: [
          "business",
          "finance",
          "economics",
          "entrepreneurship",
        ],
      },
      {
        text: "Creating ideas, experiences and things people remember",
        domains: [
          "design",
          "media",
          "entertainment",
        ],
      },
    ],
  },
];


/*
=========================================================
ASSESSMENT COMPONENT
=========================================================
*/

function Assessment() {
  const { currentUser } = useAuth();
  return currentUser ? <AssessmentForm key={currentUser.uid} uid={currentUser.uid} /> : null;
}

function AssessmentForm({ uid }) {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState(
    Array(questions.length).fill(null)
  );

  const [showOverview, setShowOverview] = useState(false);

  const question = questions[currentQuestion];

  const answeredCount = answers.filter(
    (answer) => answer !== null
  ).length;

  const progress =
    (answeredCount / questions.length) * 100;

  /*
  =======================================================
  SELECT ANSWER
  =======================================================
  */

  const selectAnswer = (optionIndex) => {
    const updatedAnswers = [...answers];

    updatedAnswers[currentQuestion] = optionIndex;

    setAnswers(updatedAnswers);

    /*
      Small UX improvement:
      automatically move forward after selection
      except on the final question.
    */

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion((previous) => previous + 1);
      }, 250);
    }
  };


  /*
  =======================================================
  CALCULATE DOMAIN SCORES
  =======================================================
  */

  const calculateResults = () => {

    const scores = {};

    Object.keys(DOMAIN_NAMES).forEach((domain) => {
      scores[domain] = 0;
    });

    answers.forEach((answerIndex, questionIndex) => {

      if (answerIndex === null) return;

      const selectedOption =
        questions[questionIndex].options[answerIndex];

      selectedOption.domains.forEach((domain) => {

        if (scores[domain] !== undefined) {
          scores[domain] += 1;
        }

      });

    });


    /*
      Normalize scores to percentages.
      A domain can appear in multiple options,
      therefore we normalize based on maximum
      possible contribution.
    */

    const maxPossible = Math.max(
      ...Object.values(scores),
      1
    );

    const normalizedScores = {};

    Object.entries(scores).forEach(
      ([domain, score]) => {

        normalizedScores[domain] = Math.round(
          (score / maxPossible) * 100
        );

      }
    );


    const rankedDomains = Object.entries(
      normalizedScores
    )
      .sort((a, b) => b[1] - a[1])
      .map(([domain, score]) => ({
        domain,
        name: DOMAIN_NAMES[domain],
        score,
      }));


    return {
      rawScores: scores,
      scores: normalizedScores,
      rankedDomains,
      primaryDomains: rankedDomains.slice(0, 5),
    };
  };


  /*
  =======================================================
  FINISH ASSESSMENT
  =======================================================
  */

  const finishAssessment = async () => {

    if (saving || answeredCount !== questions.length) {
      return;
    }

    const result = calculateResults();

    const assessmentData = {
      version: 2,

      answers,

      questionsAnswered: questions.length,

      completedAt:
        new Date().toISOString(),

      ...result,
    };


    if (!uid || auth.currentUser?.uid !== uid) {
      setSaveError("Please sign in again to save your assessment.");
      return;
    }
    setSaving(true);
    setSaveError("");
    try {
      await setDoc(doc(db, "users", uid), { assessmentResult: assessmentData }, {
        mergeFields: ["assessmentResult"],
      });
      if (auth.currentUser?.uid === uid) navigate("/career-dna");
    } catch {
      setSaveError("Could not save your result. Your answers are still here. Try again.");
    } finally {
      setSaving(false);
    }
  };


  /*
  =======================================================
  NAVIGATION
  =======================================================
  */

  const nextQuestion = () => {

    if (answers[currentQuestion] === null) {
      return;
    }

    if (
      currentQuestion <
      questions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );
    } else {
      finishAssessment();
    }
  };


  const previousQuestion = () => {

    if (currentQuestion > 0) {
      setCurrentQuestion(
        currentQuestion - 1
      );
    }
  };


  const goToQuestion = (index) => {

    setCurrentQuestion(index);

    setShowOverview(false);
  };


  /*
  =======================================================
  RENDER
  =======================================================
  */

  return (
    <div className="assessment-page">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <nav className="assessment-nav">

        <div
          className="assessment-logo"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          <span>✦</span>

          Career<span>Saathi</span>
        </div>


        <div className="assessment-nav-center">

          <strong>
            Career Discovery Assessment
          </strong>

          <small>
            Discover where your strengths can take you
          </small>

        </div>


        <div className="assessment-progress-text">

          {answeredCount} / {questions.length}

          <span>
            answered
          </span>

        </div>

      </nav>


      {/* =================================================
          PROGRESS
      ================================================= */}

      <div className="assessment-progress">

        <div
          style={{
            width: `${progress}%`,
          }}
        ></div>

      </div>


      {/* =================================================
          MAIN
      ================================================= */}

      <main className="assessment-content">

        {/* CATEGORY */}

        <div className="assessment-category">

          {question.category}

        </div>


        {/* QUESTION NUMBER */}

        <div className="question-number">

          {String(
            currentQuestion + 1
          ).padStart(2, "0")}

        </div>


        {/* QUESTION */}

        <h1>
          {question.question}
        </h1>


        <p className="assessment-subtitle">

          Choose the option that feels
          most like you.

          <br />

          There are no right or wrong answers.

        </p>


        {/* =================================================
            OPTIONS
        ================================================= */}

        <div className="options">

          {question.options.map(
            (option, index) => {

              const selected =
                answers[currentQuestion] ===
                index;

              return (

                <button
                  key={index}
                  className={
                    selected
                      ? "answer-option selected"
                      : "answer-option"
                  }
                  onClick={() =>
                    selectAnswer(index)
                  }
                >

                  <span className="option-letter">

                    {String.fromCharCode(
                      65 + index
                    )}

                  </span>


                  <span className="option-text">

                    {option.text}

                  </span>


                  <span className="option-check">

                    {selected
                      ? "✓"
                      : "→"}

                  </span>

                </button>

              );
            }
          )}

        </div>


        {/* =================================================
            QUESTION META
        ================================================= */}

        <div className="assessment-meta">

          <span>
            Question {currentQuestion + 1} of{" "}
            {questions.length}
          </span>

          <span>
            {answeredCount} answered
          </span>

        </div>


        {/* =================================================
            CONTROLS
        ================================================= */}

        <div className="assessment-controls">

          <button
            className="previous-btn"
            onClick={previousQuestion}
            disabled={
              currentQuestion === 0
            }
          >
            ← Previous
          </button>


          <button
            className="next-btn"
            onClick={nextQuestion}
            disabled={
              saving || answers[currentQuestion] ===
              null
            }
          >

            {currentQuestion ===
            questions.length - 1
              ? "Generate My Career DNA →"
              : "Next Question →"}

          </button>

        </div>


        {/* =================================================
            OVERVIEW
        ================================================= */}

        <button
          className="assessment-overview-toggle"
          onClick={() =>
            setShowOverview(
              !showOverview
            )
          }
        >

          {showOverview
            ? "Hide Question Overview"
            : "View Question Overview"}

          <span>
            {showOverview
              ? "↑"
              : "↓"}
          </span>

        </button>


        {showOverview && (

          <div className="assessment-overview">

            <div className="overview-header">

              <div>

                <strong>
                  Assessment Progress
                </strong>

                <p>
                  Jump to any completed or
                  unanswered question.
                </p>

              </div>

              <span>
                {answeredCount}/
                {questions.length}
              </span>

            </div>


            <div className="overview-grid">

              {questions.map(
                (item, index) => {

                  const answered =
                    answers[index] !== null;

                  const active =
                    currentQuestion ===
                    index;

                  return (

                    <button
                      key={index}
                      className={`
                        overview-question
                        ${
                          answered
                            ? "answered"
                            : ""
                        }
                        ${
                          active
                            ? "active"
                            : ""
                        }
                      `}
                      onClick={() =>
                        goToQuestion(index)
                      }
                    >

                      <span>
                        {String(
                          index + 1
                        ).padStart(2, "0")}
                      </span>

                      <small>
                        {item.category}
                      </small>

                      {answered && (
                        <b>✓</b>
                      )}

                    </button>

                  );
                }
              )}

            </div>

          </div>

        )}


        {/* =================================================
            TRUST NOTE
        ================================================= */}

        {saveError && <p role="alert">{saveError}</p>}
        {saving && <p role="status">Saving your assessment…</p>}
        <div className="assessment-trust">

          <span>✦</span>

          <div>

            <strong>
              Your answers shape your Career DNA
            </strong>

            <p>
              CareerSaathi uses your responses
              to understand your interests,
              strengths and career preferences.
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Assessment;

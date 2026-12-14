import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { doc, getDoc, updateDoc, setDoc, serverTimestamp } from "firebase/firestore";

import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

import "./Roadmap.css";

/* =========================================================
   CAREER CATALOG
========================================================= */

const CAREERS = [
  // TECHNOLOGY
  {
    title: "Software Developer",
    icon: "💻",
    category: "Technology",
    domain: "technology",
  },
  {
    title: "Full Stack Developer",
    icon: "🌐",
    category: "Technology",
    domain: "technology",
  },
  {
    title: "Mobile App Developer",
    icon: "📱",
    category: "Technology",
    domain: "technology",
  },
  {
    title: "Cloud Engineer",
    icon: "☁️",
    category: "Technology",
    domain: "cloud",
  },
  {
    title: "DevOps Engineer",
    icon: "⚙️",
    category: "Technology",
    domain: "devops",
  },
  {
    title: "Frontend Developer",
    icon: "🎨",
    category: "Technology",
    domain: "frontend",
  },
  {
    title: "Backend Developer",
    icon: "🗄️",
    category: "Technology",
    domain: "backend",
  },
  {
    title: "System Administrator",
    icon: "🖥️",
    category: "Technology",
    domain: "system",
  },

  // AI & DATA
  {
    title: "AI / ML Engineer",
    icon: "🤖",
    category: "AI & Data",
    domain: "ai",
  },
  {
    title: "Data Scientist",
    icon: "📊",
    category: "AI & Data",
    domain: "data",
  },
  {
    title: "Data Analyst",
    icon: "📈",
    category: "AI & Data",
    domain: "data",
  },
  {
    title: "Data Engineer",
    icon: "🗃️",
    category: "AI & Data",
    domain: "data-engineering",
  },
  {
    title: "Business Intelligence Analyst",
    icon: "📉",
    category: "AI & Data",
    domain: "bi",
  },
  {
    title: "AI Research Scientist",
    icon: "🧠",
    category: "AI & Data",
    domain: "ai-research",
  },

  // CYBERSECURITY
  {
    title: "Cybersecurity Analyst",
    icon: "🛡️",
    category: "Cybersecurity",
    domain: "cybersecurity",
  },
  {
    title: "SOC Analyst",
    icon: "🚨",
    category: "Cybersecurity",
    domain: "soc",
  },
  {
    title: "Ethical Hacker",
    icon: "🔐",
    category: "Cybersecurity",
    domain: "ethical-hacking",
  },
  {
    title: "Digital Forensics Analyst",
    icon: "🔎",
    category: "Cybersecurity",
    domain: "forensics",
  },
  {
    title: "Cloud Security Engineer",
    icon: "☁️",
    category: "Cybersecurity",
    domain: "cloud-security",
  },

  // HEALTHCARE
  {
    title: "Doctor / Physician",
    icon: "👨‍⚕️",
    category: "Healthcare",
    domain: "medicine",
  },
  {
    title: "Pharmacist",
    icon: "💊",
    category: "Healthcare & Pharmacy",
    domain: "pharmacy",
  },
  {
    title: "Clinical Pharmacist",
    icon: "🏥",
    category: "Healthcare & Pharmacy",
    domain: "clinical-pharmacy",
  },
  {
    title: "Biotechnologist",
    icon: "🧬",
    category: "Biotechnology",
    domain: "biotechnology",
  },
  {
    title: "Medical Laboratory Scientist",
    icon: "🔬",
    category: "Healthcare",
    domain: "medical-lab",
  },
  {
    title: "Nutritionist / Dietitian",
    icon: "🥗",
    category: "Healthcare",
    domain: "nutrition",
  },

  // ENGINEERING
  {
    title: "Mechanical Engineer",
    icon: "⚙️",
    category: "Engineering",
    domain: "mechanical",
  },
  {
    title: "Civil Engineer",
    icon: "🏗️",
    category: "Engineering",
    domain: "civil",
  },
  {
    title: "Electrical Engineer",
    icon: "⚡",
    category: "Engineering",
    domain: "electrical",
  },
  {
    title: "Electronics Engineer",
    icon: "🔌",
    category: "Engineering",
    domain: "electronics",
  },
  {
    title: "Robotics Engineer",
    icon: "🤖",
    category: "Engineering",
    domain: "robotics",
  },

  // DESIGN
  {
    title: "UI/UX Designer",
    icon: "🎨",
    category: "Design",
    domain: "uiux",
  },
  {
    title: "Graphic Designer",
    icon: "🖌️",
    category: "Design",
    domain: "graphic-design",
  },
  {
    title: "Product Designer",
    icon: "✨",
    category: "Design",
    domain: "product-design",
  },
  {
    title: "Animator",
    icon: "🎬",
    category: "Design & Media",
    domain: "animation",
  },

  // BUSINESS & FINANCE
  {
    title: "Business Analyst",
    icon: "📋",
    category: "Business",
    domain: "business-analysis",
  },
  {
    title: "Financial Analyst",
    icon: "💰",
    category: "Finance",
    domain: "finance",
  },
  {
    title: "Investment Analyst",
    icon: "📈",
    category: "Finance",
    domain: "investment",
  },
  {
    title: "Marketing Manager",
    icon: "📣",
    category: "Business",
    domain: "marketing",
  },
  {
    title: "Entrepreneur",
    icon: "🚀",
    category: "Business",
    domain: "entrepreneurship",
  },

  // LAW & GOVERNMENT
  {
    title: "Lawyer",
    icon: "⚖️",
    category: "Law",
    domain: "law",
  },
  {
    title: "Civil Services Officer",
    icon: "🏛️",
    category: "Government",
    domain: "civil-services",
  },
  {
    title: "Government Policy Analyst",
    icon: "📜",
    category: "Government",
    domain: "policy",
  },

  // SCIENCE
  {
    title: "Research Scientist",
    icon: "🔬",
    category: "Science",
    domain: "research",
  },
  {
    title: "Chemist",
    icon: "⚗️",
    category: "Science",
    domain: "chemistry",
  },
  {
    title: "Physicist",
    icon: "🌌",
    category: "Science",
    domain: "physics",
  },
  {
    title: "Mathematician",
    icon: "➗",
    category: "Science",
    domain: "mathematics",
  },

  // PSYCHOLOGY & EDUCATION
  {
    title: "Psychologist",
    icon: "🧠",
    category: "Psychology",
    domain: "psychology",
  },
  {
    title: "Teacher / Educator",
    icon: "📚",
    category: "Education",
    domain: "education",
  },
  {
    title: "Career Counselor",
    icon: "🧭",
    category: "Education",
    domain: "career-counselling",
  },

  // MEDIA
  {
    title: "Content Creator",
    icon: "🎥",
    category: "Media",
    domain: "content",
  },
  {
    title: "Digital Marketer",
    icon: "📱",
    category: "Media",
    domain: "digital-marketing",
  },
  {
    title: "Video Editor",
    icon: "🎞️",
    category: "Media",
    domain: "video",
  },

  // AGRICULTURE & ENVIRONMENT
  {
    title: "Agricultural Scientist",
    icon: "🌾",
    category: "Agriculture",
    domain: "agriculture",
  },
  {
    title: "Environmental Scientist",
    icon: "🌱",
    category: "Environment",
    domain: "environment",
  },
  {
    title: "Sustainability Consultant",
    icon: "♻️",
    category: "Environment",
    domain: "sustainability",
  },

  // AVIATION & HOSPITALITY
  {
    title: "Pilot",
    icon: "✈️",
    category: "Aviation",
    domain: "aviation",
  },
  {
    title: "Aviation Manager",
    icon: "🛫",
    category: "Aviation",
    domain: "aviation-management",
  },
  {
    title: "Hotel Manager",
    icon: "🏨",
    category: "Hospitality",
    domain: "hospitality",
  },

  // DEFENCE & SPORTS
  {
    title: "Defence Officer",
    icon: "🎖️",
    category: "Defence",
    domain: "defence",
  },
  {
    title: "Sports Professional",
    icon: "🏆",
    category: "Sports",
    domain: "sports",
  },
  {
    title: "Sports Analyst",
    icon: "📊",
    category: "Sports",
    domain: "sports-analysis",
  },

  // SKILLED
  {
    title: "Electrician",
    icon: "🔧",
    category: "Skilled Careers",
    domain: "electrician",
  },
  {
    title: "Automobile Technician",
    icon: "🚗",
    category: "Skilled Careers",
    domain: "automobile",
  },
];

/* =========================================================
   DOMAIN ROADMAP TEMPLATES
   6 PHASES × 5 STEPS = 30 STEPS
========================================================= */

const DOMAIN_TEMPLATES = {
  technology: {
    phases: [
      ["Programming Foundations", [
        "Programming fundamentals",
        "Variables, data types & operators",
        "Conditions & loops",
        "Functions & modular code",
        "Build a programming mini-project",
      ]],
      ["Problem Solving & DSA", [
        "Arrays & strings",
        "Stacks & queues",
        "Linked lists",
        "Trees & graphs",
        "Searching, sorting & complexity",
      ]],
      ["Application Development", [
        "Development environment",
        "Frontend fundamentals",
        "Backend fundamentals",
        "APIs & application architecture",
        "Build a functional application",
      ]],
      ["Databases & Systems", [
        "SQL fundamentals",
        "Database design",
        "Authentication & authorization",
        "Testing & debugging",
        "Deploy a complete application",
      ]],
      ["Real-World Projects", [
        "Select a real-world problem",
        "Design the solution",
        "Build the MVP",
        "Test and improve the product",
        "Publish your portfolio project",
      ]],
      ["Career Ready", [
        "Build a professional GitHub profile",
        "Create a technical resume",
        "Practice technical interviews",
        "Apply for internships and jobs",
        "Prepare a long-term learning plan",
      ]],
    ],
  },

  cloud: {
    phases: [
      ["Cloud Foundations", [
        "Cloud computing fundamentals",
        "IaaS, PaaS & SaaS",
        "Virtual machines & networking",
        "Storage & databases",
        "Cloud security basics",
      ]],
      ["Cloud Platform", [
        "Choose a major cloud platform",
        "Compute services",
        "Storage services",
        "Networking services",
        "Identity and access management",
      ]],
      ["Infrastructure", [
        "Linux administration",
        "Virtual networks",
        "Load balancing",
        "DNS & routing",
        "Infrastructure monitoring",
      ]],
      ["Automation", [
        "Infrastructure as Code",
        "Cloud CLI tools",
        "Configuration management",
        "CI/CD fundamentals",
        "Automated deployment project",
      ]],
      ["Production Systems", [
        "High availability",
        "Backup & disaster recovery",
        "Performance optimization",
        "Cost optimization",
        "Deploy a production-style system",
      ]],
      ["Career Ready", [
        "Build cloud projects",
        "Prepare cloud certification",
        "Create technical portfolio",
        "Practice cloud interviews",
        "Apply for cloud roles",
      ]],
    ],
  },

  devops: {
    phases: [
      ["DevOps Foundations", [
        "Linux fundamentals",
        "Networking fundamentals",
        "Git & version control",
        "Shell scripting",
        "DevOps lifecycle",
      ]],
      ["Containers", [
        "Docker fundamentals",
        "Docker images",
        "Containers & volumes",
        "Docker Compose",
        "Containerized project",
      ]],
      ["CI/CD", [
        "Continuous integration",
        "Pipeline design",
        "Automated testing",
        "Deployment pipelines",
        "Build a CI/CD pipeline",
      ]],
      ["Cloud & Infrastructure", [
        "Cloud fundamentals",
        "Infrastructure as Code",
        "Kubernetes fundamentals",
        "Service deployment",
        "Infrastructure project",
      ]],
      ["Monitoring & Reliability", [
        "Logging",
        "Metrics",
        "Application monitoring",
        "Incident response",
        "Reliability improvement project",
      ]],
      ["Career Ready", [
        "DevOps portfolio",
        "Technical documentation",
        "Certification preparation",
        "Interview preparation",
        "Apply for DevOps roles",
      ]],
    ],
  },

  frontend: {
    phases: [
      ["Web Foundations", [
        "HTML fundamentals",
        "CSS fundamentals",
        "Responsive layouts",
        "Accessibility",
        "Build a responsive website",
      ]],
      ["JavaScript", [
        "JavaScript fundamentals",
        "DOM manipulation",
        "Events & forms",
        "Async JavaScript",
        "API integration",
      ]],
      ["Modern Frontend", [
        "React fundamentals",
        "Components & props",
        "State management",
        "Routing",
        "Build a React application",
      ]],
      ["Professional Frontend", [
        "Reusable components",
        "Performance optimization",
        "Authentication",
        "Testing",
        "Production deployment",
      ]],
      ["Portfolio Projects", [
        "Portfolio website",
        "Dashboard project",
        "API-based application",
        "Real-world UI project",
        "Polish and publish projects",
      ]],
      ["Career Ready", [
        "GitHub portfolio",
        "Frontend resume",
        "Frontend interview practice",
        "Freelance/internship applications",
        "Apply for frontend roles",
      ]],
    ],
  },

  backend: {
    phases: [
      ["Backend Foundations", [
        "Server fundamentals",
        "HTTP & REST",
        "Backend language fundamentals",
        "API architecture",
        "Build a basic API",
      ]],
      ["Databases", [
        "SQL fundamentals",
        "Database relationships",
        "Queries & indexes",
        "Transactions",
        "Database-backed application",
      ]],
      ["API Engineering", [
        "REST APIs",
        "Authentication",
        "Authorization",
        "Validation & error handling",
        "API documentation",
      ]],
      ["Scalable Systems", [
        "Caching",
        "Queues",
        "File storage",
        "Security",
        "Performance optimization",
      ]],
      ["Production Project", [
        "Design backend architecture",
        "Build production-style API",
        "Testing",
        "Deployment",
        "Monitoring",
      ]],
      ["Career Ready", [
        "Backend portfolio",
        "GitHub documentation",
        "System design practice",
        "Technical interview preparation",
        "Apply for backend roles",
      ]],
    ],
  },

  system: {
    phases: [
      ["Computer Systems", [
        "Hardware fundamentals",
        "Operating systems",
        "Processes & memory",
        "File systems",
        "System troubleshooting",
      ]],
      ["Linux Administration", [
        "Linux commands",
        "Users & permissions",
        "Processes",
        "Services",
        "Linux administration lab",
      ]],
      ["Networking", [
        "TCP/IP",
        "DNS",
        "DHCP",
        "Routing",
        "Network troubleshooting",
      ]],
      ["Security & Backup", [
        "System hardening",
        "Access control",
        "Patch management",
        "Backup systems",
        "Recovery testing",
      ]],
      ["Enterprise Systems", [
        "Server management",
        "Virtualization",
        "Monitoring",
        "Automation",
        "Enterprise lab",
      ]],
      ["Career Ready", [
        "Build administration portfolio",
        "Document technical work",
        "Certification preparation",
        "Interview practice",
        "Apply for system roles",
      ]],
    ],
  },

  ai: {
    phases: [
      ["AI Foundations", [
        "Python fundamentals",
        "NumPy",
        "Pandas",
        "Data visualization",
        "Build a data project",
      ]],
      ["Mathematics for AI", [
        "Linear algebra",
        "Probability",
        "Statistics",
        "Optimization basics",
        "Mathematical problem solving",
      ]],
      ["Machine Learning", [
        "Supervised learning",
        "Unsupervised learning",
        "Feature engineering",
        "Model evaluation",
        "Build an ML project",
      ]],
      ["Deep Learning", [
        "Neural networks",
        "Deep learning frameworks",
        "Computer vision",
        "NLP fundamentals",
        "Deep learning project",
      ]],
      ["AI Engineering", [
        "Model APIs",
        "Model deployment",
        "Vector databases",
        "AI application architecture",
        "Build an AI application",
      ]],
      ["Career Ready", [
        "AI portfolio",
        "Research reading",
        "Technical resume",
        "AI interview preparation",
        "Apply for AI roles",
      ]],
    ],
  },

  data: {
    phases: [
      ["Data Foundations", [
        "Python for data",
        "NumPy",
        "Pandas",
        "Data cleaning",
        "Exploratory data analysis",
      ]],
      ["Statistics", [
        "Descriptive statistics",
        "Probability",
        "Distributions",
        "Hypothesis testing",
        "Statistical analysis project",
      ]],
      ["Data Visualization", [
        "Charts & plots",
        "Matplotlib",
        "Dashboard concepts",
        "Storytelling with data",
        "Build an analytical dashboard",
      ]],
      ["Machine Learning", [
        "Regression",
        "Classification",
        "Clustering",
        "Model evaluation",
        "Machine learning project",
      ]],
      ["Real-World Analytics", [
        "Choose a dataset",
        "Clean and analyze data",
        "Find meaningful patterns",
        "Present insights",
        "Publish the project",
      ]],
      ["Career Ready", [
        "Data portfolio",
        "Resume",
        "Case study practice",
        "Technical interview preparation",
        "Apply for data roles",
      ]],
    ],
  },

  "data-engineering": {
    phases: [
      ["Data Engineering Foundations", [
        "Python fundamentals",
        "SQL",
        "Data structures",
        "Linux",
        "Git",
      ]],
      ["Databases", [
        "Relational databases",
        "Advanced SQL",
        "Indexes",
        "Data modeling",
        "Database project",
      ]],
      ["Data Pipelines", [
        "ETL concepts",
        "Data ingestion",
        "Data transformation",
        "Pipeline orchestration",
        "Build an ETL pipeline",
      ]],
      ["Big Data", [
        "Distributed systems",
        "Data warehouses",
        "Spark fundamentals",
        "Cloud data platforms",
        "Big data project",
      ]],
      ["Production Data Systems", [
        "Pipeline monitoring",
        "Data quality",
        "Security",
        "Performance",
        "Production-style pipeline",
      ]],
      ["Career Ready", [
        "Data engineering portfolio",
        "Technical documentation",
        "System design",
        "Interview preparation",
        "Apply for data engineering roles",
      ]],
    ],
  },

  cybersecurity: {
    phases: [
      ["Cybersecurity Foundations", [
        "Computer fundamentals",
        "Networking basics",
        "Linux fundamentals",
        "Security principles",
        "Safe security lab",
      ]],
      ["Network Security", [
        "TCP/IP",
        "DNS & HTTP",
        "Firewalls",
        "Wireshark",
        "Network analysis lab",
      ]],
      ["Security Operations", [
        "SOC fundamentals",
        "SIEM concepts",
        "Log analysis",
        "Incident detection",
        "Build a monitoring lab",
      ]],
      ["Threat Analysis", [
        "Threat intelligence",
        "Indicators of compromise",
        "MITRE ATT&CK",
        "Incident response",
        "Threat investigation case",
      ]],
      ["Security Practice", [
        "Vulnerability assessment",
        "Security testing",
        "Security documentation",
        "Defensive security lab",
        "Complete security project",
      ]],
      ["Career Ready", [
        "Security portfolio",
        "CTF/lab practice",
        "Certification preparation",
        "SOC interview preparation",
        "Apply for cybersecurity roles",
      ]],
    ],
  },

  soc: {
    phases: [
      ["SOC Foundations", [
        "Networking",
        "Operating systems",
        "Security fundamentals",
        "Security monitoring",
        "SOC workflow",
      ]],
      ["Log Analysis", [
        "Windows logs",
        "Linux logs",
        "Authentication events",
        "Network logs",
        "Log investigation lab",
      ]],
      ["SIEM", [
        "SIEM fundamentals",
        "Search queries",
        "Alert creation",
        "Correlation rules",
        "Build a SIEM lab",
      ]],
      ["Incident Response", [
        "Incident classification",
        "Triage",
        "Containment",
        "Evidence collection",
        "Incident response case",
      ]],
      ["Threat Detection", [
        "MITRE ATT&CK",
        "Threat intelligence",
        "Detection engineering",
        "IOC analysis",
        "Detection project",
      ]],
      ["Career Ready", [
        "SOC portfolio",
        "Analyst reports",
        "Blue-team labs",
        "SOC interview preparation",
        "Apply for SOC roles",
      ]],
    ],
  },

  "ethical-hacking": {
    phases: [
      ["Security Foundations", [
        "Networking",
        "Linux",
        "Web fundamentals",
        "Security concepts",
        "Build a legal lab",
      ]],
      ["Reconnaissance", [
        "Asset discovery",
        "Information gathering",
        "Network enumeration",
        "Service identification",
        "Reconnaissance lab",
      ]],
      ["Web Security", [
        "HTTP",
        "Authentication security",
        "Input validation",
        "OWASP concepts",
        "Web security lab",
      ]],
      ["Security Testing", [
        "Vulnerability assessment",
        "Safe exploitation concepts",
        "Privilege escalation concepts",
        "Reporting",
        "Authorized security assessment",
      ]],
      ["Defensive Understanding", [
        "Attack detection",
        "Security controls",
        "Hardening",
        "Risk assessment",
        "Security assessment project",
      ]],
      ["Career Ready", [
        "Ethical hacking portfolio",
        "CTF practice",
        "Certification preparation",
        "Security interview",
        "Apply for authorized security roles",
      ]],
    ],
  },

  pharmacy: {
    phases: [
      ["Pharmacy Foundations", [
        "Pharmaceutics fundamentals",
        "Pharmaceutical chemistry",
        "Pharmacognosy",
        "Human anatomy & physiology",
        "Pharmacy practice fundamentals",
      ]],
      ["Pharmacology & Therapeutics", [
        "Drug classifications",
        "Mechanism of action",
        "Pharmacokinetics",
        "Adverse drug reactions",
        "Basic therapeutics",
      ]],
      ["Clinical Pharmacy", [
        "Prescription reading",
        "Patient counselling",
        "Drug interactions",
        "Medication safety",
        "Drug information services",
      ]],
      ["Practical Experience", [
        "Hospital pharmacy exposure",
        "Community pharmacy practice",
        "Prescription analysis",
        "Medication review",
        "Patient case documentation",
      ]],
      ["Specialization", [
        "Clinical pharmacy",
        "Pharmacovigilance",
        "Regulatory affairs",
        "Industrial pharmacy",
        "Choose a specialization",
      ]],
      ["Career Ready", [
        "Build pharmacy resume",
        "Complete internship",
        "Prepare professional documentation",
        "Interview preparation",
        "Apply for pharmacy opportunities",
      ]],
    ],
  },

  "clinical-pharmacy": {
    phases: [
      ["Clinical Foundations", [
        "Pharmacology revision",
        "Pathophysiology",
        "Pharmacokinetics",
        "Therapeutics",
        "Clinical terminology",
      ]],
      ["Patient Assessment", [
        "Patient history",
        "Medication history",
        "Lab values",
        "Drug-related problems",
        "Patient case assessment",
      ]],
      ["Clinical Practice", [
        "Prescription review",
        "Drug interactions",
        "ADR monitoring",
        "Dose optimization",
        "Patient counselling",
      ]],
      ["Hospital Practice", [
        "Ward pharmacy",
        "Medication reconciliation",
        "Drug information",
        "Clinical documentation",
        "Hospital case study",
      ]],
      ["Advanced Practice", [
        "Evidence-based medicine",
        "Clinical guidelines",
        "Pharmacovigilance",
        "Research methods",
        "Clinical project",
      ]],
      ["Career Ready", [
        "Clinical pharmacy CV",
        "Hospital internship",
        "Case presentation",
        "Interview preparation",
        "Apply for clinical roles",
      ]],
    ],
  },

  biotechnology: {
    phases: [
      ["Biology Foundations", [
        "Cell biology",
        "Genetics",
        "Biochemistry",
        "Microbiology",
        "Molecular biology",
      ]],
      ["Biotechnology Techniques", [
        "DNA isolation",
        "PCR fundamentals",
        "Gel electrophoresis",
        "Cell culture concepts",
        "Laboratory safety",
      ]],
      ["Applied Biotechnology", [
        "Genetic engineering",
        "Recombinant DNA",
        "Bioprocessing",
        "Fermentation",
        "Biotechnology application project",
      ]],
      ["Research Skills", [
        "Scientific literature",
        "Experimental design",
        "Data analysis",
        "Scientific documentation",
        "Research proposal",
      ]],
      ["Specialization", [
        "Pharmaceutical biotechnology",
        "Industrial biotechnology",
        "Medical biotechnology",
        "Bioinformatics",
        "Choose specialization",
      ]],
      ["Career Ready", [
        "Build research portfolio",
        "Internship/lab experience",
        "Scientific CV",
        "Research interview preparation",
        "Apply for biotech roles",
      ]],
    ],
  },

  medicine: {
    phases: [
      ["Medical Foundations", [
        "Anatomy",
        "Physiology",
        "Biochemistry",
        "Pathology fundamentals",
        "Medical terminology",
      ]],
      ["Clinical Sciences", [
        "Pharmacology",
        "Microbiology",
        "Pathophysiology",
        "Diagnostic principles",
        "Clinical reasoning",
      ]],
      ["Clinical Training", [
        "Patient history",
        "Physical examination",
        "Differential diagnosis",
        "Clinical documentation",
        "Case discussions",
      ]],
      ["Patient Care", [
        "Treatment planning",
        "Patient communication",
        "Medication safety",
        "Emergency fundamentals",
        "Clinical case management",
      ]],
      ["Specialization", [
        "Explore medical specialties",
        "Residency pathways",
        "Research opportunities",
        "Evidence-based medicine",
        "Choose specialization",
      ]],
      ["Professional Career", [
        "Professional registration",
        "Clinical portfolio",
        "Interview preparation",
        "Professional development",
        "Build a long-term medical career",
      ]],
    ],
  },

  "medical-lab": {
    phases: [
      ["Laboratory Foundations", [
        "Biology fundamentals",
        "Anatomy & physiology",
        "Biochemistry",
        "Microbiology",
        "Laboratory safety",
      ]],
      ["Laboratory Techniques", [
        "Sample collection",
        "Microscopy",
        "Hematology basics",
        "Clinical chemistry",
        "Quality control",
      ]],
      ["Diagnostic Testing", [
        "Blood testing",
        "Urinalysis",
        "Microbiological testing",
        "Biochemical testing",
        "Diagnostic case study",
      ]],
      ["Laboratory Practice", [
        "Equipment handling",
        "Documentation",
        "Quality assurance",
        "Lab workflow",
        "Practical laboratory project",
      ]],
      ["Specialization", [
        "Clinical pathology",
        "Microbiology",
        "Molecular diagnostics",
        "Hematology",
        "Choose specialization",
      ]],
      ["Career Ready", [
        "Laboratory internship",
        "Professional resume",
        "Certification preparation",
        "Interview preparation",
        "Apply for laboratory roles",
      ]],
    ],
  },

  nutrition: {
    phases: [
      ["Nutrition Foundations", [
        "Human nutrition",
        "Macronutrients",
        "Micronutrients",
        "Human physiology",
        "Nutrition assessment",
      ]],
      ["Diet Planning", [
        "Diet calculation",
        "Meal planning",
        "Dietary requirements",
        "Food composition",
        "Create sample diet plans",
      ]],
      ["Clinical Nutrition", [
        "Obesity",
        "Diabetes nutrition",
        "Cardiovascular nutrition",
        "Renal nutrition",
        "Clinical case studies",
      ]],
      ["Counselling Practice", [
        "Patient communication",
        "Behaviour change",
        "Diet monitoring",
        "Progress evaluation",
        "Counselling practice",
      ]],
      ["Specialization", [
        "Sports nutrition",
        "Clinical nutrition",
        "Public health nutrition",
        "Pediatric nutrition",
        "Choose specialization",
      ]],
      ["Career Ready", [
        "Nutrition portfolio",
        "Internship",
        "Professional certification",
        "Interview preparation",
        "Build nutrition career",
      ]],
    ],
  },
};

/* =========================================================
   GENERIC TEMPLATES FOR REMAINING CAREERS
========================================================= */

const GENERIC_DOMAIN_MAP = {
  mechanical: "engineering",
  civil: "engineering",
  electrical: "engineering",
  electronics: "engineering",
  robotics: "engineering",
  uiux: "design",
  "graphic-design": "design",
  "product-design": "design",
  animation: "design",
  "business-analysis": "business",
  finance: "business",
  investment: "business",
  marketing: "business",
  entrepreneurship: "business",
  law: "government",
  "civil-services": "government",
  policy: "government",
  research: "science",
  chemistry: "science",
  physics: "science",
  mathematics: "science",
  psychology: "education",
  education: "education",
  "career-counselling": "education",
  content: "media",
  "digital-marketing": "media",
  video: "media",
  agriculture: "environment",
  environment: "environment",
  sustainability: "environment",
  aviation: "aviation",
  "aviation-management": "aviation",
  hospitality: "hospitality",
  defence: "defence",
  sports: "sports",
  "sports-analysis": "sports",
  electrician: "skilled",
  automobile: "skilled",
  "cloud-security": "cybersecurity",
  forensics: "cybersecurity",
  "ai-research": "ai",
  bi: "data",
};

const GENERIC_TEMPLATES = {
  engineering: [
    ["Engineering Foundations", [
      "Core engineering mathematics",
      "Fundamental engineering concepts",
      "Engineering drawing & documentation",
      "Safety principles",
      "Foundation practical work",
    ]],
    ["Technical Knowledge", [
      "Core technical subjects",
      "Engineering analysis",
      "Industry standards",
      "Technical calculations",
      "Technical case study",
    ]],
    ["Tools & Practical Skills", [
      "Professional engineering tools",
      "Simulation/software basics",
      "Measurement techniques",
      "Problem solving",
      "Practical laboratory work",
    ]],
    ["Industry Experience", [
      "Industrial processes",
      "Quality control",
      "Project planning",
      "Team-based project",
      "Industry-oriented project",
    ]],
    ["Specialization", [
      "Explore specialization areas",
      "Advanced technical topic",
      "Research opportunities",
      "Industry applications",
      "Choose specialization",
    ]],
    ["Career Ready", [
      "Build engineering portfolio",
      "Prepare professional resume",
      "Complete internship",
      "Interview preparation",
      "Apply for engineering roles",
    ]],
  ],

  design: [
    ["Design Foundations", [
      "Design principles",
      "Color theory",
      "Typography",
      "Composition",
      "Visual design exercise",
    ]],
    ["Design Tools", [
      "Professional design tools",
      "Wireframing",
      "Layouts",
      "Design systems",
      "Tool-based project",
    ]],
    ["User & Visual Thinking", [
      "Understand users",
      "Research methods",
      "Information architecture",
      "Visual storytelling",
      "User-focused design project",
    ]],
    ["Portfolio Projects", [
      "Project discovery",
      "Concept development",
      "Design execution",
      "Feedback & iteration",
      "Publish a complete case study",
    ]],
    ["Professional Design", [
      "Design presentation",
      "Client communication",
      "Design documentation",
      "Professional workflow",
      "Advanced design project",
    ]],
    ["Career Ready", [
      "Build design portfolio",
      "Create resume",
      "Prepare case studies",
      "Interview preparation",
      "Apply for design roles",
    ]],
  ],

  business: [
    ["Business Foundations", [
      "Business fundamentals",
      "Economics basics",
      "Business communication",
      "Financial fundamentals",
      "Business case study",
    ]],
    ["Analytics & Decision Making", [
      "Excel fundamentals",
      "Data interpretation",
      "Business metrics",
      "Problem solving",
      "Analytical case study",
    ]],
    ["Domain Skills", [
      "Industry knowledge",
      "Business strategy",
      "Market understanding",
      "Risk assessment",
      "Business project",
    ]],
    ["Real-World Practice", [
      "Study a real company",
      "Analyze a business problem",
      "Develop recommendations",
      "Present your solution",
      "Complete a business case",
    ]],
    ["Professional Skills", [
      "Communication",
      "Presentation",
      "Negotiation",
      "Professional networking",
      "Leadership fundamentals",
    ]],
    ["Career Ready", [
      "Build professional resume",
      "Create project portfolio",
      "Practice case interviews",
      "Prepare for interviews",
      "Apply for opportunities",
    ]],
  ],

  government: [
    ["Foundation", [
      "Indian polity fundamentals",
      "Constitution basics",
      "History fundamentals",
      "Geography fundamentals",
      "Current affairs routine",
    ]],
    ["Core Knowledge", [
      "Governance",
      "Economy",
      "Social issues",
      "Public administration",
      "Policy understanding",
    ]],
    ["Analytical Skills", [
      "Critical thinking",
      "Data interpretation",
      "Essay writing",
      "Answer writing",
      "Case analysis",
    ]],
    ["Practical Understanding", [
      "Government institutions",
      "Public policy",
      "Administrative systems",
      "Public service delivery",
      "Policy case study",
    ]],
    ["Preparation", [
      "Structured study plan",
      "Mock tests",
      "Current affairs revision",
      "Interview/personality preparation",
      "Performance analysis",
    ]],
    ["Career Ready", [
      "Exam strategy",
      "Revision system",
      "Mock interview",
      "Application planning",
      "Long-term career preparation",
    ]],
  ],

  science: [
    ["Scientific Foundations", [
      "Core scientific concepts",
      "Mathematics for science",
      "Scientific terminology",
      "Laboratory safety",
      "Foundation practical work",
    ]],
    ["Core Subject", [
      "Advanced core concepts",
      "Problem solving",
      "Scientific calculations",
      "Experimental principles",
      "Subject case study",
    ]],
    ["Research Methods", [
      "Scientific literature",
      "Research question",
      "Experimental design",
      "Data collection",
      "Scientific analysis",
    ]],
    ["Laboratory & Projects", [
      "Laboratory techniques",
      "Data analysis",
      "Scientific documentation",
      "Research project",
      "Project presentation",
    ]],
    ["Specialization", [
      "Explore research areas",
      "Advanced specialization",
      "Research papers",
      "Collaborative research",
      "Choose specialization",
    ]],
    ["Career Ready", [
      "Research portfolio",
      "Academic CV",
      "Higher education planning",
      "Research interview preparation",
      "Apply for research opportunities",
    ]],
  ],

  education: [
    ["Education Foundations", [
      "Learning theories",
      "Educational psychology",
      "Teaching principles",
      "Child development",
      "Inclusive education",
    ]],
    ["Teaching Skills", [
      "Lesson planning",
      "Teaching methods",
      "Assessment techniques",
      "Classroom management",
      "Teaching practice",
    ]],
    ["Digital Education", [
      "Educational technology",
      "Online learning",
      "Digital content",
      "Learning platforms",
      "Create digital lesson",
    ]],
    ["Practical Experience", [
      "Teaching observation",
      "Classroom practice",
      "Student assessment",
      "Feedback",
      "Teaching project",
    ]],
    ["Specialization", [
      "Subject specialization",
      "Advanced pedagogy",
      "Counselling skills",
      "Educational research",
      "Choose specialization",
    ]],
    ["Career Ready", [
      "Teaching portfolio",
      "Professional resume",
      "Certification preparation",
      "Interview preparation",
      "Apply for education roles",
    ]],
  ],

  media: [
    ["Media Foundations", [
      "Communication fundamentals",
      "Content principles",
      "Audience understanding",
      "Storytelling",
      "Create your first content piece",
    ]],
    ["Content Production", [
      "Content planning",
      "Writing",
      "Visual production",
      "Editing",
      "Publish a content project",
    ]],
    ["Digital Platforms", [
      "Social media fundamentals",
      "Platform algorithms",
      "Audience analytics",
      "Content optimization",
      "Digital campaign",
    ]],
    ["Professional Production", [
      "Brand strategy",
      "Content calendar",
      "Professional workflow",
      "Analytics",
      "Complete media project",
    ]],
    ["Portfolio & Growth", [
      "Build portfolio",
      "Develop personal brand",
      "Collaborate professionally",
      "Measure performance",
      "Improve content strategy",
    ]],
    ["Career Ready", [
      "Professional profile",
      "Resume/portfolio",
      "Client communication",
      "Interview/freelance preparation",
      "Apply for opportunities",
    ]],
  ],

  environment: [
    ["Environmental Foundations", [
      "Ecology fundamentals",
      "Environmental science",
      "Biodiversity",
      "Natural resources",
      "Environmental issues",
    ]],
    ["Scientific Methods", [
      "Environmental sampling",
      "Data collection",
      "Environmental monitoring",
      "Data analysis",
      "Field study",
    ]],
    ["Applied Environment", [
      "Pollution management",
      "Waste management",
      "Climate science",
      "Environmental laws",
      "Environmental project",
    ]],
    ["Sustainability", [
      "Sustainable development",
      "Resource efficiency",
      "Renewable energy concepts",
      "ESG fundamentals",
      "Sustainability case study",
    ]],
    ["Professional Practice", [
      "Environmental assessment",
      "Report writing",
      "Stakeholder communication",
      "Project planning",
      "Professional project",
    ]],
    ["Career Ready", [
      "Build environment portfolio",
      "Internship",
      "Professional resume",
      "Interview preparation",
      "Apply for environment roles",
    ]],
  ],

  aviation: [
    ["Aviation Foundations", [
      "Aviation industry overview",
      "Aircraft fundamentals",
      "Airport systems",
      "Aviation terminology",
      "Safety fundamentals",
    ]],
    ["Technical Knowledge", [
      "Navigation concepts",
      "Meteorology",
      "Aviation regulations",
      "Human factors",
      "Safety management",
    ]],
    ["Practical Training", [
      "Simulator/training environment",
      "Operational procedures",
      "Communication",
      "Decision making",
      "Practical assessment",
    ]],
    ["Industry Experience", [
      "Airport operations",
      "Flight operations",
      "Safety systems",
      "Professional documentation",
      "Industry project",
    ]],
    ["Specialization", [
      "Explore aviation roles",
      "Advanced training",
      "Certifications",
      "Industry networking",
      "Choose specialization",
    ]],
    ["Career Ready", [
      "Professional resume",
      "Certification planning",
      "Interview preparation",
      "Industry applications",
      "Build an aviation career",
    ]],
  ],

  hospitality: [
    ["Hospitality Foundations", [
      "Hospitality industry",
      "Guest service",
      "Hotel operations",
      "Food & beverage basics",
      "Hospitality standards",
    ]],
    ["Operations", [
      "Front office",
      "Housekeeping",
      "Food service",
      "Reservations",
      "Operational project",
    ]],
    ["Guest Experience", [
      "Communication",
      "Complaint handling",
      "Service recovery",
      "Customer satisfaction",
      "Guest experience project",
    ]],
    ["Management", [
      "Team management",
      "Cost control",
      "Revenue basics",
      "Operations planning",
      "Management project",
    ]],
    ["Professional Growth", [
      "Leadership",
      "Hospitality technology",
      "Brand standards",
      "Professional networking",
      "Industry experience",
    ]],
    ["Career Ready", [
      "Hospitality resume",
      "Internship",
      "Interview preparation",
      "Professional presentation",
      "Apply for hospitality roles",
    ]],
  ],

  defence: [
    ["Foundation", [
      "Defence career awareness",
      "General knowledge",
      "Current affairs",
      "Physical fitness",
      "Discipline & routine",
    ]],
    ["Academic Preparation", [
      "Mathematics",
      "English",
      "General studies",
      "Reasoning",
      "Practice tests",
    ]],
    ["Physical Preparation", [
      "Endurance training",
      "Strength training",
      "Mobility",
      "Fitness assessment",
      "Structured fitness plan",
    ]],
    ["Leadership", [
      "Leadership",
      "Teamwork",
      "Decision making",
      "Communication",
      "Leadership exercises",
    ]],
    ["Selection Preparation", [
      "Exam strategy",
      "Mock tests",
      "Interview preparation",
      "Personality development",
      "Selection practice",
    ]],
    ["Career Ready", [
      "Application planning",
      "Document preparation",
      "Final preparation",
      "Mock interview",
      "Build a disciplined career plan",
    ]],
  ],

  sports: [
    ["Sports Foundations", [
      "Sport-specific fundamentals",
      "Fitness assessment",
      "Nutrition basics",
      "Recovery",
      "Training routine",
    ]],
    ["Technical Development", [
      "Core techniques",
      "Skill drills",
      "Game understanding",
      "Performance tracking",
      "Technical assessment",
    ]],
    ["Performance", [
      "Strength",
      "Endurance",
      "Speed/agility",
      "Mental preparation",
      "Performance project",
    ]],
    ["Competition", [
      "Match preparation",
      "Strategy",
      "Teamwork",
      "Performance analysis",
      "Competition experience",
    ]],
    ["Professional Growth", [
      "Sports portfolio",
      "Networking",
      "Professional coaching",
      "Career opportunities",
      "Specialization",
    ]],
    ["Career Ready", [
      "Professional profile",
      "Competition record",
      "Career planning",
      "Interview preparation",
      "Apply for sports opportunities",
    ]],
  ],

  skilled: [
    ["Trade Foundations", [
      "Tools & equipment",
      "Safety procedures",
      "Basic technical concepts",
      "Measurements",
      "Workshop fundamentals",
    ]],
    ["Core Practical Skills", [
      "Basic repairs",
      "Installation procedures",
      "Troubleshooting",
      "Maintenance",
      "Practical assessment",
    ]],
    ["Advanced Skills", [
      "Professional equipment",
      "Diagnostics",
      "Quality standards",
      "Safety compliance",
      "Advanced practical project",
    ]],
    ["Real-World Experience", [
      "Workshop experience",
      "Customer interaction",
      "Job estimation",
      "Documentation",
      "Complete practical assignment",
    ]],
    ["Professional Practice", [
      "Specialization",
      "Business basics",
      "Professional tools",
      "Industry standards",
      "Independent work",
    ]],
    ["Career Ready", [
      "Trade certification",
      "Professional profile",
      "Apprenticeship/internship",
      "Customer communication",
      "Start professional career",
    ]],
  ],
};

/* =========================================================
   SPECIAL DOMAIN ALIASES
========================================================= */

const SPECIAL_TEMPLATES = {
  "cloud-security": "cybersecurity",
  forensics: "cybersecurity",
  "ai-research": "ai",
  bi: "data",
  "sports-analysis": "sports",
};

/* =========================================================
   ROADMAP GENERATOR
========================================================= */

function getTemplateForCareer(career) {
  // Direct domain template
  if (DOMAIN_TEMPLATES[career.domain]) {
    return DOMAIN_TEMPLATES[career.domain].phases;
  }

  // Generic mapped domain
  const mappedDomain =
    GENERIC_DOMAIN_MAP[career.domain] ||
    SPECIAL_TEMPLATES[career.domain];

  if (mappedDomain) {
    // First check normal domain templates
    if (DOMAIN_TEMPLATES[mappedDomain]) {
      return DOMAIN_TEMPLATES[mappedDomain].phases;
    }

    // Then check generic templates
    if (GENERIC_TEMPLATES[mappedDomain]) {
      return GENERIC_TEMPLATES[mappedDomain];
    }
  }

  // Safe fallback
  return GENERIC_TEMPLATES.business;
}


function generateRoadmap(career) {
  const template = getTemplateForCareer(career);

  return template.map((phase, phaseIndex) => ({
    title: phase[0],

    short: `Build your ${phase[0].toLowerCase()} skills for ${career.title}.`,

    duration:
      phaseIndex === 5
        ? "Ongoing"
        : phaseIndex === 0
        ? "2–4 weeks"
        : "3–5 weeks",

    icon: ["⌘", "◈", "◎", "◇", "✦", "★"][phaseIndex],

    description:
      `Develop practical knowledge and experience required for a career as a ${career.title}.`,

    skills: phase[1].slice(0, 3),

    plan: phase[1].map((step, stepIndex) => ({
      step: String(stepIndex + 1).padStart(2, "0"),

      learn: step,

      time:
        phaseIndex === 5
          ? "Ongoing"
          : stepIndex === 4
          ? "5–7 days"
          : "2–4 days",

      outcome:
        `Build practical capability in ${step.toLowerCase()}.`,
    })),
  }));
}

/* =========================================================
   HELPERS
========================================================= */

function createRoadmapKey(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeSearch(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s/.-]/g, "");
}

/* =========================================================
   ROADMAP COMPONENT
========================================================= */

function Roadmap() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { currentUser } = useAuth();

  const careerFromURL = searchParams.get("career");

  const initialCareer =
    CAREERS.find(
      (career) =>
        career.title.toLowerCase() ===
        (careerFromURL || "").toLowerCase()
    ) || CAREERS[0];

  const [selectedCareer, setSelectedCareer] =
    useState(initialCareer);

  const [search, setSearch] = useState("");
  const [showCareerPicker, setShowCareerPicker] =
    useState(false);

  const [completedSteps, setCompletedSteps] =
    useState({});

  const [openMilestone, setOpenMilestone] =
    useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  /* ---------------------------------------------
     CURRENT ROADMAP
  --------------------------------------------- */

  const milestones = useMemo(
    () => generateRoadmap(selectedCareer),
    [selectedCareer]
  );

  const totalSteps = milestones.reduce(
    (total, milestone) =>
      total + milestone.plan.length,
    0
  );

  const completedCount =
    Object.values(completedSteps).filter(Boolean).length;

  const progress =
    totalSteps > 0
      ? Math.round((completedCount / totalSteps) * 100)
      : 0;

  // Advanced roadmap insights: derived from the user's real checklist progress.
  const remainingCount = Math.max(0, totalSteps - completedCount);
  const readinessLabel = progress >= 80
    ? "Almost career-ready"
    : progress >= 50
      ? "Building momentum"
      : progress >= 20
        ? "Foundation in progress"
        : "Ready to get started";

  const nextRecommendedStep = useMemo(() => {
    for (let milestoneIndex = 0; milestoneIndex < milestones.length; milestoneIndex += 1) {
      const milestone = milestones[milestoneIndex];
      for (let stepIndex = 0; stepIndex < milestone.plan.length; stepIndex += 1) {
        if (!completedSteps[`${milestoneIndex}-${stepIndex}`]) {
          return {
            milestone,
            milestoneIndex,
            step: milestone.plan[stepIndex],
            stepIndex,
          };
        }
      }
    }
    return null;
  }, [milestones, completedSteps]);

  const weeklyPlan = useMemo(() => {
    const domain = (selectedCareer.domain || "").toLowerCase();
    const isTech = /technology|software|developer|data|cyber|cloud|ai|engineering/.test(domain + " " + selectedCareer.title.toLowerCase());
    const isHealth = /pharmacy|medical|biotech|health|nutrition|clinical/.test(domain + " " + selectedCareer.title.toLowerCase());
    const project = isHealth
      ? `Create a mini research summary or case-based portfolio for ${selectedCareer.title}.`
      : isTech
        ? `Build a small, documented portfolio project related to ${selectedCareer.title}.`
        : `Create a practical work sample that demonstrates ${selectedCareer.title} skills.`;

    return [
      { week: "Week 1", title: "Build the foundation", focus: "Study the basics and set a realistic daily routine.", tasks: ["Spend 30–45 minutes learning a core concept", "Write short notes in your own words", "Complete one beginner exercise"] },
      { week: "Week 2", title: "Practice deliberately", focus: "Turn theory into repeatable skills.", tasks: ["Practice a skill from your current roadmap phase", "Review mistakes and update your notes", "Explain one concept without looking at notes"] },
      { week: "Week 3", title: "Make something real", focus: project, tasks: ["Choose a small, achievable project", "Work on it in three focused sessions", "Document what you learned and the result"] },
      { week: "Week 4", title: "Show your progress", focus: "Prepare to explain your skills and plan the next month.", tasks: ["Prepare answers to five common career questions", "Polish your project or work sample", "Review progress and choose the next three skills"] },
    ];
  }, [selectedCareer]);

  /* ---------------------------------------------
     SEARCH RESULTS
  --------------------------------------------- */

  const filteredCareers = useMemo(() => {
    const query = normalizeSearch(search);

    if (!query) {
      return CAREERS.slice(0, 12);
    }

    return CAREERS.filter((career) => {
      const title = normalizeSearch(career.title);
      const category = normalizeSearch(career.category);
      const domain = normalizeSearch(career.domain);

      return (
        title.includes(query) ||
        category.includes(query) ||
        domain.includes(query)
      );
    }).slice(0, 12);
  }, [search]);

  /* ---------------------------------------------
     LOAD PROGRESS
  --------------------------------------------- */

  useEffect(() => {
    const loadProgress = async () => {
      setLoading(true);

      const key = createRoadmapKey(
        selectedCareer.title
      );

      try {
        const localKey =
          `careerSaathiRoadmap_${selectedCareer.title}`;

        const localData =
          localStorage.getItem(localKey);

        if (localData) {
          setCompletedSteps(
            JSON.parse(localData) || {}
          );
        } else {
          setCompletedSteps({});
        }

        if (currentUser) {
          const snapshot = await getDoc(
            doc(db, "users", currentUser.uid)
          );

          if (snapshot.exists()) {
            const data = snapshot.data();

            const cloudProgress =
              data.roadmapProgress?.[key];

            if (cloudProgress) {
              setCompletedSteps(cloudProgress);

              localStorage.setItem(
                localKey,
                JSON.stringify(cloudProgress)
              );
            }
          }
        }
      } catch (error) {
        console.error(
          "Roadmap loading error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadProgress();
  }, [selectedCareer, currentUser]);

  /* ---------------------------------------------
     URL CAREER
  --------------------------------------------- */

  useEffect(() => {
    const matchedCareer = CAREERS.find(
      (career) =>
        career.title.toLowerCase() ===
        (careerFromURL || "").toLowerCase()
    );

    if (
      matchedCareer &&
      matchedCareer.title !== selectedCareer.title
    ) {
      setSelectedCareer(matchedCareer);
      setOpenMilestone(0);
    }
  }, [careerFromURL]);

  /* ---------------------------------------------
     SELECT CAREER
  --------------------------------------------- */

  const handleCareerSelect = (career) => {
    setSelectedCareer(career);
    setSearch("");
    setShowCareerPicker(false);
    setOpenMilestone(0);

    setSearchParams({
      career: career.title,
    });
  };

  /* ---------------------------------------------
     TOGGLE STEP
  --------------------------------------------- */

  const toggleStep = async (
    milestoneIndex,
    stepIndex
  ) => {
    const key =
      `${milestoneIndex}-${stepIndex}`;

    const updated = {
      ...completedSteps,
      [key]: !completedSteps[key],
    };

    setCompletedSteps(updated);

    const localKey =
      `careerSaathiRoadmap_${selectedCareer.title}`;

    localStorage.setItem(
      localKey,
      JSON.stringify(updated)
    );

    window.dispatchEvent(
      new Event("careerSaathiRoadmapUpdated")
    );

    setSaving(true);
    setSaveMessage("Saving...");

    try {
      if (currentUser) {
        const roadmapKey =
          createRoadmapKey(
            selectedCareer.title
          );

        try {
          await updateDoc(
            doc(db, "users", currentUser.uid),
            {
              [`roadmapProgress.${roadmapKey}`]: updated,
              updatedAt: serverTimestamp(),
            }
          );
        } catch (error) {
          if (error.code === "not-found") {
            await setDoc(
              doc(db, "users", currentUser.uid),
              {
                [`roadmapProgress.${roadmapKey}`]: updated,
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
          } else {
            throw error;
          }
        }
      }

      setSaveMessage("Saved ✓");

      setTimeout(() => {
        setSaveMessage("");
      }, 1800);
    } catch (error) {
      console.error(
        "Roadmap save error:",
        error
      );

      setSaveMessage(
        "Saved locally"
      );
    } finally {
      setSaving(false);
    }
  };

  /* ---------------------------------------------
     SELECTED CAREER INDEX
  --------------------------------------------- */

  const selectedIndex =
    CAREERS.findIndex(
      (career) =>
        career.title === selectedCareer.title
    );

  /* ---------------------------------------------
     UI
  --------------------------------------------- */

  return (
    <div className="roadmap-page">

      <div className="roadmap-orb orb-one" />
      <div className="roadmap-orb orb-two" />

      {/* NAVBAR */}

      <nav className="roadmap-nav">

        <button
          className="roadmap-nav-button"
          onClick={() =>
            navigate("/careers")
          }
        >
          ← Careers
        </button>

        <div className="roadmap-brand">
          ✦ Career<span>Saathi</span>
        </div>

        <button
          className="roadmap-nav-button"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          Dashboard
        </button>

      </nav>

      {/* HERO */}

      <section className="roadmap-hero">

        <div className="roadmap-eyebrow">
          YOUR PERSONALIZED CAREER JOURNEY
        </div>

        <h1>
          Your path to becoming a{" "}
          <span>
            {selectedCareer.title}
          </span>
        </h1>

        <p>
          Follow your personalized learning
          journey step by step. Build real
          skills, complete practical work and
          move closer to your career goal.
        </p>

        {/* SEARCHABLE CAREER PICKER */}

        <div className="career-picker-wrapper">

          <div
            className="career-picker"
            onClick={() =>
              setShowCareerPicker(true)
            }
          >

            <span className="picker-label">
              CAREER PATH
            </span>

            <div className="selected-career">

              <span className="selected-career-icon">
                {selectedCareer.icon}
              </span>

              <div>
                <strong>
                  {selectedCareer.title}
                </strong>

                <small>
                  {selectedCareer.category}
                </small>
              </div>

              <span className="picker-arrow">
                {showCareerPicker
                  ? "⌃"
                  : "⌄"}
              </span>

            </div>

          </div>

          {showCareerPicker && (
            <div className="career-search-panel">

              <div className="career-search-box">

                <span>⌕</span>

                <input
                  autoFocus
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Search any career..."
                />

                {search && (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSearch("");
                    }}
                  >
                    ×
                  </button>
                )}

              </div>

              <div className="career-search-hint">
                Search by career, category or domain
              </div>

              <div className="career-results">

                {filteredCareers.length > 0 ? (
                  filteredCareers.map(
                    (career) => {

                      const active =
                        career.title ===
                        selectedCareer.title;

                      return (
                        <button
                          key={career.title}
                          type="button"
                          className={
                            active
                              ? "career-result active"
                              : "career-result"
                          }
                          onClick={() =>
                            handleCareerSelect(
                              career
                            )
                          }
                        >

                          <span className="result-icon">
                            {career.icon}
                          </span>

                          <span className="result-content">
                            <strong>
                              {career.title}
                            </strong>

                            <small>
                              {career.category}
                            </small>
                          </span>

                          {active && (
                            <span className="result-check">
                              ✓
                            </span>
                          )}

                        </button>
                      );
                    }
                  )
                ) : (
                  <div className="no-careers">
                    <span>🔎</span>
                    <strong>
                      No matching careers
                    </strong>
                    <small>
                      Try another career name
                    </small>
                  </div>
                )}

              </div>

              <div className="career-result-count">
                {search
                  ? `${filteredCareers.length} matching careers`
                  : `${CAREERS.length} careers available`}
              </div>

            </div>
          )}

        </div>

        {/* CLOSE SEARCH */}

        {showCareerPicker && (
          <button
            className="picker-backdrop"
            onClick={() =>
              setShowCareerPicker(false)
            }
            aria-label="Close career search"
          />
        )}

      </section>

      {/* PROGRESS */}

      <section className="roadmap-progress-card">

        <div className="progress-info">

          <span>
            YOUR PROGRESS
          </span>

          <strong>
            {completedCount} of{" "}
            {totalSteps} steps completed
          </strong>

        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <strong className="progress-percent">
          {progress}%
        </strong>

      </section>

      {/* CAREER READINESS + SMART NEXT STEP */}
      <section className="roadmap-insights-grid">
        <article className="readiness-card">
          <div className="insight-kicker">CAREER READINESS</div>
          <div className="readiness-main">
            <div className="readiness-ring" style={{ "--readiness": `${progress}%` }}>
              <div className="readiness-ring-inner"><strong>{progress}%</strong><span>progress</span></div>
            </div>
            <div className="readiness-copy">
              <h3>{readinessLabel}</h3>
              <p>Your score is based on the roadmap checklist, not a guaranteed job-readiness assessment.</p>
              <div className="readiness-stats">
                <span><strong>{completedCount}</strong> completed</span>
                <span><strong>{remainingCount}</strong> remaining</span>
              </div>
            </div>
          </div>
          <div className="readiness-track"><span style={{ width: `${progress}%` }} /></div>
        </article>

        <article className="next-step-card">
          <div className="insight-kicker">SMART NEXT STEP</div>
          {nextRecommendedStep ? (
            <>
              <div className="next-step-badge">Recommended action</div>
              <h3>{nextRecommendedStep.step.learn}</h3>
              <p>{nextRecommendedStep.step.outcome}</p>
              <div className="next-step-meta"><span>Phase {nextRecommendedStep.milestoneIndex + 1}: {nextRecommendedStep.milestone.title}</span><span>◷ {nextRecommendedStep.step.time}</span></div>
              <button type="button" className="next-step-button" onClick={() => { setOpenMilestone(nextRecommendedStep.milestoneIndex); document.getElementById(`roadmap-phase-${nextRecommendedStep.milestoneIndex}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
                Open this phase →
              </button>
            </>
          ) : (
            <><div className="all-done-icon">✓</div><h3>Roadmap completed!</h3><p>You have checked off every step. Review your portfolio and choose your next career goal.</p></>
          )}
        </article>
      </section>

      {/* PERSONALIZED 30-DAY PLAN */}
      <section className="thirty-day-section">
        <div className="thirty-day-heading">
          <div><span className="insight-kicker">YOUR NEXT 30 DAYS</span><h2>A practical action plan</h2><p>A flexible starter plan tailored to {selectedCareer.title}. Adjust the pace to your schedule.</p></div>
          <div className="thirty-day-total"><strong>30</strong><span>days</span></div>
        </div>
        <div className="weekly-plan-grid">
          {weeklyPlan.map((week, index) => (
            <article className="weekly-plan-card" key={week.week}>
              <div className="weekly-plan-top"><span className="weekly-plan-number">0{index + 1}</span><span>{week.week}</span></div>
              <h3>{week.title}</h3><p>{week.focus}</p>
              <ul>{week.tasks.map((task) => <li key={task}><span>✓</span>{task}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="thirty-day-note">Tip: complete the roadmap steps alongside this plan. Mark steps complete only when you have actually practiced or finished them.</div>
      </section>

      {/* CAREER SUMMARY */}

      <section className="roadmap-summary">

        <div>
          <span>CAREER</span>
          <strong>
            {selectedCareer.icon}{" "}
            {selectedCareer.title}
          </strong>
        </div>

        <div>
          <span>CATEGORY</span>
          <strong>
            {selectedCareer.category}
          </strong>
        </div>

        <div>
          <span>ROADMAP</span>
          <strong>
            6 Phases · 30 Steps
          </strong>
        </div>

        <div>
          <span>STATUS</span>
          <strong>
            {progress === 100
              ? "Completed ✓"
              : "In Progress"}
          </strong>
        </div>

      </section>

      {/* LEARNING JOURNEY */}

      <main className="roadmap-main">

        <div className="roadmap-section-heading">

          <div>
            <span>
              LEARNING JOURNEY
            </span>

            <h2>
              {selectedCareer.title}{" "}
              Milestones
            </h2>
          </div>

          <small>
            6 phases
          </small>

        </div>

        {loading ? (
          <div className="roadmap-loading">
            <div className="loading-spinner" />
            Loading your roadmap...
          </div>
        ) : (
          <div className="milestone-list">

            {milestones.map(
              (milestone, milestoneIndex) => {

                const milestoneCompleted =
                  milestone.plan.every(
                    (_, stepIndex) =>
                      completedSteps[
                        `${milestoneIndex}-${stepIndex}`
                      ]
                  );

                const milestoneProgress =
                  milestone.plan.length
                    ? Math.round(
                        (
                          milestone.plan.filter(
                            (_, stepIndex) =>
                              completedSteps[
                                `${milestoneIndex}-${stepIndex}`
                              ]
                          ).length /
                          milestone.plan.length
                        ) * 100
                      )
                    : 0;

                const isOpen =
                  openMilestone ===
                  milestoneIndex;

                return (
                  <article
                    id={`roadmap-phase-${milestoneIndex}`}
                    className={
                      isOpen
                        ? "milestone-card open"
                        : "milestone-card"
                    }
                    key={milestone.title}
                  >

                    <button
                      type="button"
                      className="milestone-header"
                      onClick={() =>
                        setOpenMilestone(
                          isOpen
                            ? -1
                            : milestoneIndex
                        )
                      }
                    >

                      <div className="milestone-number">
                        {String(
                          milestoneIndex + 1
                        ).padStart(2, "0")}
                      </div>

                      <div className="milestone-icon">
                        {milestone.icon}
                      </div>

                      <div className="milestone-heading">

                        <span>
                          PHASE{" "}
                          {milestoneIndex + 1}
                        </span>

                        <h3>
                          {milestone.title}
                        </h3>

                        <p>
                          {milestone.short}
                        </p>

                      </div>

                      <div className="milestone-meta">

                        <strong>
                          {milestoneProgress}%
                        </strong>

                        <small>
                          {milestone.plan.length} steps
                        </small>

                      </div>

                      <div className="milestone-arrow">
                        {isOpen ? "−" : "+"}
                      </div>

                    </button>

                    {isOpen && (
                      <div className="milestone-content">

                        <div className="milestone-description">
                          {milestone.description}
                        </div>

                        <div className="skill-pills">
                          {milestone.skills.map(
                            (skill) => (
                              <span key={skill}>
                                {skill}
                              </span>
                            )
                          )}
                        </div>

                        <div className="step-list">

                          {milestone.plan.map(
                            (step, stepIndex) => {

                              const stepKey =
                                `${milestoneIndex}-${stepIndex}`;

                              const done =
                                !!completedSteps[
                                  stepKey
                                ];

                              return (
                                <div
                                  className={
                                    done
                                      ? "roadmap-step completed"
                                      : "roadmap-step"
                                  }
                                  key={stepKey}
                                >

                                  <button
                                    type="button"
                                    className="step-check"
                                    onClick={() =>
                                      toggleStep(
                                        milestoneIndex,
                                        stepIndex
                                      )
                                    }
                                  >
                                    {done
                                      ? "✓"
                                      : ""}
                                  </button>

                                  <div className="step-number">
                                    {step.step}
                                  </div>

                                  <div className="step-content">

                                    <strong>
                                      {step.learn}
                                    </strong>

                                    <p>
                                      {step.outcome}
                                    </p>

                                  </div>

                                  <span className="step-time">
                                    {step.time}
                                  </span>

                                </div>
                              );
                            }
                          )}

                        </div>

                      </div>
                    )}

                  </article>
                );
              }
            )}

          </div>
        )}

      </main>

      {/* FOOTER CTA */}

      <section className="roadmap-footer-cta">

        <span>
          CAREERSAATHI
        </span>

        <h2>
          Your career is built{" "}
          <span>one step at a time.</span>
        </h2>

        <p>
          Keep learning, keep building and
          keep moving forward.
        </p>

        <div className="roadmap-footer-actions">

          <button
            onClick={() =>
              navigate("/careers")
            }
          >
            Explore More Careers →
          </button>

          <button
            className="secondary"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            Back to Dashboard
          </button>

        </div>

      </section>

      {saveMessage && (
        <div className="roadmap-save-toast">
          {saving ? "⏳" : "✓"} {saveMessage}
        </div>
      )}

    </div>
  );
}

export {
  CAREERS,
  DOMAIN_TEMPLATES,
  GENERIC_DOMAIN_MAP,
  GENERIC_TEMPLATES,
  SPECIAL_TEMPLATES,
  getTemplateForCareer,
  generateRoadmap,
  createRoadmapKey,
  normalizeSearch,
};

export default Roadmap;
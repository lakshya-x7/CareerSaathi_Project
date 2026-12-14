import { useMemo } from "react";

import { useLocation, useNavigate, useParams } from "react-router-dom";

import "./CareerDetails.css";



/* =========================================================

   CAREER DATABASE

\========================================================= */



const CAREER_DATABASE = [

  {

    title: "Software Developer",

    icon: "💻",

    category: "Technology",

    description:

      "Build software applications, websites and digital products that solve real-world problems.",

    skills: ["Programming", "Problem Solving", "Data Structures", "Git", "Debugging"],

    education: "B.Tech / BCA / MCA / Computer Science",

    roles: ["Software Engineer", "Full Stack Developer", "App Developer"],

  },

  {

    title: "Full Stack Developer",

    icon: "🌐",

    category: "Technology",

    description:

      "Build complete web applications by working across frontend, backend, databases and APIs.",

    skills: ["HTML/CSS", "JavaScript", "React", "Backend", "Databases"],

    education: "B.Tech / BCA / MCA / Computer Science",

    roles: ["Full Stack Engineer", "Web Developer", "Software Engineer"],

  },

  {

    title: "Mobile App Developer",

    icon: "📱",

    category: "Technology",

    description:

      "Create mobile applications for Android, iOS and cross-platform environments.",

    skills: ["Flutter", "Dart", "Java/Kotlin", "UI Development", "APIs"],

    education: "B.Tech / BCA / MCA / Computer Science",

    roles: ["Android Developer", "Flutter Developer", "Mobile Engineer"],

  },

  {

    title: "Cloud Engineer",

    icon: "☁️",

    category: "Technology",

    description:

      "Design, deploy and maintain scalable cloud infrastructure and services.",

    skills: ["Cloud Platforms", "Linux", "Networking", "Security", "Automation"],

    education: "B.Tech / BCA / B.Sc IT / Cloud Certifications",

    roles: ["Cloud Engineer", "Cloud Administrator", "Cloud Architect"],

  },

  {

    title: "DevOps Engineer",

    icon: "⚙️",

    category: "Technology",

    description:

      "Automate software delivery and improve collaboration between development and operations teams.",

    skills: ["Linux", "Git", "CI/CD", "Docker", "Cloud"],

    education: "B.Tech / BCA / IT / Computer Science",

    roles: ["DevOps Engineer", "Release Engineer", "Platform Engineer"],

  },

  {

    title: "Frontend Developer",

    icon: "🖥️",

    category: "Technology",

    description:

      "Create interactive and responsive user interfaces for websites and digital products.",

    skills: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],

    education: "B.Tech / BCA / MCA / Any Technical Degree",

    roles: ["Frontend Developer", "UI Developer", "Web Developer"],

  },

  {

    title: "Backend Developer",

    icon: "🗄️",

    category: "Technology",

    description:

      "Build server-side systems, APIs, databases and business logic behind applications.",

    skills: ["APIs", "Databases", "Backend Programming", "Authentication", "System Design"],

    education: "B.Tech / BCA / MCA / Computer Science",

    roles: ["Backend Developer", "API Developer", "Software Engineer"],

  },

  {

    title: "System Administrator",

    icon: "🖧",

    category: "Technology",

    description:

      "Manage computer systems, servers, networks and IT infrastructure.",

    skills: ["Linux", "Networking", "Servers", "Troubleshooting", "Security"],

    education: "B.Tech / BCA / B.Sc IT / IT Certifications",

    roles: ["System Administrator", "IT Administrator", "Infrastructure Engineer"],

  },



  {

    title: "AI / ML Engineer",

    icon: "🤖",

    category: "Artificial Intelligence",

    description:

      "Design intelligent systems that learn from data and solve complex real-world problems.",

    skills: ["Python", "Machine Learning", "Deep Learning", "Mathematics", "Data"],

    education: "B.Tech / BCA / B.Sc / AI & ML",

    roles: ["ML Engineer", "AI Engineer", "Research Engineer"],

  },

  {

    title: "Data Scientist",

    icon: "📊",

    category: "Data & AI",

    description:

      "Use statistics, programming and machine learning to discover insights from data.",

    skills: ["Python", "Statistics", "Machine Learning", "Data Analysis", "SQL"],

    education: "B.Tech / BCA / B.Sc / Mathematics / Statistics",

    roles: ["Data Scientist", "ML Analyst", "Data Science Consultant"],

  },

  {

    title: "Data Analyst",

    icon: "📈",

    category: "Data & AI",

    description:

      "Analyze data and convert information into useful business and operational insights.",

    skills: ["Excel", "SQL", "Python", "Statistics", "Power BI"],

    education: "BCA / B.Tech / B.Sc / BBA / Statistics",

    roles: ["Data Analyst", "Business Analyst", "Reporting Analyst"],

  },

  {

    title: "Data Engineer",

    icon: "🔢",

    category: "Data & AI",

    description:

      "Build systems and pipelines that collect, transform and deliver large-scale data.",

    skills: ["Python", "SQL", "Databases", "ETL", "Cloud"],

    education: "B.Tech / BCA / Computer Science / Data Engineering",

    roles: ["Data Engineer", "ETL Developer", "Data Platform Engineer"],

  },

  {

    title: "Business Intelligence Analyst",

    icon: "📊",

    category: "Data & AI",

    description:

      "Use data visualization and analytics to support smarter business decisions.",

    skills: ["Power BI", "SQL", "Excel", "Data Visualization", "Analytics"],

    education: "BBA / BCA / B.Tech / MBA / Data Analytics",

    roles: ["BI Analyst", "Reporting Analyst", "Business Intelligence Consultant"],

  },

  {

    title: "AI Research Scientist",

    icon: "🧠",

    category: "Artificial Intelligence",

    description:

      "Research new artificial intelligence methods, models and intelligent computing systems.",

    skills: ["Mathematics", "Python", "Machine Learning", "Research", "Deep Learning"],

    education: "B.Tech / M.Tech / M.Sc / PhD",

    roles: ["AI Research Scientist", "Research Engineer", "ML Researcher"],

  },



  {

    title: "Cybersecurity Analyst",

    icon: "🛡️",

    category: "Cybersecurity",

    description:

      "Protect systems, networks and digital information from cyber threats and security attacks.",

    skills: ["Networking", "Linux", "Security", "SIEM", "Problem Solving"],

    education: "B.Tech / BCA / Cybersecurity / IT",

    roles: ["Security Analyst", "SOC Analyst", "Security Engineer"],

  },

  {

    title: "SOC Analyst",

    icon: "🚨",

    category: "Cybersecurity",

    description:

      "Monitor security events, investigate alerts and respond to suspicious activity.",

    skills: ["SIEM", "Networking", "Incident Response", "Linux", "Threat Detection"],

    education: "B.Tech / BCA / Cybersecurity / IT",

    roles: ["SOC Analyst", "Security Operations Analyst", "Incident Analyst"],

  },

  {

    title: "Ethical Hacker",

    icon: "🥷",

    category: "Cybersecurity",

    description:

      "Legally test systems and applications to identify and help fix security weaknesses.",

    skills: ["Networking", "Linux", "Web Security", "Penetration Testing", "Kali Linux"],

    education: "Cybersecurity / B.Tech / BCA / IT",

    roles: ["Ethical Hacker", "Penetration Tester", "Security Consultant"],

  },

  {

    title: "Digital Forensics Analyst",

    icon: "🔎",

    category: "Cybersecurity",

    description:

      "Investigate digital evidence from computers, phones, networks and other devices.",

    skills: ["Forensics", "Evidence Analysis", "Linux", "Networking", "Investigation"],

    education: "Cybersecurity / Computer Science / Digital Forensics",

    roles: ["Forensics Analyst", "Cyber Investigator", "Digital Examiner"],

  },

  {

    title: "Cloud Security Engineer",

    icon: "☁️",

    category: "Cybersecurity",

    description:

      "Secure cloud infrastructure, applications, identities and data against cyber threats.",

    skills: ["Cloud", "IAM", "Networking", "Security", "Automation"],

    education: "B.Tech / BCA / Cybersecurity / Cloud Security",

    roles: ["Cloud Security Engineer", "Security Engineer", "Cloud Security Analyst"],

  },



  {

    title: "Doctor / Physician",

    icon: "🩺",

    category: "Healthcare",

    description:

      "Diagnose, treat and manage medical conditions while helping patients maintain better health.",

    skills: ["Clinical Knowledge", "Communication", "Diagnosis", "Decision Making"],

    education: "MBBS + Postgraduate Specialization",

    roles: ["Physician", "Medical Officer", "Specialist Doctor"],

  },

  {

    title: "Pharmacist",

    icon: "💊",

    category: "Healthcare & Pharmacy",

    description:

      "Work with medicines, medication safety, dispensing and patient-oriented pharmaceutical care.",

    skills: ["Pharmacology", "Medicines", "Patient Counseling", "Drug Safety"],

    education: "D.Pharm / B.Pharm / Pharm.D",

    roles: ["Community Pharmacist", "Hospital Pharmacist", "Industry Pharmacist"],

  },

  {

    title: "Clinical Pharmacist",

    icon: "🧪",

    category: "Healthcare & Pharmacy",

    description:

      "Support safe and effective medication use as part of healthcare and clinical teams.",

    skills: ["Clinical Pharmacy", "Pharmacology", "Patient Care", "Drug Interactions"],

    education: "B.Pharm / Pharm.D / M.Pharm",

    roles: ["Clinical Pharmacist", "Hospital Pharmacist", "Medication Safety Specialist"],

  },

  {

    title: "Biotechnologist",

    icon: "🧬",

    category: "Healthcare & Biotechnology",

    description:

      "Apply biological science and technology to healthcare, research, agriculture and industry.",

    skills: ["Biology", "Laboratory Skills", "Genetics", "Research", "Data Analysis"],

    education: "B.Sc / B.Tech Biotechnology / M.Sc / M.Tech",

    roles: ["Biotechnologist", "Research Associate", "Laboratory Scientist"],

  },

  {

    title: "Medical Laboratory Scientist",

    icon: "🔬",

    category: "Healthcare",

    description:

      "Perform laboratory testing and analyze biological samples to support medical diagnosis.",

    skills: ["Laboratory Techniques", "Biochemistry", "Microbiology", "Accuracy"],

    education: "B.Sc MLT / Medical Laboratory Science",

    roles: ["Lab Scientist", "Laboratory Technologist", "Diagnostic Specialist"],

  },

  {

    title: "Nutritionist / Dietitian",

    icon: "🥗",

    category: "Healthcare",

    description:

      "Use nutrition science to support healthy lifestyles, disease management and wellness.",

    skills: ["Nutrition Science", "Communication", "Diet Planning", "Research"],

    education: "B.Sc Nutrition / Dietetics / Related Degree",

    roles: ["Nutritionist", "Dietitian", "Wellness Consultant"],

  },



  {

    title: "Mechanical Engineer",

    icon: "⚙️",

    category: "Engineering",

    description:

      "Design, develop and maintain machines, mechanical systems and industrial equipment.",

    skills: ["CAD", "Mechanics", "Design", "Problem Solving", "Manufacturing"],

    education: "B.Tech / B.E. Mechanical Engineering",

    roles: ["Mechanical Engineer", "Design Engineer", "Production Engineer"],

  },

  {

    title: "Civil Engineer",

    icon: "🏗️",

    category: "Engineering",

    description:

      "Plan, design and manage infrastructure such as buildings, roads and structural systems.",

    skills: ["Structural Design", "AutoCAD", "Construction", "Mathematics", "Project Management"],

    education: "B.Tech / B.E. Civil Engineering",

    roles: ["Civil Engineer", "Structural Engineer", "Site Engineer"],

  },

  {

    title: "Electrical Engineer",

    icon: "⚡",

    category: "Engineering",

    description:

      "Design and work with electrical systems, power equipment and electronic infrastructure.",

    skills: ["Electrical Systems", "Circuits", "Power Systems", "Mathematics"],

    education: "B.Tech / B.E. Electrical Engineering",

    roles: ["Electrical Engineer", "Power Engineer", "Design Engineer"],

  },

  {

    title: "Electronics Engineer",

    icon: "🔌",

    category: "Engineering",

    description:

      "Design and develop electronic circuits, embedded systems and hardware solutions.",

    skills: ["Electronics", "Circuits", "Embedded Systems", "Microcontrollers"],

    education: "B.Tech / B.E. Electronics / ECE",

    roles: ["Electronics Engineer", "Embedded Engineer", "Hardware Engineer"],

  },

  {

    title: "Robotics Engineer",

    icon: "🤖",

    category: "Engineering",

    description:

      "Build intelligent robotic systems combining mechanical, electronic and software technologies.",

    skills: ["Robotics", "Programming", "Electronics", "Control Systems", "AI"],

    education: "B.Tech / B.E. Robotics / Mechanical / ECE",

    roles: ["Robotics Engineer", "Automation Engineer", "Robotics Researcher"],

  },



  {

    title: "UI/UX Designer",

    icon: "🎨",

    category: "Design",

    description:

      "Create intuitive, attractive and user-friendly digital experiences for modern products.",

    skills: ["UI Design", "UX Research", "Figma", "Prototyping", "Creativity"],

    education: "Design / Computer Science / Any Graduate",

    roles: ["UI Designer", "UX Designer", "Product Designer"],

  },

  {

    title: "Graphic Designer",

    icon: "🖌️",

    category: "Design",

    description:

      "Create visual designs for brands, digital platforms, marketing and communication.",

    skills: ["Typography", "Branding", "Photoshop", "Illustrator", "Creativity"],

    education: "Graphic Design / Fine Arts / Any Graduate",

    roles: ["Graphic Designer", "Brand Designer", "Visual Designer"],

  },

  {

    title: "Product Designer",

    icon: "✨",

    category: "Design",

    description:

      "Design complete digital product experiences by combining user needs, business goals and visual design.",

    skills: ["UX Research", "UI Design", "Figma", "Product Thinking", "Prototyping"],

    education: "Design / Computer Science / Any Graduate",

    roles: ["Product Designer", "UX Designer", "Design Lead"],

  },

  {

    title: "Animator",

    icon: "🎬",

    category: "Design & Media",

    description:

      "Create animated visuals, characters and motion experiences for digital and entertainment products.",

    skills: ["Animation", "Storytelling", "3D/2D Design", "Motion Graphics"],

    education: "Animation / Design / Fine Arts / Media",

    roles: ["Animator", "Motion Designer", "3D Artist"],

  },



  {

    title: "Business Analyst",

    icon: "📈",

    category: "Business",

    description:

      "Connect business needs with technology and use data to improve products and decisions.",

    skills: ["Communication", "Analytics", "Business Strategy", "Excel", "SQL"],

    education: "BBA / BCA / B.Tech / MBA",

    roles: ["Business Analyst", "Product Analyst", "Strategy Analyst"],

  },

  {

    title: "Financial Analyst",

    icon: "💰",

    category: "Finance",

    description:

      "Analyze financial information and business performance to support investment and planning decisions.",

    skills: ["Financial Analysis", "Excel", "Accounting", "Data Analysis"],

    education: "B.Com / BBA / Economics / Finance / MBA",

    roles: ["Financial Analyst", "FP&A Analyst", "Finance Associate"],

  },

  {

    title: "Investment Analyst",

    icon: "📊",

    category: "Finance",

    description:

      "Research companies, markets and financial information to evaluate investment opportunities.",

    skills: ["Financial Research", "Valuation", "Excel", "Market Analysis"],

    education: "B.Com / BBA / Economics / Finance / MBA",

    roles: ["Investment Analyst", "Equity Research Analyst", "Research Associate"],

  },

  {

    title: "Marketing Manager",

    icon: "📣",

    category: "Business & Marketing",

    description:

      "Plan and execute marketing strategies that help organizations reach customers and grow.",

    skills: ["Marketing", "Communication", "Analytics", "Branding", "Strategy"],

    education: "BBA / B.Com / Any Graduate / MBA",

    roles: ["Marketing Manager", "Brand Manager", "Growth Manager"],

  },

  {

    title: "Entrepreneur",

    icon: "🚀",

    category: "Business",

    description:

      "Build and grow a business by identifying opportunities, solving problems and creating value.",

    skills: ["Leadership", "Business Strategy", "Communication", "Finance", "Innovation"],

    education: "Any Degree / Business Education",

    roles: ["Founder", "Business Owner", "Startup Entrepreneur"],

  },



  {

    title: "Lawyer",

    icon: "⚖️",

    category: "Law",

    description:

      "Provide legal advice, represent clients and work with laws, regulations and legal processes.",

    skills: ["Legal Research", "Communication", "Reasoning", "Writing", "Negotiation"],

    education: "LLB / Integrated Law Degree",

    roles: ["Advocate", "Legal Consultant", "Corporate Lawyer"],

  },

  {

    title: "Civil Services Officer",

    icon: "🏛️",

    category: "Government",

    description:

      "Serve in public administration and contribute to governance, policy implementation and society.",

    skills: ["General Knowledge", "Leadership", "Administration", "Communication"],

    education: "Graduation + Competitive Examination",

    roles: ["Administrative Officer", "Government Officer", "Public Administrator"],

  },

  {

    title: "Government Policy Analyst",

    icon: "📜",

    category: "Government & Policy",

    description:

      "Research public issues and help evaluate policies, programs and government decisions.",

    skills: ["Research", "Policy Analysis", "Writing", "Statistics", "Communication"],

    education: "Economics / Political Science / Public Policy / Related Degree",

    roles: ["Policy Analyst", "Research Associate", "Public Policy Consultant"],

  },



  {

    title: "Research Scientist",

    icon: "🔬",

    category: "Science & Research",

    description:

      "Conduct scientific research to discover knowledge, develop solutions and solve complex problems.",

    skills: ["Research", "Scientific Method", "Data Analysis", "Critical Thinking"],

    education: "B.Sc / M.Sc / M.Tech / PhD",

    roles: ["Research Scientist", "Research Associate", "Scientific Officer"],

  },

  {

    title: "Chemist",

    icon: "⚗️",

    category: "Science",

    description:

      "Study chemical substances and processes for research, manufacturing, healthcare and industry.",

    skills: ["Chemistry", "Laboratory Skills", "Analysis", "Research"],

    education: "B.Sc / M.Sc Chemistry",

    roles: ["Chemist", "Laboratory Scientist", "Research Associate"],

  },

  {

    title: "Physicist",

    icon: "🌌",

    category: "Science",

    description:

      "Study matter, energy, forces and the fundamental principles governing the physical world.",

    skills: ["Physics", "Mathematics", "Research", "Problem Solving"],

    education: "B.Sc / M.Sc Physics / PhD",

    roles: ["Physicist", "Research Scientist", "Scientific Analyst"],

  },

  {

    title: "Mathematician",

    icon: "➗",

    category: "Science & Mathematics",

    description:

      "Use mathematical theories and methods to solve problems across science, technology and finance.",

    skills: ["Mathematics", "Logic", "Statistics", "Problem Solving"],

    education: "B.Sc / M.Sc Mathematics / PhD",

    roles: ["Mathematician", "Quantitative Analyst", "Researcher"],

  },



  {

    title: "Psychologist",

    icon: "🧠",

    category: "Psychology",

    description:

      "Study human behavior and support individuals through psychological assessment and interventions.",

    skills: ["Psychology", "Communication", "Observation", "Research", "Empathy"],

    education: "Bachelor's + Master's in Psychology / Required Professional Training",

    roles: ["Psychologist", "Counselor", "Behavioral Researcher"],

  },

  {

    title: "Teacher / Educator",

    icon: "👨‍🏫",

    category: "Education",

    description:

      "Help students learn, develop skills and build strong academic and personal foundations.",

    skills: ["Communication", "Teaching", "Leadership", "Subject Knowledge"],

    education: "Relevant Degree + Teacher Training as required",

    roles: ["Teacher", "Educator", "Academic Instructor"],

  },

  {

    title: "Career Counselor",

    icon: "🧭",

    category: "Education & Counseling",

    description:

      "Help students and professionals understand their strengths and make informed career decisions.",

    skills: ["Communication", "Career Guidance", "Psychology", "Research"],

    education: "Psychology / Education / Counseling / Career Guidance",

    roles: ["Career Counselor", "Career Coach", "Student Advisor"],

  },



  {

    title: "Content Creator",

    icon: "🎥",

    category: "Media",

    description:

      "Create useful, entertaining or educational content for digital audiences and platforms.",

    skills: ["Storytelling", "Video", "Writing", "Communication", "Creativity"],

    education: "Any Degree / Media / Communication",

    roles: ["Content Creator", "YouTuber", "Digital Content Specialist"],

  },

  {

    title: "Digital Marketer",

    icon: "📱",

    category: "Media & Marketing",

    description:

      "Use digital channels to promote products, services and brands.",

    skills: ["SEO", "Social Media", "Analytics", "Content", "Advertising"],

    education: "Any Degree / Marketing / Digital Marketing",

    roles: ["Digital Marketer", "SEO Specialist", "Growth Marketer"],

  },

  {

    title: "Video Editor",

    icon: "🎞️",

    category: "Media",

    description:

      "Transform raw footage into engaging videos for social media, brands, entertainment and education.",

    skills: ["Video Editing", "Storytelling", "Motion Graphics", "Audio"],

    education: "Any Degree / Media / Video Production",

    roles: ["Video Editor", "Post Production Editor", "Content Editor"],

  },



  {

    title: "Agricultural Scientist",

    icon: "🌾",

    category: "Agriculture",

    description:

      "Apply science and technology to improve crops, farming systems and agricultural productivity.",

    skills: ["Agriculture", "Research", "Biology", "Data Analysis"],

    education: "B.Sc Agriculture / B.Tech Agriculture / M.Sc",

    roles: ["Agricultural Scientist", "Agronomist", "Research Associate"],

  },

  {

    title: "Environmental Scientist",

    icon: "🌱",

    category: "Environment",

    description:

      "Study environmental systems and develop solutions for pollution, conservation and sustainability.",

    skills: ["Environmental Science", "Research", "Data Analysis", "Ecology"],

    education: "B.Sc / M.Sc Environmental Science / Related Degree",

    roles: ["Environmental Scientist", "Environmental Consultant", "Researcher"],

  },

  {

    title: "Sustainability Consultant",

    icon: "♻️",

    category: "Environment",

    description:

      "Help organizations reduce environmental impact and build more sustainable operations.",

    skills: ["Sustainability", "Research", "Analytics", "Strategy"],

    education: "Environmental Science / Engineering / Sustainability / MBA",

    roles: ["Sustainability Consultant", "ESG Analyst", "Sustainability Manager"],

  },



  {

    title: "Pilot",

    icon: "✈️",

    category: "Aviation",

    description:

      "Operate aircraft safely while following aviation procedures, regulations and operational requirements.",

    skills: ["Decision Making", "Communication", "Situational Awareness", "Discipline"],

    education: "Required Aviation Training + Commercial Pilot Licensing",

    roles: ["Commercial Pilot", "First Officer", "Captain"],

  },

  {

    title: "Aviation Manager",

    icon: "🛫",

    category: "Aviation",

    description:

      "Manage aviation operations, airport services, teams and organizational processes.",

    skills: ["Operations", "Leadership", "Communication", "Management"],

    education: "Aviation Management / Business / Related Degree",

    roles: ["Aviation Manager", "Airport Operations Manager", "Operations Executive"],

  },

  {

    title: "Hotel Manager",

    icon: "🏨",

    category: "Hospitality",

    description:

      "Manage hotel operations, guest experience, staff and business performance.",

    skills: ["Hospitality", "Leadership", "Communication", "Operations"],

    education: "Hotel Management / Hospitality / Business",

    roles: ["Hotel Manager", "Operations Manager", "Guest Relations Manager"],

  },



  {

    title: "Defence Officer",

    icon: "🎖️",

    category: "Defence",

    description:

      "Serve in defence organizations through leadership, operations, discipline and national service.",

    skills: ["Leadership", "Discipline", "Fitness", "Decision Making", "Teamwork"],

    education: "Eligibility depends on defence entry and examination route",

    roles: ["Commissioned Officer", "Defence Officer", "Military Leadership Roles"],

  },

  {

    title: "Sports Professional",

    icon: "🏆",

    category: "Sports",

    description:

      "Develop athletic performance and compete professionally or represent teams and organizations.",

    skills: ["Fitness", "Discipline", "Teamwork", "Performance", "Mental Strength"],

    education: "Sports Training / Relevant Academic Path",

    roles: ["Professional Athlete", "Team Player", "Sports Performer"],

  },

  {

    title: "Sports Analyst",

    icon: "📊",

    category: "Sports",

    description:

      "Use performance data, statistics and analysis to understand and improve sports outcomes.",

    skills: ["Statistics", "Data Analysis", "Sports Knowledge", "Visualization"],

    education: "Sports Analytics / Data Science / Statistics / Related Degree",

    roles: ["Sports Analyst", "Performance Analyst", "Data Analyst"],

  },



  {

    title: "Electrician",

    icon: "🔧",

    category: "Skilled Careers",

    description:

      "Install, maintain and troubleshoot electrical systems and equipment.",

    skills: ["Electrical Systems", "Troubleshooting", "Safety", "Wiring"],

    education: "ITI / Diploma / Electrical Training",

    roles: ["Electrician", "Electrical Technician", "Maintenance Technician"],

  },

  {

    title: "Automobile Technician",

    icon: "🚗",

    category: "Skilled Careers",

    description:

      "Inspect, maintain and repair vehicles and automotive systems.",

    skills: ["Automobile Systems", "Diagnostics", "Mechanical Skills", "Repair"],

    education: "ITI / Diploma / Automobile Training",

    roles: ["Automobile Technician", "Service Technician", "Vehicle Diagnostic Technician"],

  },

];



/* =========================================================

   HELPERS

\========================================================= */



function normalizeCareerName(value = "") {

  return decodeURIComponent(value)

    .toLowerCase()

    .replace(/\s+/g, " ")

    .trim();

}



function getCareerData(career) {

  if (!career) return null;



  const databaseCareer = CAREER_DATABASE.find(

    (item) =>

      normalizeCareerName(item.title) ===

      normalizeCareerName(career.title)

  );



  if (databaseCareer) {

    return {

      ...databaseCareer,

      ...career,

      skills:

        Array.isArray(career.skills) && career.skills.length

          ? career.skills

          : databaseCareer.skills,

      roles:

        Array.isArray(career.roles) && career.roles.length

          ? career.roles

          : databaseCareer.roles,

      education:

        career.education || databaseCareer.education,

      description:

        career.description || databaseCareer.description,

      category:

        career.category || databaseCareer.category,

      icon:

        career.icon || databaseCareer.icon,

    };

  }



  return career;

}



function getMatchLabel(match) {

  if (match >= 90) return "Exceptional Career Alignment";

  if (match >= 80) return "Strong Career Alignment";

  if (match >= 70) return "Good Career Alignment";

  if (match >= 60) return "Promising Career Path";

  return "Career Worth Exploring";

}



function getMatchMessage(match, career) {

  if (match >= 90) {

    return `Your current CareerSaathi profile shows very strong alignment with ${career}.`;

  }



  if (match >= 80) {

    return `Your interests, skills and assessment signals show strong potential for ${career}.`;

  }



  if (match >= 70) {

    return `Your profile shows several useful signals for building a career in ${career}.`;

  }



  return `${career} could still be worth exploring as you develop more relevant skills and experience.`;

}



const CAREER_INSIGHT_BY_CATEGORY = {
  Technology: {
    fresher: "₹3–8 LPA", experienced: "₹8–25+ LPA",
    courses: ["Programming fundamentals", "Data Structures & Algorithms", "Git and project building", "Relevant cloud or framework certification"],
    colleges: ["IITs and NITs", "IIITs", "State engineering colleges", "Recognised BCA/MCA colleges"],
  },
  "Artificial Intelligence": {
    fresher: "₹4–10 LPA", experienced: "₹10–30+ LPA",
    courses: ["Python programming", "Statistics and linear algebra", "Machine Learning", "Deep Learning and model deployment"],
    colleges: ["IITs and IIITs", "IISc Bengaluru (research pathways)", "NITs", "Universities offering AI/Data Science programmes"],
  },
  "Data & AI": {
    fresher: "₹3.5–9 LPA", experienced: "₹9–25+ LPA",
    courses: ["Excel and SQL", "Python for data analysis", "Statistics", "Power BI/Tableau or Machine Learning, as relevant"],
    colleges: ["IITs and NITs", "IIITs", "Universities with Statistics/Data Science programmes", "Recognised BCA/B.Sc/MCA colleges"],
  },
  Cybersecurity: {
    fresher: "₹3–7 LPA", experienced: "₹7–20+ LPA",
    courses: ["Networking and Linux", "Security fundamentals", "SIEM and incident response", "Ethical hacking labs and recognised certifications"],
    colleges: ["IITs/NITs with relevant computing programmes", "IIITs", "Universities offering Cybersecurity/IT", "Recognised computer science colleges"],
  },
  Healthcare: {
    fresher: "₹2.4–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Relevant clinical or laboratory fundamentals", "Patient safety and professional ethics", "Practical training/internship", "Specialisation-specific training"],
    colleges: ["AIIMS and other government medical institutes (where applicable)", "State health science universities", "Recognised medical/laboratory colleges", "Accredited institutions for the selected qualification"],
  },
  "Healthcare & Pharmacy": {
    fresher: "₹2–4.5 LPA", experienced: "₹4.5–10+ LPA",
    courses: ["Pharmacology and pharmaceutics", "Clinical pharmacy and drug safety", "Regulatory affairs or pharmacovigilance", "GMP/quality assurance and practical training"],
    colleges: ["NIPER institutes (for eligible postgraduate routes)", "Jamia Hamdard", "Institute of Chemical Technology, Mumbai", "PCI-recognised pharmacy colleges"],
  },
  "Healthcare & Biotechnology": {
    fresher: "₹2.5–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Molecular biology and genetics", "Biotechnology laboratory techniques", "Bioinformatics basics", "Research methods and quality systems"],
    colleges: ["IITs with relevant life-science programmes", "NIPER (selected related programmes)", "Central/state universities", "Recognised biotechnology and life-science institutes"],
  },
  Engineering: {
    fresher: "₹3–7 LPA", experienced: "₹7–18+ LPA",
    courses: ["Core engineering fundamentals", "CAD/simulation or domain tools", "Safety and quality standards", "Industry projects and internships"],
    colleges: ["IITs and NITs", "IIITs (for relevant branches)", "State government engineering colleges", "Accredited engineering institutions"],
  },
  Design: {
    fresher: "₹2.5–6 LPA", experienced: "₹6–18+ LPA",
    courses: ["Design principles and visual communication", "Figma or relevant design software", "Portfolio and case studies", "User research and prototyping, where relevant"],
    colleges: ["NID campuses", "IIT design programmes", "NIFT (for relevant design specialisations)", "Recognised design colleges"],
  },
  Business: {
    fresher: "₹3–7 LPA", experienced: "₹7–20+ LPA",
    courses: ["Business communication", "Excel and data analysis", "Project/product management fundamentals", "Internship and case-study practice"],
    colleges: ["IIMs (for eligible management programmes)", "Delhi University colleges", "State and central universities", "Accredited business schools"],
  },
  Finance: {
    fresher: "₹3–7 LPA", experienced: "₹7–20+ LPA",
    courses: ["Accounting and financial statements", "Advanced Excel", "Financial modelling and valuation", "Relevant finance certifications"],
    colleges: ["Delhi University commerce colleges", "IIMs (for eligible management programmes)", "Recognised commerce/economics colleges", "Universities with finance programmes"],
  },
  Law: {
    fresher: "₹3–8 LPA", experienced: "₹8–25+ LPA",
    courses: ["LLB/recognised law qualification", "Legal research and drafting", "Moot courts/internships", "Specialisation-specific legal practice"],
    colleges: ["National Law Universities", "Faculty of Law, University of Delhi", "Recognised university law departments", "BCI-approved law colleges"],
  },
  Government: {
    fresher: "Pay varies by post and pay level", experienced: "Pay varies by post, grade and allowances",
    courses: ["Exam-specific syllabus preparation", "Current affairs and general studies", "Reasoning and quantitative aptitude, where required", "Answer writing/mock tests for the chosen exam"],
    colleges: ["A recognised university for graduation where required", "Official exam-board resources and libraries", "Choose institutions based on the exact exam and qualification"],
  },
  "Government & Policy": {
    fresher: "₹3–7 LPA", experienced: "₹7–18+ LPA",
    courses: ["Public policy fundamentals", "Research and report writing", "Statistics/data analysis", "Policy internships and domain research"],
    colleges: ["Public policy schools and university departments", "Delhi School of Economics (relevant pathways)", "Central/state universities", "Recognised economics/political science programmes"],
  },
  "Science & Research": {
    fresher: "₹2.5–6 LPA", experienced: "₹6–15+ LPA",
    courses: ["Subject-specific foundations", "Research methodology and statistics", "Laboratory/field methods", "Higher studies or specialised research training"],
    colleges: ["IISc Bengaluru", "IISERs", "Central universities", "IITs and recognised research institutes"],
  },
  Science: {
    fresher: "₹2.5–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Subject-specific foundations", "Laboratory safety and methods", "Research methodology", "Data analysis and relevant higher studies"],
    colleges: ["IISc Bengaluru and IISERs (relevant programmes)", "Central universities", "State universities", "Recognised science colleges"],
  },
  "Science & Mathematics": {
    fresher: "₹3–7 LPA", experienced: "₹7–18+ LPA",
    courses: ["Advanced mathematics", "Statistics and probability", "Programming/data analysis", "Research or applied specialisation"],
    colleges: ["IISc Bengaluru", "IISERs (relevant programmes)", "Indian Statistical Institute (relevant programmes)", "Central/state universities"],
  },
  Education: {
    fresher: "₹2.5–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Subject knowledge", "Teaching methodology", "Required teacher-training qualification", "Classroom practice and assessment"],
    colleges: ["Recognised teacher-training institutions", "Central/state universities", "Regional Institutes of Education", "Institutions approved for the required qualification"],
  },
  "Education & Counseling": {
    fresher: "₹2.5–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Counseling fundamentals", "Psychology and communication", "Ethics and supervised practice", "Relevant postgraduate/professional training"],
    colleges: ["Central/state universities", "Recognised psychology departments", "Universities offering counseling/education programmes", "Institutions with supervised practical training"],
  },
  Media: {
    fresher: "₹2.5–6 LPA", experienced: "₹6–18+ LPA",
    courses: ["Writing/storytelling or video production", "Relevant editing/creation tools", "Portfolio development", "Digital publishing and audience analytics"],
    colleges: ["Indian Institute of Mass Communication (relevant courses)", "Recognised media schools", "Central/state universities", "Skill-focused institutes with portfolio training"],
  },
  "Media & Marketing": {
    fresher: "₹2.5–6 LPA", experienced: "₹6–18+ LPA",
    courses: ["SEO and digital marketing fundamentals", "Content and social media strategy", "Analytics and campaign measurement", "Hands-on campaign projects"],
    colleges: ["Recognised media/marketing colleges", "Central/state universities", "Accredited business schools", "Skill-focused institutes with practical projects"],
  },
  "Business & Marketing": {
    fresher: "₹3–7 LPA", experienced: "₹7–20+ LPA",
    courses: ["Marketing strategy", "Consumer behaviour", "Digital analytics", "Brand and campaign projects"],
    colleges: ["IIMs (for eligible management programmes)", "Delhi University colleges", "Accredited business schools", "Recognised marketing programmes"],
  },
  Agriculture: {
    fresher: "₹2.5–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Agricultural science fundamentals", "Field/laboratory methods", "GIS/data analysis where relevant", "Research and internship experience"],
    colleges: ["ICAR-recognised agricultural universities", "State agricultural universities", "Central universities with relevant programmes", "Recognised agriculture colleges"],
  },
  Environment: {
    fresher: "₹2.5–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Environmental science and ecology", "GIS/data analysis", "Environmental laws and impact assessment", "Fieldwork and sustainability reporting"],
    colleges: ["TERI School of Advanced Studies", "Central/state universities", "IITs with relevant programmes", "Recognised environmental science departments"],
  },
  Aviation: {
    fresher: "Varies widely by licence, employer and role", experienced: "Varies widely by licence, employer and role",
    courses: ["Required aviation training/licensing", "Aviation safety and regulations", "Communication and operational procedures", "Medical/fitness requirements where applicable"],
    colleges: ["DGCA-approved training organisations for pilot licensing", "Recognised aviation-management institutes", "Verify current approval before enrolling"],
  },
  Hospitality: {
    fresher: "₹2.5–5 LPA", experienced: "₹5–12+ LPA",
    courses: ["Hospitality operations", "Customer service and communication", "Food/safety standards where relevant", "Hotel internship and operations practice"],
    colleges: ["Institute of Hotel Management (IHM) campuses", "NCHMCT-affiliated institutes", "Recognised hospitality colleges", "Accredited hotel-management programmes"],
  },
  Defence: {
    fresher: "Pay depends on entry, rank and allowances", experienced: "Pay depends on rank, service and allowances",
    courses: ["Prepare for the relevant official entry exam", "Physical fitness and medical standards", "General knowledge and reasoning", "Check current official eligibility and age criteria"],
    colleges: ["NDA/IMA/OTA or other official training route, as applicable", "Use official recruitment notifications", "Confirm eligibility for the exact entry route"],
  },
  Sports: {
    fresher: "Highly variable by sport and performance", experienced: "Highly variable by sport, contracts and achievements",
    courses: ["Structured sport-specific coaching", "Fitness, nutrition and recovery basics", "Performance analysis", "Competition experience and qualified coaching"],
    colleges: ["Sports Authority of India centres (where eligible)", "Recognised sports universities", "State sports academies", "Accredited coaching/training institutes"],
  },
  "Skilled Careers": {
    fresher: "₹1.8–4 LPA", experienced: "₹4–8+ LPA or self-employment income",
    courses: ["Relevant ITI/diploma or vocational training", "Safety procedures and tool use", "Apprenticeship and supervised practice", "Trade-specific certification where required"],
    colleges: ["Government ITIs", "NCVT/SCVT-affiliated institutes", "Recognised polytechnics", "Approved apprenticeship/training centres"],
  },
};

function getCareerInsights(career) {
  const category = career.category || "Technology";
  const insights = CAREER_INSIGHT_BY_CATEGORY[category] || {
    fresher: "Varies by role, location and employer",
    experienced: "Varies by experience, specialisation and employer",
    courses: ["Build core subject knowledge", "Complete relevant practical projects", "Seek internships or supervised experience", "Consider recognised role-specific certifications"],
    colleges: ["Central and state universities with relevant programmes", "Recognised colleges offering the required qualification", "Check current accreditation and course eligibility before applying"],
  };
  const title = career.title || "";
  let eligibilityNote = "Eligibility depends on the exact job and employer. Check the latest official course, licensing and recruitment requirements before applying.";
  if (/Doctor \/ Physician/i.test(title)) eligibilityNote = "Typically requires an eligible medical entrance route, MBBS and registration; specialist roles require additional postgraduate training.";
  else if (/Pharmacist/i.test(title)) eligibilityNote = "Pharmacy roles generally require a recognised D.Pharm/B.Pharm/Pharm.D qualification and registration where required by the role and state rules.";
  else if (/Pilot/i.test(title)) eligibilityNote = "Requires the applicable DGCA licensing pathway, medical fitness and required flight training; confirm current rules with DGCA-approved sources.";
  else if (/Lawyer/i.test(title)) eligibilityNote = "Requires a recognised law degree and enrolment with the relevant State Bar Council to practise as an advocate.";
  else if (/Civil Services Officer|Government Policy Analyst/i.test(title)) eligibilityNote = "Eligibility, age limits and degree requirements depend on the specific examination or recruitment notice.";
  else if (/Defence Officer/i.test(title)) eligibilityNote = "Age, education, medical fitness and selection requirements vary by defence entry; check the latest official notification.";
  return { ...insights, eligibilityNote };
}

function getRoadmapCareerName(title) {

  if (title === "AI / ML Engineer") {

    return "AI/ML Engineer";

  }



  return title;

}



/* =========================================================

   COMPONENT

\========================================================= */



function CareerDetails() {

  const navigate = useNavigate();

  const location = useLocation();

  const { careerName } = useParams();



  const career = useMemo(() => {

    const stateCareer = location.state?.career;



    if (stateCareer) {

      return getCareerData(stateCareer);

    }



    const decodedName = normalizeCareerName(careerName);



    const found = CAREER_DATABASE.find(

      (item) => normalizeCareerName(item.title) === decodedName

    );



    return found || null;

  }, [location.state, careerName]);



  /* -----------------------------

     404

  ----------------------------- */



  if (!career) {

    return (

      <div className="career-detail-error">

        <div>

          <span>404</span>



          <h1>Career not found</h1>



          <p>

            We couldn't find the career you're looking for.

            Explore our career library to discover another path.

          </p>



          <button onClick={() => navigate("/careers")}>

            ← Back to Careers

          </button>

        </div>

      </div>

    );

  }



  const match = Math.max(

    0,

    Math.min(100, Number(career.match) || 0)

  );



  const roadmapCareer = getRoadmapCareerName(career.title);



  const matchLabel = getMatchLabel(match);



  const matchMessage = getMatchMessage(

    match,

    career.title

  );



  const careerInsights = getCareerInsights(career);

  const careerSignals = [

    `${career.category} pathway`,

    `${career.skills.length} core skills`,

    `${career.roles.length} common roles`,

  ];



  const exploreRelated = () => {

    navigate("/careers");

  };



  const openRoadmap = () => {

    localStorage.setItem(

      "careerSaathiSelectedCareer",

      roadmapCareer

    );



    navigate(

      `/roadmap?career=${encodeURIComponent(

        roadmapCareer

      )}`

    );

  };



  return (

    <div className="career-detail-page">



      {/* BACKGROUND */}



      <div className="detail-glow detail-glow-one" />

      <div className="detail-glow detail-glow-two" />



      {/* NAVBAR */}



      <nav className="detail-nav">



        <button

          className="detail-back"

          onClick={() => navigate("/careers")}

        >

          ← Careers

        </button>



        <button

          className="detail-logo"

          onClick={() => navigate("/")}

        >

          ✦ Career<span>Saathi</span>

        </button>



        <button

          className="detail-dashboard"

          onClick={() => navigate("/dashboard")}

        >

          Dashboard

        </button>



      </nav>



      {/* MAIN */}



      <main className="career-detail-main">



        {/* HERO */}



        <section className="career-detail-hero">



          <div className="detail-hero-left">



            <div className="detail-icon">

              {career.icon || "✨"}

            </div>



            <div className="detail-category">

              {career.category}

            </div>



            <h1>{career.title}</h1>



            <p className="detail-description">

              {career.description}

            </p>



            <div className="detail-actions">



              <button

                className="start-roadmap-btn"

                onClick={openRoadmap}

              >

                Start My Roadmap

                <span>→</span>

              </button>



              <button

                className="secondary-detail-btn"

                onClick={() => navigate("/assessment")}

              >

                Improve My Match

              </button>



            </div>



          </div>



          {/* MATCH */}



          <div className="detail-match-card">



            <div className="match-ring">



              <div className="match-ring-inner">



                <strong>

                  {match || "—"}%

                </strong>



                <span>Match</span>



              </div>



            </div>



            <div className="match-card-text">



              <span>Your compatibility</span>



              <h3>{matchLabel}</h3>



              <p>{matchMessage}</p>



            </div>



          </div>



        </section>



        {/* QUICK STATS */}



        <section className="career-stats">



          <div className="detail-stat">

            <span>01</span>

            <small>Career Area</small>

            <strong>{career.category}</strong>

          </div>



          <div className="detail-stat">

            <span>02</span>

            <small>Recommended Education</small>

            <strong>{career.education}</strong>

          </div>



          <div className="detail-stat">

            <span>03</span>

            <small>Your Match</small>

            <strong>

              {match ? `${match}%` : "Explore"}

            </strong>

          </div>



        </section>



        {/* PERSONALIZED SIGNALS */}



        <section className="career-signal-section">



          <div className="signal-heading">



            <span className="info-label">

              CAREERSAATHI INSIGHT

            </span>



            <h2>

              Why this career is worth exploring

            </h2>



            <p>

              CareerSaathi connects your career exploration

              experience with the information available for

              this career path.

            </p>



          </div>



          <div className="career-signal-grid">



            {careerSignals.map((signal, index) => (

              <div

                className="career-signal-card"

                key={signal}

              >

                <span>0{index + 1}</span>

                <strong>{signal}</strong>

                <small>

                  Part of your career exploration journey

                </small>

              </div>

            ))}



          </div>



        </section>



        {/* INDIA-SPECIFIC CAREER DETAILS */}
        <section className="career-extra-section">
          <div className="career-extra-heading">
            <span className="info-label">CAREER PLANNING · INDIA</span>
            <h2>Plan your next step with clarity</h2>
            <p>Use these as starting points and verify current requirements with the relevant institution or employer.</p>
          </div>

          <div className="career-extra-grid">
            <article className="career-extra-card eligibility-card">
              <span className="extra-card-icon">🎓</span>
              <span className="extra-card-kicker">ELIGIBILITY</span>
              <h3>What qualification do you need?</h3>
              <p className="extra-card-main">{career.education || "A relevant recognised qualification"}</p>
              <p>{careerInsights.eligibilityNote}</p>
            </article>

            <article className="career-extra-card salary-card">
              <span className="extra-card-icon">₹</span>
              <span className="extra-card-kicker">INDICATIVE INDIA SALARIES</span>
              <h3>What could you earn?</h3>
              <div className="salary-row"><span>Fresher / entry level</span><strong>{careerInsights.fresher}</strong></div>
              <div className="salary-row"><span>Experienced</span><strong>{careerInsights.experienced}</strong></div>
              <p className="salary-disclaimer">Indicative estimates, not a guarantee. Pay varies by city, skills, employer, qualifications and market conditions.</p>
            </article>

            <article className="career-extra-card courses-card">
              <span className="extra-card-icon">📚</span>
              <span className="extra-card-kicker">RECOMMENDED LEARNING</span>
              <h3>Courses and skills to focus on</h3>
              <ul className="extra-list">
                {careerInsights.courses.map((course) => <li key={course}>{course}</li>)}
              </ul>
            </article>

            <article className="career-extra-card colleges-card">
              <span className="extra-card-icon">🏛️</span>
              <span className="extra-card-kicker">COLLEGES & INSTITUTES</span>
              <h3>Where can you study?</h3>
              <ul className="extra-list">
                {careerInsights.colleges.map((college) => <li key={college}>{college}</li>)}
              </ul>
              <p className="college-disclaimer">Examples of institutions/routes to research, not a ranking or admission guarantee. Verify the exact course and current recognition before applying.</p>
            </article>
          </div>
        </section>

        {/* INFORMATION */}



        <section className="career-information">



          <div className="information-main">



            {/* OVERVIEW */}



            <div className="info-block">



              <div className="info-label">

                CAREER OVERVIEW

              </div>



              <h2>

                What does a{" "}

                <span>{career.title}</span> do?

              </h2>



              <p>

                A {career.title} works in the{" "}

                {career.category.toLowerCase()} field and

                applies professional knowledge to solve

                practical problems.

              </p>



              <p>

                The exact responsibilities can vary by

                organization, specialization and experience.

                Building strong fundamentals and gaining

                practical experience can help you understand

                whether this path fits your long-term goals.

              </p>



            </div>



            {/* SKILLS */}



            <div className="info-block">



              <div className="info-label">

                CORE SKILLS

              </div>



              <h2>

                Skills you'll build

              </h2>



              <div className="detail-skills">



                {career.skills.map((skill, index) => (



                  <div

                    className="detail-skill"

                    key={`${skill}-${index}`}

                  >



                    <span>

                      {String(index + 1).padStart(2, "0")}

                    </span>



                    <strong>{skill}</strong>



                    <small>

                      Build & practice

                    </small>



                  </div>



                ))}



              </div>



            </div>



            {/* CAREER JOURNEY */}



            <div className="info-block">



              <div className="info-label">

                CAREER JOURNEY

              </div>



              <h2>

                A possible growth path

              </h2>



              <div className="career-journey">



                <div className="journey-item">

                  <span>01</span>

                  <div>

                    <strong>Build Foundations</strong>

                    <p>

                      Learn the core concepts and

                      fundamentals required for the field.

                    </p>

                  </div>

                </div>



                <div className="journey-item">

                  <span>02</span>

                  <div>

                    <strong>Build Practical Skills</strong>

                    <p>

                      Work on projects, exercises,

                      tools and real-world problems.

                    </p>

                  </div>

                </div>



                <div className="journey-item">

                  <span>03</span>

                  <div>

                    <strong>Gain Experience</strong>

                    <p>

                      Develop a portfolio through

                      internships, projects or practical work.

                    </p>

                  </div>

                </div>



                <div className="journey-item">

                  <span>04</span>

                  <div>

                    <strong>Grow Your Career</strong>

                    <p>

                      Move toward specialized roles,

                      leadership or advanced study.

                    </p>

                  </div>

                </div>



              </div>



            </div>



          </div>



          {/* SIDEBAR */}



          <aside className="career-sidebar">



            {/* EDUCATION */}



            <div className="side-card">



              <span className="side-label">

                EDUCATION

              </span>



              <h3>

                Recommended Path

              </h3>



              <p>

                {career.education}

              </p>



            </div>



            {/* ROLES */}



            <div className="side-card">



              <span className="side-label">

                POSSIBLE ROLES

              </span>



              <h3>

                Where can you work?

              </h3>



              <div className="role-list">



                {career.roles.map((role) => (



                  <div

                    className="role-item"

                    key={role}

                  >

                    <span>✓</span>

                    {role}

                  </div>



                ))}



              </div>



            </div>



            {/* ROADMAP */}



            <div className="roadmap-cta">



              <div className="cta-symbol">

                ✦

              </div>



              <span>

                PERSONALIZED JOURNEY

              </span>



              <h3>

                Ready to start?

              </h3>



              <p>

                Follow a structured CareerSaathi

                roadmap and start building the skills

                needed for this path.

              </p>



              <button onClick={openRoadmap}>

                Open Roadmap

                <span>→</span>

              </button>



            </div>



          </aside>



        </section>



        {/* FINAL CTA */}



        <section className="career-final-cta">



          <div>



            <span>

              KEEP EXPLORING

            </span>



            <h2>

              Your career is bigger than one option.

            </h2>



            <p>

              Explore more career paths and compare

              different possibilities before making

              your next decision.

            </p>



          </div>



          <button onClick={exploreRelated}>

            Explore More Careers →

          </button>



        </section>



      </main>



      {/* FOOTER */}



      <footer className="detail-footer">



        <div>

          <strong>

            ✦ Career<span>Saathi</span>

          </strong>



          <p>

            Your journey. Your strengths. Your future.

          </p>

        </div>



        <p>

          © 2026 CareerSaathi

        </p>



      </footer>



    </div>

  );

}



export default CareerDetails;

export interface PersonalDetails {
  name: string;
  location: string;
  email: string;
  phone: string;
  headline: string;
  summary: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface Skill {
  name: string;
  level?: string; // e.g. "Advanced", "Intermediate"
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
  color: string; // Tailwind glow border color (blue, purple, cyan, etc)
}

export interface Project {
  id: string;
  title: string;
  tech: string[];
  description: string;
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  details: string; // Long-form description/details for expanded view
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  iconName: string; // Lucide icon reference string
  credentialUrl?: string;
}

export interface Achievement {
  title: string;
  description: string;
  date?: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  duration: string;
  grade: string;
  gradeLabel: string; // e.g. "CGPA" or "Percentage"
}

export const personalDetails: PersonalDetails = {
  name: "C. Nymisha Reddy",
  location: "Hyderabad, India",
  email: "nymishareddyc@gmail.com",
  phone: "7396785888",
  headline: "Computer Science Engineer | Full Stack Developer | AI & Cloud Enthusiast",
  summary: "I am a Computer Science Engineering graduate passionate about building practical software solutions using Java, React, Node.js, JavaScript, and cloud technologies. I enjoy solving real-world problems through scalable web applications and AI-powered solutions. I continuously learn new technologies and am currently seeking opportunities in Software Development, Full Stack Development, Cloud, and AI.",
  github: "https://github.com/nymishareddy",
  linkedin: "https://linkedin.com/in/nymisha-reddy",
  resumeUrl: "#", // Placeholder for resume download
};

export const skillCategories = {
  "Languages": {
    category: "Languages",
    color: "from-cyan-500 to-blue-500",
    skills: [{ name: "Java" }, { name: "Python" }]
  },
  "Frontend": {
    category: "Frontend",
    color: "from-blue-500 to-indigo-500",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" }
    ]
  },
  "Backend": {
    category: "Backend & DB",
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MySQL" },
      { name: "MongoDB" }
    ]
  },
  "Cloud & Tools": {
    category: "Cloud & Tools",
    color: "from-teal-500 to-emerald-500",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "AWS" },
      { name: "VS Code" }
    ]
  }
};

export const skillList: SkillCategory[] = [
  {
    category: "Languages",
    color: "cyan",
    skills: [{ name: "Java" }, { name: "Python" }]
  },
  {
    category: "Frontend Development",
    color: "blue",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" }
    ]
  },
  {
    category: "Backend & Databases",
    color: "purple",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MySQL" },
      { name: "MongoDB" }
    ]
  },
  {
    category: "Cloud & Developer Tools",
    color: "emerald",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "AWS" },
      { name: "VS Code" }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Swasthya – AI Mental Health Platform",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Machine Learning"],
    description: "An AI-powered mental health platform designed for students and educational institutions to perform assessment and intervention workflows.",
    features: [
      "Student mental health assessment",
      "Teacher dashboard",
      "Parent notifications",
      "Counselor recommendations",
      "Complete intervention workflow",
      "Machine learning-based predictions",
      "Responsive dashboard"
    ],
    githubUrl: "https://github.com/nymishareddy/mental-health-app",
    details: "Swasthya is my Final Year Project. It implements a complete dashboard for students, teachers, and counselors. The system assesses mental health parameters via questionnaires, utilizes a Machine Learning backend to predict stress/anxiety risk levels, triggers automated alerts to parents if scores cross a safe threshold, and provides counselor recommendation matching. It bridges the gap between students, guardians, and academic counselors for early intervention."
  },
  {
    id: "project-2",
    title: "Ending Hunger",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML", "CSS"],
    description: "A full-stack food donation platform connecting food donors with volunteers to reduce food wastage.",
    features: [
      "Donor registration",
      "Volunteer management",
      "OTP authentication",
      "Food tracking",
      "Secure database",
      "Responsive interface"
    ],
    githubUrl: "https://github.com/nymishareddy/ending-hunger",
    details: "Ending Hunger addresses food wastage by creating a real-time logistics connection. Donors can register and list excess food, which triggers notifications for nearby registered volunteers. It features OTP verification for secure distribution handoffs, food tracking from collection to delivery, and active volunteer dispatch tracking via a secure, relational database backend built on PHP and MySQL."
  },
  {
    id: "project-3",
    title: "Business Listing App",
    tech: ["React", "Next.js", "Tailwind CSS", "Google Places API"],
    description: "A business discovery application that helps users explore nearby businesses, listings, and places.",
    features: [
      "Nearby search",
      "Maps integration",
      "Ratings",
      "Reviews",
      "Categories",
      "Navigation support",
      "Responsive UI"
    ],
    githubUrl: "https://github.com/nymishareddy/business-listing-app-discover-v2",
    liveUrl: "https://business-listing-app-discover-v2.vercel.app/",
    details: "A modern discovery client built using Next.js. It connects with the Google Places API to dynamically fetch and display local businesses based on the user's geographic location. Users can search by category (restaurants, shops, services), view ratings and active reviews, see interactive maps, and get navigation coordinates. The UI is designed with clean Tailwind flex grids and is fully mobile-friendly."
  },
  {
    id: "project-4",
    title: "Movie Recommendation System",
    tech: ["Python", "Streamlit", "Machine Learning"],
    description: "A content-based movie recommendation engine suggesting movies based on user preferences and search similarity.",
    features: [
      "Cosine Similarity",
      "CountVectorizer",
      "TMDB Dataset",
      "Poster API",
      "Top movie recommendations"
    ],
    githubUrl: "https://github.com/nymishareddy/movie-recommender-system",
    liveUrl: "https://movie-recommender-system-igkrxy52pzbnxuz6vkj9zu.streamlit.app/",
    details: "This machine learning project uses natural language processing (NLP) to recommend movies. Built on the TMDB dataset, it creates text tags for each film (combining genres, cast, crew, and overview). It fits a CountVectorizer model to build sparse matrices and calculates Cosine Similarity scores. The web interface is built in Streamlit and displays recommendations along with film posters fetched live from the TMDB API."
  }
];

export const certifications: Certification[] = [
  {
    title: "5-Day AI Agents",
    issuer: "Kaggle",
    iconName: "Cpu",
    credentialUrl: "https://www.kaggle.com/certification/badges/nymishareddy/108"
  },
  {
    title: "Oracle Cloud Infrastructure Generative AI Professional",
    issuer: "Oracle",
    iconName: "BrainCircuit",
    credentialUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=4F2BAC1D29C625826842669E168C7912B7C5888B16AFE4FB31382EE84B3FEF76"
  },
  {
    title: "Microsoft AI Skills Fest",
    issuer: "Microsoft",
    iconName: "Award",
    credentialUrl: "https://www.credly.com/badges/58e3ba61-4e16-4862-9e44-bb498fdf6893/linked_in?t=tgtulo"
  },
  {
    title: "AWS Learning Certificates",
    issuer: "Amazon Web Services",
    iconName: "Cloud",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_DQnqYpmDKcCPG2hds_1755114292220_completion_certificate.pdf"
  },
  {
    title: "KMIT Full Stack Project Certificate",
    issuer: "Keshav Memorial Institute of Technology",
    iconName: "FileCode",
    credentialUrl: "#"
  }
];

export const achievements: Achievement[] = [
  {
    title: "Completed Multiple Full-Stack Projects",
    description: "Successfully designed and deployed multiple end-to-end full stack web applications including an AI mental health platform, food logistics portal, and place listings application.",
    date: "2024 - 2026"
  },
  {
    title: "Participated in Hackathons",
    description: "Collaborated in fast-paced software hackathons to develop prototypes, solving problems in health-tech and social welfare.",
    date: "2024 - 2025"
  },
  {
    title: "Cloud Learning Programs",
    description: "Completed extensive cloud architectures training under Oracle OCI and Amazon Web Services, earning foundational and advanced certifications.",
    date: "2025"
  },
  {
    title: "AI Learning Initiatives",
    description: "Studied neural networks, Large Language Models (LLMs), prompt engineering, and agentic workflows, resulting in Generative AI Professional credentials.",
    date: "2025"
  },
  {
    title: "SQL Learning",
    description: "Mastered relational databases, schema normalization, complex joins, and query optimization for MySQL and PostgreSQL architectures.",
    date: "2024"
  },
  {
    title: "Technical Workshops",
    description: "Attended advanced workshops on Next.js architectures, React compilers, Streamlit deployment, and machine learning model integrations.",
    date: "2024 - 2025"
  }
];

export const educationList: Education[] = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science Engineering",
    institution: "Keshav Memorial Institute of Technology",
    duration: "2022 – 2026",
    grade: "8.32 / 10",
    gradeLabel: "CGPA"
  },
  {
    degree: "Intermediate",
    field: "MPC (Maths, Physics, Chemistry)",
    institution: "Gowtham Junior College",
    duration: "2020 – 2022",
    grade: "95.5%",
    gradeLabel: "Percentage"
  },
  {
    degree: "CBSE (Class X)",
    field: "General Secondary Education",
    institution: "Pallavi Model School",
    duration: "2020",
    grade: "9.2",
    gradeLabel: "CGPA"
  }
];

export const profile = {
  name: "Ashwini Raut",
  role: "Software Developer",
  headline: "Software Developer | Frontend Engineer",
  location: "Navi Mumbai, Maharashtra, India",
  phoneDisplay: "+91 8767278963",
  phoneHref: "tel:+918767278963",
  email: "ashwini18jan@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/ashwini-raut-08b414202/",
  linkedinLabel: "linkedin.com/in/ashwini-raut-08b414202",
  githubUrl: "https://github.com/ashwini4019",
  githubLabel: "github.com/ashwini4019",
} as const;

export const resumeSummary = [
  "Software Developer with hands-on experience primarily working on web application development using React.js, Next.js, TypeScript, JavaScript, HTML, CSS, and Tailwind CSS.",
  "Experienced in building responsive interfaces, reusable components, API integration, debugging, and software testing, including functional, UI, responsive, and regression testing.",
] as const;

export const typingTitles = [
  "Software Developer | Frontend Engineer",
  "Frontend Engineer",
  "React & Next.js Developer",
] as const;

export const featuredStack = ["React.js", "Next.js", "TypeScript", "Tailwind CSS"] as const;

export const resumeDownloadPath = "/resume/pdf";
export const resumeDownloadName = "Ashwini Raut FrontEnd Engineer QA.pdf";
export const resumeViewPath = "/resume";

export const navLinks = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#hire", id: "hire", label: "Hire" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

export const hirePoints = [
  {
    title: "Frontend",
    detail: "Product screens and reusable interface pieces, including work taken from Figma.",
  },
  {
    title: "Interfaces",
    detail: "Responsive layouts and reusable UI components, including work implemented from Figma designs.",
  },
  {
    title: "APIs and testing",
    detail: "REST API integration, debugging, and functional, UI, responsive, and regression testing.",
  },
] as const;

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Frontend",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks",
    skills: ["React.js", "Next.js", "Tailwind CSS", "SCSS"],
  },
  {
    title: "State Management",
    skills: ["Redux Toolkit"],
  },
  {
    title: "APIs",
    skills: ["Axios", "REST APIs"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Testing",
    skills: [
      "Functional Testing",
      "UI Testing",
      "Responsive Testing",
      "Regression Testing",
      "Bug Reporting",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Bitbucket", "Postman", "VS Code"],
  },
];

export type ExperienceItem = {
  role: string;
  organization: string;
  mode: string;
  location: string;
  period: string;
  responsibilities: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Freelance Web Developer – Portfolio Website",
    organization: "Client: Uttam Ghosh",
    mode: "Remote",
    location: "Client project",
    period: "July 2026 – August 2026",
    responsibilities: [
      "Designed and developed a responsive portfolio website for illustrator Uttam Ghosh.",
      "Implemented responsive layouts and presented portfolio content across desktop and mobile devices.",
    ],
  },
  {
    role: "Software Developer",
    organization: "ASK Indora (Associated with AoapPark.com)",
    mode: "Hybrid",
    location: "Navi Mumbai, Maharashtra, India",
    period: "December 2025 – July 2026",
    responsibilities: [
      "Developed and maintained application features as requirements changed.",
      "Built responsive, reusable UI components and implemented interfaces based on Figma designs and project requirements.",
      "Integrated REST APIs, debugged application issues, and collaborated with the development team on feature improvements.",
      "Performed functional, UI, responsive, and regression testing; reported defects and verified fixes.",
    ],
  },
  {
    role: "Technical Trainer – MERN Stack Development",
    organization: "IT TRINITY COMPUTERS",
    mode: "Hybrid",
    location: "Panvel, Maharashtra, India",
    period: "January 2025 – November 2025",
    responsibilities: [
      "Delivered practical training in HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, and MongoDB.",
      "Guided learners through web development concepts, APIs, debugging, and project implementation.",
      "Supported learners with coding problems, projects, and development best practices.",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
};

export const projectsIntro =
  "A photography and films website for Om Babhane, and a portfolio for illustrator Uttam Ghosh.";

export const projects: Project[] = [
  {
    id: "om-babhane",
    title: "Om Babhane Photography and Films",
    description:
      "A website for Om Babhane Films & Photography, with wedding photography, films, packages, selected work, and contact details.",
    stack: ["HTML", "CSS"],
    image: "/projects/om-babhane.jpg",
    imageAlt: "Bride portrait from the Om Babhane Photography and Films website",
    githubUrl: "https://github.com/ashwini4019/Om-babhane-Photography-and-films",
    liveUrl: "https://ashwini4019.github.io/Om-babhane-Photography-and-films/",
  },
  {
    id: "uttam-ghosh",
    title: "Uttam Ghosh Portfolio",
    description:
      "A responsive portfolio for illustrator Uttam Ghosh, presenting illustration, political cartoons, photography, design, and paintings on desktop and mobile.",
    stack: ["React"],
    image: "/projects/uttam-ghosh.jpg",
    imageAlt: "Portrait of Uttam Ghosh from his portfolio website",
    liveUrl: "https://uttam-ghosh-portfolio.onrender.com/",
  },
];

export type EducationItem = {
  title: string;
  organization: string;
  period: string;
  detail?: string;
  kind: "degree" | "certification";
};

export const education: EducationItem[] = [
  {
    title: "Bachelor of Science in Information Technology (B.Sc. IT)",
    organization: "Shri D. D. Vispute College of Science, Commerce & Management",
    period: "July 2018 – August 2021",
    detail: "CGPA: 7.9",
    kind: "degree",
  },
  {
    title: "Full Stack Web Development – MERN",
    organization: "Edureka Learning",
    period: "August 2024 – November 2024",
    kind: "certification",
  },
];

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: "+91-8767278963",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [profile.linkedinUrl, profile.githubUrl].filter(Boolean),
  knowsAbout: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "REST APIs"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Shri D. D. Vispute College of Science, Commerce & Management",
  },
};


export const profile = {
  name: "Shanzay Rafiq",
  role: "Full-Stack Web Developer",
  location: "Karachi, Pakistan",
  email: "shanzayrafiq.work@gmail.com",
  tagline: "Turning Ideas Into Digital Reality.",
  description:
    "I build modern, responsive and user-friendly web applications using React, Next.js and the MERN stack.",
  github: "https://github.com/shanzayrafiqwork-spec",
  linkedin: "https://www.linkedin.com/in/shanzay-rafiq-196619386",
  instagram: "https://www.instagram.com/shan_zayrafiq",
  resume: "/resume.pdf",
  image: "/images/profile.png",
};

export const skills = [
  {
    category: "Frontend Development",
    items: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 80 },
      { name: "React.js", level: 85 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 75 },
      { name: "MongoDB", level: 75 },
      { name: "Mongoose", level: 75 },
    ],
  },
  {
    category: "Tools & Technologies",
    items: [
      { name: "Git", level: 80 },
      { name: "GitHub", level: 80 },
      { name: "Vercel", level: 80 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Sahulat",
    subtitle: "Everyday Services Booking Platform",
    description:
      "A full-stack platform for discovering and booking everyday household services, featuring authentication, role-based access, service listings and booking workflows.",
    technologies: ["Next.js", "JavaScript", "MongoDB", "JWT"],
    category: "Full Stack",
    github: "https://github.com/shanzayrafiqwork-spec/femhack",
    live: "https://sahulat-self.vercel.app/services",
    image: "/images/sahulat.png",
  },
  {
    id: 2,
    title: "Library Management System",
    subtitle: "Library Management Web Application",
    description:
      "A web-based library management application designed to manage library operations through a user-friendly interface.",
    technologies: ["React", "JavaScript", "Web Development"],
    category: "Web Application",
    github: "https://github.com/shanzayrafiqwork-spec",
    live: "https://library-management-system-one-beta.vercel.app/",
    image: "/images/library.png",
  },
];

export const certificates = [
  {
    id: 1,
    title: "FemHack-2026",
    subtitle: "Certificate of Participation — 6 Hours",
    organization: "Saylani Mass IT Training",
    year: "2026",
    image: "/certificates/femhack-6-hours.png",
  },
  {
    id: 2,
    title: "FemHack-2026",
    subtitle: "Certificate of Participation — 8 Hours",
    organization: "Saylani IT Training Programme",
    year: "2026",
    image: "/certificates/femhack-8-hours.png",
  },
  {
    id: 3,
    title: "Modern Web Application Development",
    subtitle: "Batch 18 — Course Completion",
    organization: "Saylani Mass IT Training",
    year: "2026",
    image: "/certificates/smit-web-app.png",
  },
];

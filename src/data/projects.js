// Only list what is implemented. Move items between lists as the work progresses.
// Add screenshots to src/assets/projects/<slug>/ and they appear automatically.
export const projects = [
  {
    slug: "rblogs",
    title: "RBlogs — Blog Management Platform",
    status: "Partially implemented",
    tone: "amber",
    description: "A blog publishing platform with a backend API and a user-facing frontend.",
    sections: [
      { label: "Implemented", tone: "green", items: ["Backend APIs and database integration", "User authentication and role foundations", "User-facing blog functionality"] },
      { label: "In progress", tone: "amber", items: ["Admin dashboard", "Author dashboard"] },
    ],
    stack: ["React", "Node.js", "Express", "Prisma", "MySQL"],
    role: "Full-stack developer: backend API, database and user-facing frontend.",
    repo: "", // GitHub URL, if public and presentable
    demo: "", // live URL, if deployed and working
  },
  {
    slug: "eclass",
    title: "eClass — Classroom Management Platform",
    status: "In development",
    tone: "blue",
    description: "A university-oriented classroom platform designed to manage teachers, students, classroom access and online learning workflows.",
    sections: [
      { label: "Current development focus", tone: "blue", items: ["Role-based authentication", "Teacher and student workflows", "PostgreSQL database architecture"] },
      { label: "Planned", tone: "gray", items: ["Classroom and live-session functionality"] },
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma"],
    role: "Full-stack developer: architecture, backend and frontend.",
    repo: "",
    demo: "",
  },
];

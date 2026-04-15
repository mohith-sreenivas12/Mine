export const portfolio = {
  name: "Mohith Sreenivas Policherla",
  title: "Software Engineer",
  subtitle: "Java Backend | Frontend Developer | Problem Solver",
  taglines: [
    "Building Scalable Systems",
    "Frontend Excellence",
    "Clean Code Enthusiast",
    "Full Stack Developer"
  ],
  email: "mohith.policherla@gmail.com",
  phone: "+91 9876543210",
  location: "India",
  linkedin: "https://linkedin.com/in/mohith",
  github: "https://github.com/mohith",
  resume: "https://drive.google.com/file/d/resume-link",

  about: {
    description: `I am a passionate Software Engineer with expertise in building scalable backend systems using Java and crafting responsive frontend interfaces with React. With a strong foundation in Data Structures and Algorithms, I solve complex problems efficiently. My experience spans full-stack development, database optimization, and creating user-centric applications.`,
    stats: [
      { label: "Projects Completed", value: 8 },
      { label: "Years Experience", value: 2 },
      { label: "Technologies", value: 15 }
    ]
  },

  skills: {
    programming: ["Java", "Python", "JavaScript"],
    frontend: ["React", "HTML5", "CSS3", "JavaScript ES6+", "Responsive Design"],
    backend: ["JDBC", "J2EE", "REST APIs", "MySQL", "Database Design"],
    tools: ["Git", "GitHub", "Maven", "VS Code", "MySQL Workbench"],
    dsaTopics: ["Arrays", "LinkedLists", "Trees", "Graphs", "Dynamic Programming"]
  },

  projects: [
    {
      id: 1,
      title: "Patient Health Monitoring System",
      description: "Real-time health monitoring system processing 25+ vital data points per minute with optimized JDBC queries achieving sub-200ms response times.",
      image: "🏥",
      tech: ["Java", "JDBC", "MySQL", "REST API"],
      highlights: ["Real-time monitoring", "25+ data points/min", "Sub-200ms latency"],
      github: "https://github.com/mohith/health-monitoring",
      live: "#"
    },
    {
      id: 2,
      title: "Library Management System",
      description: "Comprehensive library management with Java Collections, file I/O, and optimized search algorithms achieving 40% performance improvement.",
      image: "📚",
      tech: ["Java", "Collections", "File I/O", "Data Structures"],
      highlights: ["40% faster search", "Book cataloging", "Member management"],
      github: "https://github.com/mohith/library-system",
      live: "#"
    },
    {
      id: 3,
      title: "Database CRUD Engine",
      description: "Robust JDBC-based CRUD system with batch processing capabilities for high-volume database operations with transaction management.",
      image: "🗄️",
      tech: ["JDBC", "MySQL", "Java", "Batch Processing"],
      highlights: ["Batch operations", "Transaction support", "Query optimization"],
      github: "https://github.com/mohith/crud-engine",
      live: "#"
    },
    {
      id: 4,
      title: "Gym Management System",
      description: "Modern responsive web application for gym membership management with intuitive UI, form validation, and real-time data updates.",
      image: "💪",
      tech: ["React", "JavaScript", "CSS3", "Responsive Design"],
      highlights: ["Responsive UI", "Form validation", "Member tracking"],
      github: "https://github.com/mohith/gym-system",
      live: "#"
    }
  ],

  experience: [
    {
      id: 1,
      title: "Java Full Stack Training",
      company: "Tap Academy",
      duration: "6 Months",
      description: "Comprehensive training covering Java fundamentals, JDBC, J2EE, REST APIs, and full-stack development practices.",
      icon: "🎓"
    },
    {
      id: 2,
      title: "DSA Training",
      company: "CipherSchools",
      duration: "3 Months",
      description: "In-depth Data Structures and Algorithms training with focus on problem-solving and competitive programming.",
      icon: "📊"
    },
    {
      id: 3,
      title: "Frontend Development",
      company: "Self-Directed Learning",
      duration: "Ongoing",
      description: "Continuous learning in React, modern CSS techniques, and responsive design principles.",
      icon: "⚛️"
    }
  ],

  certifications: [
    {
      id: 1,
      title: "Java Programming Fundamentals",
      issuer: "Oracle",
      icon: "☕"
    },
    {
      id: 2,
      title: "Web Development Essentials",
      issuer: "Udemy",
      icon: "🌐"
    },
    {
      id: 3,
      title: "Data Structures Mastery",
      issuer: "CipherSchools",
      icon: "🏆"
    },
    {
      id: 4,
      title: "React Advanced Patterns",
      issuer: "Frontend Masters",
      icon: "⚛️"
    }
  ]
};

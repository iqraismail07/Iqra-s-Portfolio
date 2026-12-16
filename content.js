/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION (content.js)
 * ============================================================================
 *
 * HOW TO EDIT THIS FILE ON GITHUB.COM:
 * 1. Open this file in your repository on github.com and click the pencil icon (Edit).
 * 2. Change any text inside the quotation marks ("..."). Keep the quotes and commas!
 * 3. To ADD an item (like a new project, skill, or certificate):
 *    Copy one { ... }, block, paste it right below, and edit the text.
 * 4. To REMOVE an item:
 *    Delete its entire { ... }, block.
 * 5. To HIDE a link or button:
 *    Leave the value empty as "" (for example: demoUrl: "").
 * 6. To HIDE an entire section (Education, Skills, Projects, or Certificates):
 *    Make its list empty: [] (for example: certificates: []).
 *    Both the section and its navigation link will disappear automatically.
 * 7. Scroll down and click "Commit changes..." to update your live site on Vercel.
 *
 * NOTE: Keep your repository clean — never put passwords, API keys, or secrets here.
 */

window.PORTFOLIO_CONTENT = {
  // --------------------------------------------------------------------------
  // 1. HERO / HOME SECTION
  // --------------------------------------------------------------------------
  hero: {
    name: "Iqra Ismail",
    role: "Aspiring Software Developer | Python | Databases",

    // Words/phrases animated with the typing & deleting cursor on Home.
    typingRoles: [
      "Aspiring Software Developer",
      "Python Developer",
      "Database"
    ],

    intro: "I build database-driven projects with Python, Flask, and SQL, write clean object-oriented backend logic, design structured relational systems, and turn raw data into reliable applications.",

    // Focus highlight pills shown below your hero intro. Set [] to hide.
    highlights: [],

    // Quick summary cards shown at the bottom of Home. Set [] to hide.
    overview: [
      {
        label: "Education",
        value: "BS Mathematics \u2022 3.67 CGPA",
        detail: "CASPAM, BZU Multan (5th Semester)",
        target: "#education",
        icon: "math"
      },
      {
        label: "Core Stack",
        value: "Python, Flask & SQL",
        detail: "SQLite, PostgreSQL & Web UI",
        target: "#skills",
        icon: "database"
      },
      {
        label: "Featured Project",
        value: "SMS-School System",
        detail: "25-Table DB \u2022 5 Roles \u2022 Gemini AI",
        target: "#projects",
        icon: "code"
      },
      {
        label: "Certificates & Role",
        value: "AI SkillBridge & ZCBS",
        detail: "Python Dev \u2022 Finance Secretary",
        target: "#certificates",
        icon: "leadership"
      }
    ],

    // Optional status badge shown above your name. Leave "" to hide it.
    badge: "",

    // Path to your profile photo inside the images/ folder.
    // If the file is missing or set to "", a circle with your initials will show instead.
    photo: "images/photo.jpg",

    // Path to your CV PDF inside the cv/ folder.
    // Leave "" to hide the "View CV" / "Download CV" buttons and Home CV viewer.
    cvLink: "cv/Iqra_Ismail_CV.pdf",
    cvViewText: "View CV",
    cvButtonText: "Download CV"
  },

  // --------------------------------------------------------------------------
  // 2. ABOUT SECTION
  //    If bio is "", and highlights, interests, languages, and leadership are
  //    all [], the About section and its menu link will be hidden.
  // --------------------------------------------------------------------------
  about: {
    bio: "I am Iqra Ismail, a BS Mathematics student (5th semester, 3.67 CGPA) at CASPAM, BZU Multan, and an aspiring Software Developer. I build database-driven applications with Python, Flask, SQL, SQLite, and PostgreSQL, alongside interactive web tools for mathematics and academic planning. I contributed as a Python Developer on AI SkillBridge and currently serve as Finance Secretary at ZCBS (2026–2027). My focus is turning analytical thinking into clean, reliable software.",

    // Snapshot cards summarizing Education, Skills, Projects, and Achievements.
    highlights: [
      {
        label: "Education",
        value: "BS Mathematics (CGPA 3.67)",
        detail: "CASPAM, BZU Multan \u2022 5th Semester"
      },
      {
        label: "Core Tech Stack",
        value: "Python, Flask & SQL",
        detail: "SQLite, PostgreSQL, HTML, CSS & JS"
      },
      {
        label: "Featured Project",
        value: "SMS-School System",
        detail: "25-Table DB \u2022 5 Roles \u2022 Gemini AI"
      },
      {
        label: "Recognition & Roles",
        value: "AI SkillBridge & ZCBS",
        detail: "Python Developer \u2022 Finance Secretary"
      }
    ],

    // List of your interests. Copy or delete lines as needed.
    interests: [
      "Relational Database Design",
      "Python & Flask Backend",
      "SQL & Data Analysis",
      "Applied Math & Modeling",
      "Machine Learning & AI",
      "Web Development (HTML/CSS/JS)",
      "Algorithms & Problem Solving"
    ],

    // Languages you speak. Replace placeholders or delete lines.
    languages: [
      "English",
      "Urdu"
    ],

    // Leadership & involvement roles. Copy one { ... }, block to add more, or set [] to hide.
    leadership: [
      {
        role: "Finance Secretary",
        organization: "ZCBS",
        period: "2026 - 2027",
        description: "Manage the society's budget, financial records, and expense tracking with accuracy, and coordinate fund allocation and financial planning for events."
      },
      {
        role: "Python Developer (AI SkillBridge)",
        organization: "Team Future Builders \u2022 CASPAM, BZU",
        period: "Sep 2026",
        description: "Contributed Python development, technical implementation, and teamwork in building the AI SkillBridge Intelligent Career & Skill Development Platform."
      },
      {
        role: "Interdepartmental Speaker",
        organization: "Zakariyan Debating Society \u2022 CASPAM, BZU",
        period: "Dec 2024",
        description: "Represented CASPAM in the Payam-e-Iqbal Interdepartmental Speech Competition, strengthening public speaking and clear communication."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. EDUCATION SECTION
  //    Set to [] to hide the Education section and its menu link.
  //    Edit degree, CGPA, semester progress, or coursework subjects below.
  // --------------------------------------------------------------------------
  education: [
    {
      degree: "Bachelor of Science (BS) in Mathematics",
      institution: "Bahauddin Zakariya University (BZU)",
      department: "Center for Advanced Studies in Pure and Applied Mathematics (CASPAM) \u2014 Multan, Pakistan",
      period: "2024 - 2028",
      cgpa: "3.67",

      // Degree progress bar (completed vs remaining semesters)
      progress: {
        completedSemesters: 4,
        totalSemesters: 8,
        statusLabel: "4 Semesters Completed \u2022 5th Semester Running"
      },

      details: "4-year undergraduate degree combining pure mathematics, applied mathematical modeling, and computational problem solving.",

      // Grouped subjects shown inside the Education tab.
      // Copy or remove any subject inside "..." or add another { category, subjects } block.
      coursework: [
        {
          category: "Pure Mathematics",
          subjects: [
            "Calculus I, II & III",
            "Linear Algebra",
            "Real Analysis",
            "Complex Analysis",
            "Abstract Algebra (Group & Ring Theory)",
            "Topology",
            "Number Theory",
            "Differential Geometry",
            "Functional Analysis"
          ]
        },
        {
          category: "Applied Mathematics",
          subjects: [
            "Ordinary Differential Equations (ODEs)",
            "Partial Differential Equations (PDEs)",
            "Numerical Analysis",
            "Mathematical Modeling",
            "Classical & Fluid Mechanics",
            "Probability & Statistics",
            "Operations Research & Optimization",
            "Vector & Tensor Analysis"
          ]
        },
        {
          category: "Computing",
          subjects: [
            "Programming Fundamentals (Python)",
            "Data Structures & Algorithms",
            "Database Systems (SQL, PostgreSQL, SQLite)",
            "Discrete Mathematics",
            "Mathematical Computing (MATLAB / LaTeX)",
            "Machine Learning (ML)"
          ]
        }
      ]
    }
    // To add another education entry, copy the { ... } block above, add a comma after }, and paste it here.
  ],

  // --------------------------------------------------------------------------
  // 4. SKILLS SECTION (Grouped)
  //    Set to [] (or leave items: []) to hide a group or the whole section.
  // --------------------------------------------------------------------------
  skills: [
    {
      category: "Programming & Development",
      subtitle: "Python, SQL & Backend Logic",
      items: [
        "Python",
        "SQL",
        "Backend Development",
        "Object-Oriented Programming",
        "Data Structures & Algorithms"
      ]
    },
    {
      category: "Mathematics & Statistics",
      subtitle: "Analysis, Algebra & Probability",
      items: [
        "Real Analysis",
        "Linear Algebra",
        "Probability Theory",
        "Statistical Methods",
        "Mathematical Modeling"
      ]
    },
    {
      category: "Data & Database Technologies",
      subtitle: "PostgreSQL, SQLite & Relational Design",
      items: [
        "PostgreSQL",
        "SQLite",
        "SQL",
        "Database Management",
        "Data Analysis"
      ]
    },
    {
      category: "Web Development",
      subtitle: "HTML, CSS & Interactive UI",
      items: ["HTML", "CSS", "JavaScript"]
    },
    {
      category: "Development Tools",
      subtitle: "Editors & Version Control",
      items: ["VS Code", "Git", "GitHub"]
    }
  ],

  // --------------------------------------------------------------------------
  // 5. PROJECTS SECTION
  //    Set to [] to hide the Projects section and its menu link.
  //    Leave githubUrl, demoUrl, or screenshot as "" to hide that element.
  // --------------------------------------------------------------------------
  projects: [
    {
      title: "School Management System (SMS-School)",
      subtitle: "Full-Stack Role-Based School Operations & Analytics Dashboard",
      description: "A complete, database-driven School Management System built with Python (Flask) and SQLite for KG to 10th grade administration. Designed with a normalized 25-table relational database, automated first-run setup, role-based access control, and an integrated bilingual Gemini AI Assistant.",
      screenshot: "images/school-management-dashboard.jpg",
      tags: ["Python", "Flask", "SQLite", "SQL", "HTML / CSS / JS", "Role-Based Auth", "Gemini AI"],

      // Key project details shown as glowing cards below the dashboard screenshot
      highlights: [
        {
          title: "Relational SQLite Database",
          description: "25 normalized tables with foreign-key enforcement, incremental SQL migrations (v2-v10), audit logging, and one-click database backup and restore."
        },
        {
          title: "5-Role Access Control",
          description: "Deny-by-default permission guards across Super Admin, Principal, Clerk, Teacher, and Student portals covering admissions, attendance, exams, fees, timetables, and certificates."
        },
        {
          title: "Bilingual Gemini AI Assistant",
          description: "Integrated Google Gemini assistant supporting English and Urdu with role-aware school context, quick action prompts, and persistent SQLite chat history."
        }
      ],

      // Core modules visible in the system
      modules: [
        "Dashboard Analytics",
        "Students & Admissions",
        "Teachers & Leaves",
        "Classes & Subjects",
        "Timetable & Attendance",
        "Exams, Report Cards & Gazette",
        "Fees, Challans & Defaulters",
        "Salaries, Expenses & Certificates"
      ],

      githubUrl: "",
      demoUrl: ""
    },
    {
      title: "Algebra II Explorer",
      subtitle: "Interactive Abstract Algebra & Group Theory Explorer",
      description: "A 10-tab interactive mathematics web application covering group homomorphisms, isomorphism theorems, p-groups, Sylow theorems (including Diffie\u2013Hellman and Pohlig\u2013Hellman), quotient groups & subgroup lattices, quizzes, formula sheets, Python & Maple code, and book exercises.",
      screenshot: "",
      tags: ["HTML / CSS / JS", "Abstract Algebra", "Group Theory", "Python & Maple", "Interactive Math"],
      githubUrl: "https://github.com/iqraismail07/Algebra2_explorer",
      demoUrl: "https://iqraismail07.github.io/Algebra2_explorer/"
    },
    {
      title: "Student Performance & CGPA Planner",
      subtitle: "MATH 303 Real Analysis Decision-Support & Academic Planning App",
      description: "A 10-tab interactive Real Analysis and CGPA planning tool modeling marks-to-CGPA as a piecewise-linear function, CGPA sequences, target GPA solving (IVT & bisection), mark sensitivity (derivatives), study-time optimization (Extreme Value Theorem), retake simulation, and scenario comparison.",
      screenshot: "",
      tags: ["HTML / CSS / JS", "Real Analysis", "Numerical Methods", "CGPA Modeling", "Interactive UI"],
      githubUrl: "https://github.com/iqraismail07/CGPA-planner",
      demoUrl: "https://iqraismail07.github.io/CGPA-planner/"
    }
    // Copy one { ... }, block above to add a new project.
  ],

  // --------------------------------------------------------------------------
  // 6. CERTIFICATES SECTION
  //    Set to [] to hide the Certificates section and its menu link.
  //    Put your certificate files in the certificates/ folder:
  //    - Image files (.jpg, .jpeg, .png, .webp) open in an enlarged view on click.
  //    - PDF files (.pdf) open in a new tab on click.
  //    Leave file as "" if you have not uploaded the file yet.
  // --------------------------------------------------------------------------
  certificates: [
    {
      title: "Certificate of Appreciation \u2014 Python Developer (AI SkillBridge)",
      issuer: "Centre for Advanced Studies in Pure and Applied Mathematics (CASPAM), BZU Multan \u2022 Team Future Builders",
      year: "24 September 2026",
      description: "Awarded in recognition of valuable contribution, technical implementation, and teamwork as a Python Developer in building the AI SkillBridge Intelligent Career & Skill Development Platform.",
      file: "certificates/ai-skillbridge-python-developer.jpg"
    },
    {
      title: "Certificate of Appreciation \u2014 Payam-e-Iqbal Speech Competition",
      issuer: "Centre for Advanced Studies in Pure and Applied Mathematics (CASPAM) \u2022 Zakariyan Debating Society, BZU",
      year: "05 Dec 2024",
      description: "Presented for active participation in the Payam-e-Iqbal Interdepartmental Speech Competition organized by the Zakariyan Debating Society (CASPAM Chapter) at Bahauddin Zakariya University.",
      file: "certificates/payam-e-iqbal-certificate.jpg"
    }
    // Copy one { ... }, block above (with a comma) to add more certificates.
  ],

  // --------------------------------------------------------------------------
  // 7. CONTACT SECTION
  //    Leave any link as "" to hide it.
  // --------------------------------------------------------------------------
  contact: {
    heading: "Get in Touch",
    intro: "Feel free to reach out for entry-level opportunities, database or Python projects, or collaborations.",
    email: "iqraismail4353@gmail.com",
    linkedin: "https://www.linkedin.com/in/iqra-ismail-1234b534a",
    github: "https://github.com/iqraismail07",

    // Set to false to hide the message form.
    showForm: true
  },

  // --------------------------------------------------------------------------
  // 8. AI ASSISTANT WIDGET
  //    Set enabled: false to hide the floating AI assistant button.
  // --------------------------------------------------------------------------
  assistant: {
    enabled: true,
    name: "Iqra AI Assistant",
    subtitle: "Portfolio Guide",
    buttonLabel: "Ask Iqra AI",
    greeting: "Hi! I'm Iqra's AI Assistant. Ask me anything about her Python & SQL skills, BS Mathematics education, SMS-School project, certificates, or CV.",
    quickPrompts: [
      "Tell me about Iqra",
      "What are her Python & SQL skills?",
      "Explain the SMS-School project",
      "Education & CGPA",
      "How to contact or view CV?"
    ]
  },

  // --------------------------------------------------------------------------
  // 9. FOOTER
  // --------------------------------------------------------------------------
  footer: {
    name: "Iqra Ismail",
    year: "2026" // Or set to "auto" to always use the current year
  }
};

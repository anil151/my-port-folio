// Edit these values as your details, projects, and focus evolve.
// Replace every bracketed TODO with accurate information before publishing.
export const portfolioContent = {
  profile: {
    name: "Anil Kumar",
    role: "Aspiring Full Stack Developer — MERN Stack",
    tagline: "Building my skills across the MERN stack.",
    photoPath: "/profile.jpg",
    photoAlt: "Portrait of Anil Kumar",
    resumePath: "", // Set to "/resume.pdf" after adding public/resume.pdf.
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    paragraph:
      "I'm Anil Kumar, an aspiring full stack developer focused on the MERN stack.",
    developmentGoals: [
      "Continue developing full-stack skills with the MERN stack.",
      "Build and document projects as they are completed.",
    ],
  },

  // Add or remove entries to keep this list accurate to your skills.
  skills: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "JavaScript",
    "HTML",
    "CSS",
    "Git/GitHub",
    "[MY OTHER SKILLS]",
  ],

  // Replace each placeholder with a real project and its exact repository URL.
  projects: [
    {
      slug: "contact-book",
      title: "Contact Book",
      description:
        "An authenticated MERN contact manager for creating and organizing contacts into groups. Users can search and filter contacts, mark favourites, and view contact statistics. The React/Vite client uses a Node.js and Express API backed by MongoDB.",
      problem:
        "Keeping contact details organized and easy to find across groups, favourites, and search results.",
      solution:
        "Provides authenticated contact and group management, paginated lists, search and filtering, favourites, and contact statistics through a React client and Express/MongoDB API.",
      image: {
        src: "/contact-book-dashboard.png",
        alt: "Contact Book dashboard with navigation, contact statistics, and a recent contact card",
      },
      screenshots: [
        {
          src: "/contact-book-dashboard.png",
          alt: "Contact Book dashboard with navigation, contact statistics, and a recent contact card",
        },
        { src: "", alt: "[TODO: describe Contact Book screenshot 2 accurately]" },
      ],
      tags: ["MongoDB", "Express", "React", "Node.js", "JWT", "Vite"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/anil151/contact-book",
        },
        {
          label: "Live Demo",
          url: "", // TODO: add a live demo URL if one is available.
        },
      ],
    },
    {
      slug: "aarogya-drishti",
      repositoryName: "AAROGYA-DRISTI",
      title: "Aarogya Drishti",
      description:
        "A multilingual oral-health demonstration platform with role-based dashboards, patient QR and consent workflows, screening, referrals, and video consultations. Built with React/Vite, Node.js/Express, MongoDB, and a Python FastAPI service. Seeded data is synthetic, and the demonstration AI adapter is not clinically validated.",
      problem:
        "Coordinating oral-health screening and follow-up across patients, care providers, and staff in multilingual workflows.",
      solution:
        "Provides role-based patient, doctor, and staff workflows for consent-based screening, referrals, and telemedicine, with multilingual assistance. The platform uses synthetic demo records, and its AI adapter is not clinically validated.",
      image: {
        src: "/aarogya-drishti.png",
        alt: "Aarogya Drishti landing page showing a patient and clinician illustration",
      },
      screenshots: [
        {
          src: "/aarogya-drishti.png",
          alt: "Aarogya Drishti landing page showing a patient and clinician illustration",
        },
        { src: "", alt: "[TODO: describe Aarogya Drishti screenshot 2 accurately]" },
      ],
      tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "Python", "FastAPI"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/anil151/AAROGYA-DRISTI",
        },
        {
          label: "Live Demo",
          url: "", // TODO: add a live demo URL if one is available.
        },
      ],
    },
    {
      slug: "leave-management-system",
      title: "Leave Management System",
      description:
        "A role-based leave management system where employees apply for leave and track request status while managers review, approve, or reject requests and manage leave types. Built with React/Vite, Node.js/Express, and MongoDB/Mongoose, with JWT-based authentication.",
      problem:
        "Employees and managers need a shared workflow for submitting, reviewing, and tracking leave requests and leave types.",
      solution:
        "Provides employee leave-request and request-history pages, manager approval and rejection screens, and leave-type administration through a React client and Express API backed by MongoDB.",
      image: {
        src: "/leave-management-login.png",
        alt: "Leave Management System sign-in page with an introduction and work-account form",
      },
      screenshots: [
        {
          src: "/leave-management-login.png",
          alt: "Leave Management System sign-in page with an introduction and work-account form",
        },
        { src: "", alt: "[TODO: describe Leave Management screenshot 2 accurately]" },
      ],
      tags: ["MongoDB", "Mongoose", "Express", "React", "Node.js", "JWT", "Vite"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/anil151/leave-management-system",
        },
        {
          label: "Live Demo",
          url: "", // TODO: add a live demo URL if one is available.
        },
      ],
    },
    {
      slug: "ecowear",
      repositoryName: "EcoWear",
      title: "EcoWear Marketplace",
      description:
        "A sustainable fashion resale and repair marketplace with buyer, seller, repair-partner, and admin roles. It supports clothing listings and search, orders, repair bookings, messaging, reviews, sustainability impact scores, and auctions. Built with React/Vite, Node.js/Express, and MongoDB/Mongoose, with JWT authentication. AI grading and payment use demo adapters by default.",
      problem:
        "People buying and selling secondhand clothing need a shared place to discover items and arrange garment repairs.",
      solution:
        "Combines role-based resale listings, search, orders, repair bookings, messaging, reviews, sustainability impact views, and auctions. Its default AI-grading and payment adapters are demonstrations, not verified authenticity checks or live payment processing.",
      image: {
        src: "/ecowear-marketplace.png",
        alt: "EcoWear Marketplace promotional image showing sustainable clothing, resale, and repair",
      },
      screenshots: [
        {
          src: "/ecowear-marketplace.png",
          alt: "EcoWear Marketplace promotional image showing sustainable clothing, resale, and repair",
        },
        { src: "", alt: "[TODO: describe EcoWear screenshot 2 accurately]" },
      ],
      tags: [
        "React",
        "Vite",
        "React Router",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "JWT",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/anil151/EcoWear",
        },
        {
          label: "Live Demo",
          url: "", // TODO: add a live demo URL if one is available.
        },
      ],
    },
  ],

  journey: [
    "Deepening my understanding of the MERN stack.",
    "Practicing data structures and algorithms.",
    "Learning deployment workflows for full-stack applications.",
    "Building and documenting projects as they are completed.",
  ],

  github: {
    username: "anil151",
    hiddenRepositories: [],
    fallbackRepositories: [
      {
        id: "student-grade-portal",
        name: "student-grade-portal",
        html_url: "https://github.com/anil151/student-grade-portal",
        description:
          "The Student Grade Portal is a user-friendly web application designed to help students and teachers easily manage and view academic grades. The application provides a simple and organized platform where student information, subjects, marks, grades, and overall performance can be displayed and managed efficiently.",
        language: null,
        stargazers_count: 0,
      },
      {
        id: "contact-book",
        name: "contact-book",
        html_url: "https://github.com/anil151/contact-book",
        description: "",
        language: null,
        stargazers_count: 0,
      },
      {
        id: "aarogya-dristi",
        name: "AAROGYA-DRISTI",
        html_url: "https://github.com/anil151/AAROGYA-DRISTI",
        description: "",
        language: null,
        stargazers_count: 0,
      },
      {
        id: "ecowear",
        name: "EcoWear",
        html_url: "https://github.com/anil151/EcoWear",
        description: "",
        language: "JavaScript",
        stargazers_count: 0,
      },
      {
        id: "ecowear-marketplace",
        name: "ecowear-marketplace",
        html_url: "https://github.com/anil151/ecowear-marketplace",
        description: "",
        language: null,
        stargazers_count: 0,
      },
      {
        id: "leave-management-system",
        name: "leave-management-system",
        html_url: "https://github.com/anil151/leave-management-system",
        description: "",
        language: "JavaScript",
        stargazers_count: 0,
      },
      {
        id: "itda",
        name: "ITDA",
        html_url: "https://github.com/anil151/ITDA",
        description: "",
        language: null,
        stargazers_count: 0,
      },
      {
        id: "itda-mern",
        name: "ITDA--MERN",
        html_url: "https://github.com/anil151/ITDA--MERN",
        description: "This is web site ASR district roads issues",
        language: "HTML",
        stargazers_count: 0,
      },
    ],
    repositoryDescriptions: {
      itda:
        "Practice code organized into HTML, CSS, JavaScript, and React folders, with a calculator exercise and Git-command notes. This is a forked learning collection, not an original project.",
    },
  },

  education: {
    degree: "B.Tech",
    college: "Simhadri Educational Society Group of Institutions",
    year: "2023-2026",
    cgpa: "7.50",
    certifications: ["[CERTIFICATION]"],
  },

  contact: {
    email: "[EMAIL]",
    githubUrl: "https://github.com/anil151",
    formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || "",
  },
};

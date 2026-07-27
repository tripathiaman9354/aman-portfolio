export const PROJECTS = [
  {
    id: '01',
    icon: '📚',
    title: 'ISBN-Based Library Management System',
    status: 'completed',
    desc: 'Full-stack library platform with User, Librarian & Admin dashboards. Features ISBN-based book search via external APIs, JWT auth, book rental, cart, wishlist, and return management.',
    stack: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'JWT', 'Tailwind CSS'],
    github: null,  
    live: null,
    internal: true,
    screenshots: ['HomePage2.png', 'User_Page.png', 'User_Page_allFeatures.png','Librarian_Page.png', 'Librarian_Page_allFeatures.png', 'AdminPage.png'], 
    youtube: null,
  },
  {
    id: '02',
    icon: '🌐',
    title: 'Lava Software Sharing Portal',
    status: 'completed',
    desc: 'A multi-role web portal (Admin & ODM users) for managing Chipsets & Projects with secure file sharing, custom authentication, and real-time file upload tracking — built during a 6-month industry internship at Lava International Ltd.',
    stack: ['Java', 'Spring Boot', 'Thymeleaf', 'MySQL', 'Hibernate/JPA', 'JavaScript'],
    github: 'https://github.com/tripathiaman9354/-Lava-software-sharing-portal',
    live: null,
    internal: false,
    screenshots: ['login.png', 'forgot-password.png', 'verify-otp.png', 'reset-password.png', 'admin-dashboard.png', 'user-dashboard.png', 'odm.png', 'create-odm.png', 'delete-rename-odm.png', 'chipset.png', 'chipset-project.png', 'projects.png', 'createprojects.png', 'project-folder.png', 'user-insideproject.png', 'sofwarefiles.png', 'upload-software.png', 'uploading-softwareprogess.png', 'admin-folder-files.png' ], 
    youtube: null,
  },
  {
    id: '03',
    icon: '🛍️',
    title: 'Vesta — Clothing E-Commerce Website',
    status: 'completed',
    desc: 'A modern, fully responsive clothing e-commerce platform built with React.js. Features product browsing with multi-filter support, shopping cart & checkout flow, order tracking, and a dedicated admin dashboard for managing products, orders, and users.',
    stack: ['React.js', 'Tailwind CSS', 'Vite', 'React Router'],
    github: 'https://github.com/tripathiaman9354/vesta-clothing-website',
    live: null,
    internal: false,
    screenshots: ['homepage.png', 'collections.png', 'admin-dashboard2.png', 'loginAndCreateAccount.png'],
    youtube: null,
  },
]

export const SKILLS = [
  {
    cat: 'LANGUAGES',
    tags: ['Java', 'JavaScript', 'Python'],
  },
  {
    cat: 'BACKEND',
    tags: ['Spring Boot', 'Spring Security', 'Hibernate/JPA', 'REST APIs', 'JWT'],
  },
  {
    cat: 'FRONTEND',
    tags: ['React.js', 'Thymeleaf', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    cat: 'DATABASE',
    tags: ['MySQL', 'PostgreSQL', 'JPA / Hibernate'],
  },
  {
    cat: 'TOOLS',
    tags: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code', 'DBeaver', 'Apache Tomcat'],
  },
  {
    cat: 'CERTIFICATIONS',
    tags: ['Java — Infosys Springboard', 'Python — NASSCOM'],
  },
]

export const EXPERIENCE = [
  {
    period: 'MAY 2026 — PRESENT',
    title: 'Full Stack Developer Intern',
    company: 'NABENG Software Technologies Pvt Ltd.',
    location: 'Hybrid (Remote + On-site Weekends) · Dwarka Sector-12, Delhi',
    points: [
      'Building the ISBN-Based Library Management System, a full-stack responsive platform with User, Librarian, and Admin dashboards.',
      'Developed the frontend using React.js and backend using Spring Boot with a modular REST API architecture.',
      'Implemented JWT-based authentication and role-based access control across all three user roles.',
      'Integrated Razorpay and COD payment flows along with a complete rental-return workflow management system.',
      'Built delivery and pickup assignment logic with automated PDF slip generation for order tracking.',
      'Implemented a real-time notification system with periodic status updates for rental and delivery tracking.',
    ],
  },
  {
    period: 'NOV 2025 — MAY 2026',
    title: 'Java Backend Development Intern',
    company: 'Lava International Ltd.',
    location: 'Noida Sec-62',
    points: [
      'Developed a Spring Boot + Thymeleaf web application for dynamic content rendering.',
      'Built and consumed RESTful APIs for backend-frontend communication.',
      'Built a custom authentication filter (AuthFilter) for role-based access control across modules.',
      'Integrated MySQL database and optimized queries for better performance.',
      'Improved system performance and ensured secure access control across modules.',
    ],
  },
]

export const SOCIAL = {
  email: 'amankumartripathi1221@gmail.com',
  phone: '+91-9354039013',
  github: 'https://github.com/tripathiaman9354',
  linkedin: 'https://www.linkedin.com/in/jesuisamantripathi/',
  location: 'Dwarka, Delhi',
}

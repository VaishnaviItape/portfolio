import profileImg from '../assets/profile.jpg';

export const profile = {
    name: "Vaishnavi Itape",
    fullName: "Vaishnavi Vishnu Itape",
    initials: "VI",
    role: "Software Engineer | Full Stack Developer",
    headlineRole: "Software Engineer & Full Stack Developer",
    company: "DASP Digital Pvt. Ltd.",
    experienceYears: "2+",
    location: "Sangli, Maharashtra, India",
    email: "vaishnaviitape9005@gmail.com",
    phone: "+91 9307829005",
    phoneHref: "+919307829005",
    availability: "Open to Software Engineer & Full Stack Roles",

    // Replace src/assets/profile.jpg with a real headshot, then set hasPhoto to true.
    hasPhoto: false,
    imgSrc: profileImg,

    // Drop your final one-page PDF into public/Vaishnavi_Itape_Resume.pdf and set:
    // resumeUrl: "/Vaishnavi_Itape_Resume.pdf"
    // When null, clicking "Resume" opens the built-in printable ATS-ready preview modal.
    resumeUrl: null,

    summary:
        "Results-driven Full Stack Software Developer with 2+ years of experience architecting, developing, and deploying scalable web and cross-platform mobile applications using React.js, Angular, React Native, TypeScript, and Node.js. Proven track record of delivering multi-module ERP systems, banking-sector platforms, and real estate portals featuring Role-Based Access Control (RBAC), RESTful API integrations, CI/CD pipelines, and PostgreSQL and Firebase data workflows.",

    stats: [
        { value: "2+", label: "Years Experience" },
        { value: "12+", label: "ERP Modules Built" },
        { value: "3", label: "Tech Organizations" },
        { value: "9.25", label: "B.Sc. CS CGPA" },
    ],

    workExperience: [
        {
            role: "Full Stack Web Developer",
            company: "DASP Digital Pvt. Ltd.",
            duration: "Feb 2026 – Present",
            type: "Full-Time",
            highlights: [
                {
                    title: "Kaksha Plus School ERP",
                    detail: "Architected and delivered 12+ full-stack ERP modules across 7 institutional workflows (Admissions, Fees, Academics, HR, Student, Teacher, and Parent portals), owning relational schema design, REST API workflows, and responsive UI.",
                },
                {
                    title: "Rent Management Mobile App",
                    detail: "Engineered a cross-platform mobile application in React Native (Expo) unifying property, floor, room, and tenant administration into a single streamlined workflow.",
                },
                {
                    title: "DevOps & Internal Tooling",
                    detail: "Built a Docker deployment admin panel to centralize container-based application rollouts and developed an internal Sales CRM to track team sales activity.",
                },
            ],
            tech: ["React.js", "React Native", "Expo", "Node.js", "PostgreSQL", "Docker"],
        },
        {
            role: "Angular Developer",
            company: "Techvant Software Technologies",
            duration: "Mar 2025 – Jan 2026",
            type: "Full-Time",
            highlights: [
                {
                    title: "Vision India Banking Platform",
                    detail: "Built enterprise Angular interfaces with Ant Design and Role-Based Access Control (RBAC) permission matrices to secure multi-role financial workflows.",
                },
                {
                    title: "Skill Paradise Web Application",
                    detail: "Delivered the Skill Paradise React.js web application with responsive user interfaces and modular component architecture.",
                },
                {
                    title: "REST API Integration",
                    detail: "Integrated and validated RESTful APIs across client-facing and internal products.",
                },
            ],
            tech: ["Angular", "TypeScript", "Ant Design", "React.js", "RBAC", "REST APIs"],
        },
        {
            role: "Software Developer Intern",
            company: "UV Tech Soft, Sangli",
            duration: "Jun 2024 – Feb 2025",
            type: "Internship",
            highlights: [
                {
                    title: "Trainee Management System",
                    detail: "Built a 7-module Angular web application automating trainee onboarding, syllabus mapping, feedback collection, and progress reporting.",
                },
                {
                    title: "Sangli Properties Real Estate Platform",
                    detail: "Implemented master data modules (Room, Project, City, and Trending Projects) and a document-based Record Keeping System.",
                },
                {
                    title: "Product UI & Healthcare Analytics",
                    detail: "Delivered frontend UI components for pockIT and supported the Aravaya healthcare analytics platform with FHIR standards research, user-persona definition, and business-logic mapping.",
                },
            ],
            tech: ["Angular", "TypeScript", "REST APIs", "FHIR Research", "UI Engineering"],
        },
    ],

    education: [
        {
            degree: "Master of Computer Applications (MCA)",
            institution: "Shivaji University",
            year: "2024 – 2026",
            score: "CGPA: 08.03",
        },
        {
            degree: "B.Sc. in Computer Science",
            institution: "Shivaji University",
            year: "2021 – 2024",
            score: "CGPA: 9.25",
        },
    ],

    certifications: [
        {
            title: "Introduction to Artificial Intelligence",
            issuer: "IBM SkillsBuild",
            date: "Completed Nov 2026",
        },
        {
            title: "Core Java, C, and C++ Programming",
            issuer: "Compcare IT Solutions, Sangli",
            date: "Certified",
        },
        {
            title: "Future Skills Training in Core Java & OOP",
            issuer: "FUEL Institute, Pune",
            date: "Certified",
        },
        {
            title: "6-Day Employability Skills Programme",
            issuer: "Mahindra Pride & Naandi Foundation",
            date: "Completed",
        },
    ],

    languages: ["English", "Hindi", "Marathi"],

    skillGroups: [
        {
            title: "Frontend & Mobile",
            key: "frontend",
            desc: "Building scalable web and cross-platform mobile interfaces with modular architecture.",
            skills: [
                "React.js",
                "Angular",
                "React Native",
                "Expo",
                "TypeScript",
                "JavaScript (ES6+)",
                "HTML5",
                "CSS3",
                "Context API",
            ],
        },
        {
            title: "UI Frameworks & Styling",
            key: "ui",
            desc: "Crafting responsive, accessible enterprise dashboards and consumer web apps.",
            skills: [
                "Tailwind CSS",
                "Ant Design",
                "Bootstrap",
                "Responsive Web Design",
            ],
        },
        {
            title: "Backend & Databases",
            key: "backend",
            desc: "Designing relational schemas, real-time Firestore workflows, and RESTful APIs.",
            skills: [
                "Node.js",
                "Express.js",
                "RESTful APIs",
                "PostgreSQL",
                "SQL",
                "Firebase Firestore",
            ],
        },
        {
            title: "Testing, DevOps & Tools",
            key: "devops",
            desc: "Shipping reliable code with automated testing, CI/CD pipelines, and container rollouts.",
            skills: [
                "Playwright",
                "Vitest",
                "Docker",
                "GitHub Actions",
                "Git",
                "GitHub",
                "Jira",
                "Postman",
                "Swagger",
                "Axios",
            ],
        },
        {
            title: "Core Practices & CS",
            key: "core",
            desc: "Strong engineering fundamentals for secure, maintainable multi-role software.",
            skills: [
                "Role-Based Access Control (RBAC)",
                "Reusable Component Architecture",
                "Production Support",
                "Core Java",
                "Object-Oriented Programming (OOP)",
            ],
        },
    ],

    social: {
        linkedin: "https://linkedin.com/in/vaishnavi-itape-292124288",
        github: "https://github.com/VaishnaviItape",
        leetcode: "https://leetcode.com/u/Vaishnavi_Itape/",
        portfolio: "https://portfolio-dusky-delta-50.vercel.app/",
    },
};

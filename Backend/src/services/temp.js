const resume = {
    name: "Raman Kumar",
    education: {
        degree: "B.Tech in Computer Science and Engineering",
        college: "Indian Institute of Information Technology, Dharwad",
        year: "3rd Year",
        semester: "5th Semester"
    },
    skills: [
        "C++",
        "JavaScript",
        "TypeScript",
        "Python",
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "SQL",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Git",
        "GitHub",
        "Linux",
        "VS Code",
        "Docker",
        "Data Structures and Algorithms"
    ],
    projects: [
        {
            name: "NextHire",
            description: "AI-powered job preparation platform for resume analysis, interview question generation, and personalized preparation plans.",
            technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT"]
        },
        {
            name: "StayNest",
            description: "Full-stack accommodation booking application.",
            technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Passport.js", "Cloudinary"]
        },
        {
            name: "TradePilot",
            description: "Full-stack web application with authentication and API integration.",
            technologies: ["React", "Vite", "Bootstrap", "Node.js", "Express.js", "MongoDB"]
        }
    ],
    achievements: [
        "Solved 400+ problems on various programming platforms",
        "Accepted into GirlScript Summer of Code 2026",
        "11 merged pull requests across 2 repositories"
    ],
    github: "https://github.com/RamanKumar-Dev"
};

const selfDescription = `
I am a third-year Computer Science and Engineering undergraduate at IIIT Dharwad.
I am passionate about software development, problem-solving, full-stack development,
and open-source contributions.

I have experience with C++, JavaScript, Python, React.js, Next.js, Node.js,
Express.js, MongoDB, and REST APIs.

I have built projects like NextHire, StayNest, and TradePilot.
I have solved more than 400 problems on various programming platforms and contributed to open-source
projects through GirlScript Summer of Code 2026, with 11 merged pull requests
across 2 repositories.

My goal is to become a Software Development Engineer and build impactful
software products.
`;

const jobDescription = `
We are hiring a Software Development Engineer Intern.

Requirements:

1. Strong knowledge of Data Structures and Algorithms.
2. Proficiency in C++, TypeScript, or JavaScript.
3. Understanding of Object-Oriented Programming.
4. Experience with React.js, HTML, CSS, and JavaScript.
5. Backend development experience using Node.js and Express.js.
6. Knowledge of MongoDB, SQL, and REST APIs.
7. Familiarity with Git and GitHub.
8. Understanding of DBMS, Operating Systems, and Computer Networks.
9. Ability to develop scalable and maintainable applications.
10. Good problem-solving, communication, and teamwork skills.

Knowledge of cloud platforms, CI/CD, system design, and deployment
will be considered an advantage.
`;

module.exports = {
  resume,
  selfDescription,
  jobDescription
};

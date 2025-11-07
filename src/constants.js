// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/gla_logo.png';
import bsaLogo from './assets/education_logo/bsa_logo.png';
import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JS', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'JS', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: webverseLogo,
    role: " Backend Developer",
    company: "Freelancing project",
    date: "April 2024 - Present",
    desc: "Worked as a freelance fullstack developer, building modern and responsive web applications for clients. Designed scalable backend systems and integrated RESTful APIs using Node.js and MongoDB. Focused on delivering pixel-perfect UI with ReactJS, Tailwind CSS, and TypeScript to ensure great performance and user experience.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "TypeScript",
      "Node JS",
      "JudgeIO",
      "Tailwind CSS",
      "MongoDB",
      "Redux",
    ],
  },
  {
    id: 1,
    img: agcLogo,
    role: " Frontend Engineer",
    company: "NGO website",
    date: "July 2023 - March 2024",
    desc: "Completed multiple freelance projects focusing on frontend development. Designed and developed dynamic web interfaces using ReactJS, Tailwind CSS, and JavaScript. Enhanced client websites with interactive UI components and responsive layouts to improve accessibility and engagement.",
    skills: [
      "ReactJS",
      "Redux",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
];

  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "Sushila Devi Bansal College of Engineering",
      date: "Sept 2022 - July 2026",
      grade: "8.25 CGPA",
      desc: "I am currently pursuing my Bachelor of Technology (B.Tech) in Computer Science from Sushila Devi Bansal College of Engineering, and will complete it in 2026. During my studies, I have built a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participate in various workshops and technical events, which enhance my skills and knowledge. My experience at Sushila Devi Bansal College of Engineering is helping me grow both technically and professionally.",
      degree: "Bachelor of Engineering",
    },
    
    {
      id: 1,
      img: vpsLogo,
      school: "Sant Keenaram Public School",
      date: "Apr 2019 - March 2021",
      grade: "79.4%",
      desc: "I completed my Class 12 education from Sant Keenaram Public School (CBSE board) in March 2021, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science, securing an overall 79.4%.",
      degree: "CBSE(XII) - PCM ",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "Nanhku Ram Public School",
      date: "Apr 2017 - March 2019",
      grade: "78.6%",
      desc: "I completed my Class 10 education from Nanhku Ram Public School (CBSE board) in March 2019, where I studied Science with Computer, securing an overall 78.6%.",
      degree: "CBSE(X), Science ",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GitHub Profile Viewer",
      description:
      "Built a GitHub Profile Viewer using REST APIs to fetch and display real-time GitHub user data dynamically. Strengthened understanding of API integration and data handling in modern web applications.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/yaasshuu/GitProfikleViewer",
      
    },
    {
      id: 1,
      title: "Leetcode",
      description:
        "Developed a LeetCode-like platform featuring an AI-powered editorial chatbot and real-time submission tracking. Enables users to practice coding, view detailed solution explanations, and analyze performance history.",
      image: csprepLogo,
      tags: ["React JS", "Node.js", "MongoDB","JudgeiO", "Redis", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/yaasshuu/LEETCODE",
      
    },
    {
      id: 2,
      title: "Social-Media",
      description:
        "Developed a dynamic social networking platform where users can share posts, like, comment, and follow others. Implemented interactive features such as real-time like counts, comment updates, and follow/unfollow functionality to simulate a real-world social media experience.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/yaasshuu/SocialMedia",
      
    },
    {
      id: 3,
      title: "Swiggy",
      description:
        "Built a full-featured food delivery web app using React that integrates live APIs to fetch real-time restaurant and menu data. Implemented features like restaurant search, cart management.",
      image: npmLogo,
      tags: ["React JS", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/yaasshuu/SWIGGY",
    
    },
    {
      id: 4,
      title: "Audio-Video Calling",
      description:
        "Developed a web-based communication platform enabling real-time audio and video calls using Socket.IO and WebRTC. Implemented peer-to-peer connection setup, live user availability tracking, and dynamic room creation.",
      image: taskremLogo,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS", "React", "SocketIO"],
      github: "https://github.com/yaasshuu/VideoAudioCalling",
      
    },
    {
      id: 5,
      title: "ChatBot",
      description:
        "AI Chatbot using Gemini LLM – Developed an intelligent chatbot integrated with Google’s Gemini Large Language Model (LLM) to provide contextual and human-like responses. Implemented a real-time chat interface using React and Node.js APIs for seamless interaction..",
      image: webverLogo,
      tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
      github: "https://github.com/yaasshuu/ChatbotLLM",
     
    },
    
  ];  
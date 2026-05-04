import {school, meta, shopify, starbucks,jit,  tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    mui,
    estate,
    express,
    git,
    github,
email,
    html,
    auth,
    camera,
    javascript,
    linkedin,
    mongodb,
    nodejs,
    pricewise,
    react,
    redux,
    snapgram,
    summiz,
    tailwindcss,
    bootstrap,
    threads,
    videocall
} from "../assets/icons";


export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: bootstrap,
        name: "Bootstrap",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
       
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },

    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
   
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: mui,
        name: "Material UI",
        type: "React UI framework"
    },
   
    
];

export const education = [
    {
        title: "B.Tech [CSE]",
        company_name: "Jawaharlal Institute of Technology",
        icon: jit,
        iconBg: "lightgrey",
        date: "2023 - 2027",
        points: [
            "Focusing on the core subjects and major programming fundamentals.",
            "Collaborating with my batchmates and work together for projects and assignments.",
            "Learning responsive design and enhanced features in websites.",
        ],
    },
    {
        title: "Higher Secondary",
        company_name: "12th Maths",
        icon: school,
        iconBg: "#fbc3bc",
        date: "2023",
        points: [
            "Passed with 80%. ",
         
        ],
    }
];

export const socialLinks = [
  
    {
        name: 'goutamsinghpatel2005@gmail.com',
        iconUrl: email, 
        link: 'mailto:goutamsinghpatel2005@gmail.com', 
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/goutam-singh-patel/',
    }
];

export const projects = [
     {
        iconUrl: videocall,
        theme: 'btn-back-green',
        name: 'video-config',
        description: ' Developed a Zoom-like video calling platform using MERN stack, enabling real-time meetings, chat, and secure peer-to-peer connections. ',
        link: 'https://v-call-1on7.onrender.com/',
        github:"https://github.com/goutamsinghpatel/zoom-project",
    },
     {
        iconUrl: camera,
        theme: 'btn-back-green',
        name: 'Photography-web',
        description: 'Welcome to Photosphere, a modern, full-stack photography platform built with the MERN (MongoDB, Express.js, React, Node.js) stack. This website is designed to be a dynamic online portfolio and management system, offering a seamless experience for both photographers and their audience. ',
        link: 'https://photography-web-zeta.vercel.app/',
        github:"https://github.com/goutamsinghpatel/photography-web.git",
    },
    {
        iconUrl: auth,
        theme: 'btn-back-green',
        name: 'Authentication System',
        description: 'This project is a secure MERN-stack authentication system featuring user registration, login, logout, email verification, and password reset. It uses JWT with HTTP-only cookies for protected sessions and integrates SMTP services (Nodemailer, Resend, Brevo) for reliable email delivery. The backend is deployed on Render and the frontend on Vercel, with properly configured CORS and environment variables for secure communication.',
        link: 'https://mern-auth-goutam.vercel.app/',
        github:"https://github.com/goutamsinghpatel/mern-auth.git",
    },
     {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Wanderlust',
        description: 'Created a full-stack replica of the popular travelling platform "Airbnb," enabling users to signup and login, and rent their hotel and home, all the major frontend and backend technologies are used in this web app, users can also give comments, the map function for location is also used in it. ',
        link: 'https://wanderlust-project-cwft.onrender.com/',
        github:"https://github.com/goutamsinghpatel/wanderlust-project",
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Weather App',
        description: 'WeatherApp is an application built using React. It allows users to check the current weather conditions for their location or any city around the world. The app fetches weather data and providing information such as temperature, humidity, etc. Users can also search for specific cities to view their weather details.',
        link: 'https://weather-app-goutam.vercel.app/',
        github:"https://github.com/goutamsinghpatel/weatherApp-.git"
    },

   
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Tic-Toc-Tac',
        description: 'This project delivers a classic, fully functional Tic-Tac-Toe game implemented purely using HTML, CSS, and vanilla JavaScript. It serves as a strong demonstration of core front-end development skills.',
        link: 'https://goutamsinghpatel.github.io/tic-tac-toc/',
        github:"https://github.com/goutamsinghpatel/tic-tac-toc.git",
    },
    
    
];
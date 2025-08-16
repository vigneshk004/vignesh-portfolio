const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 14, suffix: "+", label: "Full-Stack Projects Built" },
  { value: 7, suffix: "+", label: "Technologies Mastered" },
  { value: 7, suffix: "+", label: "DevOps Tools Used" },
  { value: 1, suffix: "", label: "Internship Completed" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [

  {
    review: "Vignesh Kumar brought a strong work ethic and adaptability to our team. His attention to detail and contribution to our website development process helped us build a more polished and responsive platform.",
    imgPath: "/images/exp1.png", // Optional: change to your Freshiance-related image if you have one
    // logoPath: "/images/logo1.png", // Optional: add Freshiance logo if available
    title: "Web Developer Intern",
    date: "July 2024 – September 2024",
    responsibilities: [
      "Helped build the official Freshiance website from scratch using modern development practices.",
      "Collaborated with team members to manage and deploy different versions of the site.",
      "Ensured responsiveness and compatibility across different devices and browsers.",
    ],
  }
  ,

  {
    review: "BuyKart is a fully functional e-commerce platform I developed to simulate a real-world online shopping experience. The project features user authentication, dynamic product listings, a seller dashboard, shopping cart integration, and secure payments using PayPal. It helped me strengthen my full-stack development skills and understand the complete lifecycle of a scalable web application.",
    imgPath: "/images/exp1.png", // Replace with a real screenshot if available
    logoPath: "/images/logo1.png", // Optional: use a BuyKart-style logo or shopping icon
    title: "Full Stack Developer – BuyKart",
    date: "January 2024 – March 2024",
    responsibilities: [
      "Designed and built a complete e-commerce platform with React, Node.js, Express, and MongoDB.",
      "Implemented features like product catalog, shopping cart, checkout process, and seller dashboard.",
      "Integrated PayPal payment gateway and ensured responsive UI across devices.",
    ],
  }
  , {
    review: "Digital Omega is a blockchain-backed crowdfunding platform I built to explore decentralized finance in real-world applications. It allows startups to list campaigns and investors to support them using cryptocurrency. The project features secure backend logic, dynamic startup profiles, an admin review system, and a clean UI for investor interaction. It deepened my understanding of  full-stack integration.",
    imgPath: "/images/exp2.png", // Optional: replace with a Digital Omega screenshot
    logoPath: "/images/logo2.png", // Optional: use a crypto or DeFi-related icon
    title: "Full Stack Developer – Digital Omega",
    date: "March 2024 – May 2024",
    responsibilities: [
      "Developed a decentralized crowdfunding platform using React, Node.js, and MongoDB.",
      "Built dynamic campaign pages for startups and integrated an admin dashboard for campaign approval.",
      "Implemented cryptocurrency support.",
    ],
  }
  ,
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];
const testimonials = [
  {
    name: "Freshiance Internship",
    mentions: "Web Development | 2024",
    review:
      "At Freshiance, I contributed to the full development cycle of their website. I collaborated with the team to ensure cross-browser compatibility, responsive layouts, and version control across deployments.",
    imgPath: "",
  },
  {
    name: "BuyKart Project",
    mentions: "E-Commerce | Full Stack",
    review:
      "BuyKart was my take on building a scalable online store from scratch. I integrated product management, a shopping cart, PayPal checkout, and built a seller dashboard using the MERN stack.",
    imgPath: "",
  },
  {
    name: "Digital Omega",
    mentions: "Blockchain | Web3",
    review:
      "Digital Omega allowed me to dive into blockchain development. I created a decentralized crowdfunding platform with crypto payments, startup listing flows, and an admin approval system.",
    imgPath: "",
  },
  {
    name: "Bookstore App",
    mentions: "CRUD Platform | MongoDB",
    review:
      "This full-stack app helped me sharpen my skills in CRUD logic, API routing, and clean UI implementation. It includes add, edit, update, and delete features for a full book inventory system.",
    imgPath: "",
  },
  {
    name: "Portfolio Site (3D)",
    mentions: "Three.js | React | GSAP",
    review:
      "This portfolio site showcases my skills with 3D graphics and motion design. It features scroll-triggered animations, responsive design, and a modular component architecture using React.",
    imgPath: "",
  },
  {
    name: "DevOps Practice",
    mentions: "Docker | Kubernetes | AWS",
    review:
      "Through hands-on practice, I’ve containerized full-stack apps with Docker, deployed on AWS, and orchestrated environments using Kubernetes. It strengthened my backend deployment workflow.",
    imgPath: "",
  },
];


const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};

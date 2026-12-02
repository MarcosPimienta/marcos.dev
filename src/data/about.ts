// About content: profile, skills, experience (most recent first), education.

export const profileText =
  "Florida-based 3D web engineer. I help brands and agencies let customers see and " +
  "build products in 3D, right in the browser, before they buy. I've built footwear 3D " +
  "pipeline tooling at Nike, WebGL and Cesium flight-mission simulation at Beastcode, and " +
  "the full e-commerce platform for my own specialty coffee brand. Before software I worked " +
  "in games and 3D animation, so I handle both the code and the 3D assets.";

// How many recent roles to show in full; older ones sit behind "Earlier roles".
export const RECENT_ROLES = 4;

export const education = {
  degree: "Media Arts & Animation BSc",
  school: "The Art Institute of Fort Lauderdale",
};

export const languagesAndTools = [
  "C/C++",
  "C#",
  "Python",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "HTML",
  "CSS",
  "Git",
  "Linux",
  ".NET",
  "Docker",
  "GCP",
  "Unity",
  "Unreal Engine",
  "Blender",
  "3D Studio Max",
  "Maya",
  "Adobe Creative Suite",
];

export const librariesAndFrameworks = [
  "Next.js",
  "Express.js",
  "Electron.js",
  "Flask",
  "React",
  "Vue",
  "Babylon.js",
  "Three.js",
  "Bootstrap",
  "PyQt",
  "PySide",
  "WebGL",
  "MySQL",
  "PostgreSQL",
];

export const coreCSConcepts = [
  "Algorithms & Data Structures",
  "System Design & Scalability",
  "RESTful APIs",
  "Database Design & Indexing",
  "Object-Oriented Design",
  "Functional Programming",
  "Memory Management",
  "Computer Graphics",
];

export interface ExperienceEntry {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    title: "Founder & Lead Engineer",
    company: "Café Amantti",
    location: "Remote",
    period: "January 2023 – Present",
    bullets: [
      "Founded a specialty coffee brand and designed and built from scratch the platform that runs it: the online store with a 3D product showcase, the customer portal and the back-office system for sales, inventory, purchasing and finance.",
      "Online store with subscriptions, online payments, order tracking and WhatsApp notifications.",
      "Accounting-software integration for government e-invoicing, plus credit notes, purchases, customer receipts and sales import.",
      "Lot-based inventory ledger (Kardex) that tracks coffee from parchment and green through hulling, roasting and packaging. A PostgreSQL trigger derives each product's stock from its inventory movements, which eliminated mismatches between the two.",
      "Finance modules: cash flow, P&L, receivables and payables, loans, fixed assets, and automated bank reconciliation from PDF, Excel and CSV statements.",
      "PDF quotes and commercial proposals, a client CRM with multi-site accounts, and tracking of espresso machines placed with corporate clients on loan.",
      "Bilingual site (Spanish/English), 94 versioned database migrations and 900+ automated tests.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Freelance",
    location: "Florida · Remote",
    period: "July 2023 – Present",
    bullets: [
      "Developed interactive dashboards and customer-facing interfaces for web platforms, leveraging React, TypeScript, and modern state management.",
      "Built and optimized 2D/3D data visualizations using Three.js, Babylon.js and WebGL, including rendering of meshes, and geospatial layers.",
      "Designed and consumed RESTful APIs to manage real-time data synchronization between front-end interfaces and back-end services.",
      "Explored AR/VR integrations for immersive web-based visualization projects, extending 3D content into interactive environments",
    ],
  },
  {
    title: "Software Engineer",
    company: "4Geeks Academy",
    location: "Miami, Florida",
    period: "February 2024 – August 2024",
    bullets: [
      "Led classroom sessions, ensuring timely completion of curricula and achievement of learning objectives.",
      "Enforced academic deadlines, enhancing student performance and adherence to schedules.",
      "Crafted and delivered detailed lesson plans, boosting comprehension and application of JavaScript, React, Python, Flask, Bootstrap.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Nike",
    location: "Beaverton, Oregon",
    period: "June 2022 – July 2023",
    bullets: [
      "Developed in-house Python plugins for Adobe Substance Painter, streamlining asset pipelines.",
      "Generated CAD and BOM document templates integrating materials, colors, and footwear parts, improving resource tracking.",
      "Developed UI widgets using Qt/PyQt, enhancing front-end interactions with integrated tooling.",
      "Engineered a custom rendering pipeline with Unity HDRP for footwear product visualization.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Beastcode",
    location: "Fort Walton Beach, Florida",
    period: "July 2021 – June 2022",
    bullets: [
      "Developed and maintained a full-stack web application for AIFRL, simulating flight missions in a microservice environment using C++ and WebGL.",
      "Utilized Vue.js for user interfaces and C# to bridge proprietary 3D graphics engine features with backend systems.",
      "Designed APIs to receive and process heterogeneous data including raw text, video, and audio (WebRTC).",
      "Engineered a real-time digital twin in Unity that monitors military assets by combining sensor data with CAD models.",
      "Built interactive 3D mapping with real-time overlays for mission planning, route visualization and operational areas using Cesium.js and Vue.js.",
    ],
  },
  {
    title: "Front-end Engineer",
    company: "Techstars",
    location: "Boulder, Colorado",
    period: "February 2021 – April 2021",
    bullets: [
      "Designed and implemented responsive, user-centric interfaces using HTML5, CSS3, and modern JavaScript (ES6+), ensuring cross-browser compatibility and accessibility.",
      "Engineered robust data integration between front-end apps and RESTful/GraphQL backends for real-time synchronization.",
      "Leveraged React.js and Vue.js to build interactive, maintainable web applications.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Tangible Design",
    location: "Medellin, Colombia",
    period: "September 2019 – November 2019",
    bullets: [
      "Programmed and enhanced features in existing AR/VR interior design apps, implementing interactive elements and refining user workflows for more intuitive spatial visualization.",
      "Collaborated with designers and 3D artists to integrate high-quality models and textures, optimizing performance for mobile and standalone VR platforms.",
      "Maintained AR/VR applications by upgrading frameworks/SDKs, resolving integration and compatibility issues, and preserving stable performance across target devices.",
      "Produced and organized clear technical documentation, including architecture overviews, integration guides, and update/onboarding procedures for developers and stakeholder.",
    ],
  },
  {
    title: "Project Manager & Blockchain Consultant",
    company: "Hexocoin",
    location: "Medellin, Colombia",
    period: "October 2017 – September 2019",
    bullets: [
      "Oversaw deployment, tuning, and maintenance of ASIC/GPU rigs, managing cooling, power, uptime, firmware updates, and physical/network security.",
      "Negotiated and managed power procurement and usage, implemented load balancing and efficiency improvements, and forecasted capacity to maximize hash rate per watt and ROI.",
      "Advised clients on blockchain architecture, protocol selection, smart contracts, tokenomics, and governance, conducting due diligence to align implementations with regulatory and business objectives.",
    ],
  },
  {
    title: "Game Developer & 3D/2D Animator",
    company: "Linea de Conexión",
    location: "Medellin, Colombia",
    period: "January 2016 – December 2017",
    bullets: [
      "Programmed and enhanced features in existing AR/VR interior design apps, implementing interactive elements and refining user workflows for more intuitive spatial visualization.",
      "Maintained AR/VR applications by upgrading frameworks/SDKs, resolving integration and compatibility issues, and preserving stable performance across target devices.",
      "Produced and organized clear technical documentation, including architecture overviews, integration guides, and update/onboarding procedures for developers and stakeholder.",
      "Developed 3D models, textures, animations, and visual effects for games and interactive media using Blender, 3D Studio Max, and Maya.",
      "Collaborated with designers and developers to integrate assets into Unity and Unreal Engine, optimizing performance and ensuring visual fidelity across platforms.",
      "Created 2D animations and motion graphics for promotional materials, UI elements, and in-game effects using Adobe After Effects and Photoshop.",
      "Participated in brainstorming sessions to conceptualize game mechanics, storylines, and user experiences, contributing to the overall creative direction of projects.",
    ],
  },
  {
    title: "Animation Instructor",
    company: "Academia Superior de Artes",
    location: "Medellin, Colombia",
    period: "July 2014 – June 2017",
    bullets: [
      "Developed and delivered curriculum for 2D/3D animation and digital media using Photoshop, Illustrator, Flash, After Effects, Premiere, and Maya, blending theory with hands-on projects.",
      "Mentored and evaluated student work, giving actionable feedback to improve technical execution, storytelling, and portfolio readiness.",
      "Maintained and configured lab environments and software installations to ensure reliable access to animation tools during instruction.",
      "Coordinated student showcases and cross-disciplinary projects to simulate real-world production workflows and support career preparation.",
    ],
  },
  {
    title: "3D Animator & Motion Designer",
    company: "Moviola",
    location: "Los Angeles, California",
    period: "September 2013 – April 2014",
    bullets: [
      "Created and refined 3D character models with accurate topology optimized for animation.",
      "Rigged characters and props in NewTek LightWave for realistic and responsive movement.",
      "Cleaned and polished motion capture data in Autodesk MotionBuilder to achieve fluid, lifelike animations.",
      "Developed cinematic scenes in Luxology Modo, optimizing lighting, materials, and camera work for final renders.",
      "Composited and edited animated sequences in Adobe After Effects and Premiere, ensuring seamless integration of 3D and live-action footage.",
    ],
  },
];

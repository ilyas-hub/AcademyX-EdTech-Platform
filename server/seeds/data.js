// ============================================================
// Realistic seed data for AcademyX EdTech Platform
// ============================================================

const categories = [
  {
    name: "Web Development",
    description:
      "Learn modern web development from frontend frameworks to backend architectures. Build production-ready applications with industry-standard tools and best practices.",
  },
  {
    name: "Mobile App Development",
    description:
      "Master cross-platform and native mobile development. Create performant, user-friendly mobile applications for iOS and Android platforms.",
  },
  {
    name: "Data Science & Analytics",
    description:
      "Transform raw data into actionable insights. Learn statistical analysis, data visualization, and analytical thinking to drive business decisions.",
  },
  {
    name: "Machine Learning & AI",
    description:
      "Dive into artificial intelligence and machine learning. Build intelligent systems, train models, and deploy AI-powered applications.",
  },
  {
    name: "Cloud Computing & DevOps",
    description:
      "Master cloud infrastructure, CI/CD pipelines, and containerization. Learn to deploy, scale, and manage applications on AWS, Azure, and GCP.",
  },
  {
    name: "Cybersecurity",
    description:
      "Protect systems, networks, and data from digital threats. Learn ethical hacking, penetration testing, and security best practices.",
  },
  {
    name: "UI/UX Design",
    description:
      "Design intuitive, accessible, and visually compelling digital products. Master user research, prototyping, and design systems.",
  },
  {
    name: "Blockchain & Web3",
    description:
      "Explore decentralized technologies, smart contracts, and cryptocurrency. Build the next generation of trustless applications.",
  },
]

// ---------- INSTRUCTORS ----------
const instructors = [
  {
    firstName: "Arjun",
    lastName: "Mehta",
    email: "arjun.mehta@academyx.com",
    gender: "Male",
    dateOfBirth: "1988-04-12",
    about:
      "Senior Software Engineer at Google with 10+ years of experience in full-stack web development. Previously led engineering teams at Flipkart and Razorpay. Passionate about teaching developers to write clean, scalable code.",
    contactNumber: 9876543210,
  },
  {
    firstName: "Priya",
    lastName: "Sharma",
    email: "priya.sharma@academyx.com",
    gender: "Female",
    dateOfBirth: "1990-09-25",
    about:
      "Data Scientist at Microsoft Research with a Ph.D. in Applied Mathematics from IIT Delhi. Published 15+ papers in top ML conferences. Specializes in making complex statistical concepts accessible to beginners.",
    contactNumber: 9876543211,
  },
  {
    firstName: "Vikram",
    lastName: "Patel",
    email: "vikram.patel@academyx.com",
    gender: "Male",
    dateOfBirth: "1985-01-18",
    about:
      "AWS Solutions Architect and DevOps consultant with 12 years in cloud infrastructure. Has helped 50+ startups migrate to the cloud. Former SRE at Amazon and Swiggy.",
    contactNumber: 9876543212,
  },
  {
    firstName: "Sneha",
    lastName: "Iyer",
    email: "sneha.iyer@academyx.com",
    gender: "Female",
    dateOfBirth: "1992-06-30",
    about:
      "Lead Mobile Developer at PhonePe with expertise in React Native and Flutter. Built apps with 10M+ downloads on the Play Store. Previously worked at CRED and Zomato.",
    contactNumber: 9876543213,
  },
  {
    firstName: "Rahul",
    lastName: "Deshmukh",
    email: "rahul.deshmukh@academyx.com",
    gender: "Male",
    dateOfBirth: "1987-11-05",
    about:
      "Cybersecurity Lead at Deloitte India and OSCP-certified ethical hacker. Has conducted 200+ penetration tests for Fortune 500 companies. Regular speaker at DEF CON and Nullcon.",
    contactNumber: 9876543214,
  },
  {
    firstName: "Ananya",
    lastName: "Krishnan",
    email: "ananya.krishnan@academyx.com",
    gender: "Female",
    dateOfBirth: "1993-03-22",
    about:
      "Principal UX Designer at Freshworks with a background in cognitive psychology. Led the redesign of products used by 60K+ businesses. Mentors aspiring designers through ADPList.",
    contactNumber: 9876543215,
  },
  {
    firstName: "Karthik",
    lastName: "Rajan",
    email: "karthik.rajan@academyx.com",
    gender: "Male",
    dateOfBirth: "1991-08-14",
    about:
      "Blockchain Developer and Solidity expert. Core contributor to two DeFi protocols with $50M+ TVL. Previously worked on smart contract auditing at Trail of Bits.",
    contactNumber: 9876543216,
  },
]

// ---------- STUDENTS ----------
const students = [
  {
    firstName: "Aditya",
    lastName: "Singh",
    email: "aditya.singh@gmail.com",
    gender: "Male",
    dateOfBirth: "1999-02-10",
    about: "Computer Science undergrad at BITS Pilani. Interested in backend development and distributed systems.",
    contactNumber: 9988776601,
  },
  {
    firstName: "Meera",
    lastName: "Nair",
    email: "meera.nair@gmail.com",
    gender: "Female",
    dateOfBirth: "2000-07-15",
    about: "Final year Information Technology student at VIT Vellore. Aspiring data scientist.",
    contactNumber: 9988776602,
  },
  {
    firstName: "Rohan",
    lastName: "Gupta",
    email: "rohan.gupta@outlook.com",
    gender: "Male",
    dateOfBirth: "1998-12-03",
    about: "Working as a junior developer at TCS. Looking to upskill in cloud computing and DevOps.",
    contactNumber: 9988776603,
  },
  {
    firstName: "Ishita",
    lastName: "Verma",
    email: "ishita.verma@gmail.com",
    gender: "Female",
    dateOfBirth: "2001-05-28",
    about: "Self-taught programmer transitioning from a marketing career. Passionate about frontend development.",
    contactNumber: 9988776604,
  },
  {
    firstName: "Nikhil",
    lastName: "Joshi",
    email: "nikhil.joshi@yahoo.com",
    gender: "Male",
    dateOfBirth: "1997-09-19",
    about: "Full-stack developer with 2 years of experience. Currently exploring machine learning on the side.",
    contactNumber: 9988776605,
  },
  {
    firstName: "Tanvi",
    lastName: "Kulkarni",
    email: "tanvi.kulkarni@gmail.com",
    gender: "Female",
    dateOfBirth: "2000-01-07",
    about: "B.Tech in Electronics at NIT Surathkal. Pivoting to software engineering and web development.",
    contactNumber: 9988776606,
  },
  {
    firstName: "Siddharth",
    lastName: "Malhotra",
    email: "sid.malhotra@gmail.com",
    gender: "Male",
    dateOfBirth: "1996-04-22",
    about: "Product manager at a fintech startup. Learning to code to better collaborate with engineering teams.",
    contactNumber: 9988776607,
  },
  {
    firstName: "Divya",
    lastName: "Reddy",
    email: "divya.reddy@outlook.com",
    gender: "Female",
    dateOfBirth: "1999-11-30",
    about: "MCA student at Osmania University. Focused on cybersecurity and network administration.",
    contactNumber: 9988776608,
  },
  {
    firstName: "Amit",
    lastName: "Choudhary",
    email: "amit.choudhary@gmail.com",
    gender: "Male",
    dateOfBirth: "1995-06-16",
    about: "Mechanical engineer transitioning to tech. Completed a few online courses, now building a project portfolio.",
    contactNumber: 9988776609,
  },
  {
    firstName: "Kavya",
    lastName: "Pillai",
    email: "kavya.pillai@gmail.com",
    gender: "Female",
    dateOfBirth: "2001-08-09",
    about: "Second-year CS student at IIIT Hyderabad. Interested in competitive programming and system design.",
    contactNumber: 9988776610,
  },
  {
    firstName: "Harsh",
    lastName: "Agarwal",
    email: "harsh.agarwal@gmail.com",
    gender: "Male",
    dateOfBirth: "1998-03-14",
    about: "Working at Infosys as a systems engineer. Preparing to transition into a product-based company as a frontend developer.",
    contactNumber: 9988776611,
  },
  {
    firstName: "Riya",
    lastName: "Banerjee",
    email: "riya.banerjee@outlook.com",
    gender: "Female",
    dateOfBirth: "2000-10-21",
    about: "Graphic designer exploring the UX/UI field. Love building beautiful, user-centric interfaces.",
    contactNumber: 9988776612,
  },
  {
    firstName: "Varun",
    lastName: "Kapoor",
    email: "varun.kapoor@gmail.com",
    gender: "Male",
    dateOfBirth: "1997-07-04",
    about: "Backend developer at Zoho. Interested in microservices architecture and database optimization.",
    contactNumber: 9988776613,
  },
  {
    firstName: "Nisha",
    lastName: "Tiwari",
    email: "nisha.tiwari@gmail.com",
    gender: "Female",
    dateOfBirth: "1999-12-25",
    about: "Freelance web developer. Taking courses to deepen my knowledge of React and Node.js ecosystem.",
    contactNumber: 9988776614,
  },
  {
    firstName: "Pranav",
    lastName: "Saxena",
    email: "pranav.saxena@yahoo.com",
    gender: "Male",
    dateOfBirth: "2002-01-31",
    about: "First-year CS student at DTU. Eager to learn programming beyond the college curriculum.",
    contactNumber: 9988776615,
  },
  {
    firstName: "Shruti",
    lastName: "Mishra",
    email: "shruti.mishra@gmail.com",
    gender: "Female",
    dateOfBirth: "1998-05-18",
    about: "QA engineer at Wipro transitioning to development. Currently learning JavaScript and React.",
    contactNumber: 9988776616,
  },
  {
    firstName: "Aryan",
    lastName: "Khanna",
    email: "aryan.khanna@gmail.com",
    gender: "Male",
    dateOfBirth: "2001-09-12",
    about: "B.Tech in IT at Manipal University. Working on personal projects to build an impressive portfolio.",
    contactNumber: 9988776617,
  },
  {
    firstName: "Pooja",
    lastName: "Srinivasan",
    email: "pooja.srinivasan@outlook.com",
    gender: "Female",
    dateOfBirth: "1996-02-28",
    about: "Data analyst at Accenture. Upskilling in Python and machine learning to move into a data science role.",
    contactNumber: 9988776618,
  },
]

// ---------- ADMIN ----------
const admins = [
  {
    firstName: "Rajesh",
    lastName: "Kumar",
    email: "admin@academyx.com",
    gender: "Male",
    dateOfBirth: "1985-06-15",
    about: "Platform administrator and co-founder of AcademyX.",
    contactNumber: 9000000001,
  },
  {
    firstName: "Neha",
    lastName: "Agrawal",
    email: "neha.admin@academyx.com",
    gender: "Female",
    dateOfBirth: "1990-11-20",
    about: "Content operations manager at AcademyX. Oversees course quality and category management.",
    contactNumber: 9000000002,
  },
]

// ---------- COURSES ----------
// Each course maps to an instructor index and a category name
const courses = [
  // --- Web Development (Arjun Mehta - index 0) ---
  {
    courseName: "The Complete React & Node.js Developer Bootcamp",
    courseDescription:
      "Master full-stack JavaScript development from scratch. Build real-world projects including an e-commerce platform, social media app, and REST APIs using React, Node.js, Express, and MongoDB.",
    whatYouWillLearn:
      "Build production-grade React applications with hooks, context, and Redux\nDesign and implement RESTful APIs with Node.js and Express\nWork with MongoDB and Mongoose for database operations\nDeploy full-stack applications to cloud platforms\nImplement authentication, authorization, and payment integration",
    price: 2499,
    tag: ["react", "nodejs", "javascript", "mern", "full-stack"],
    category: "Web Development",
    instructorIndex: 0,
    instructions: [
      "Basic understanding of HTML, CSS, and JavaScript",
      "A computer with internet access",
      "VS Code or any modern code editor",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    sections: [
      {
        sectionName: "Getting Started with React",
        subSections: [
          {
            title: "Course Overview and Development Environment Setup",
            timeDuration: "845",
            description:
              "Welcome to the course! In this lecture, we will set up our development environment including Node.js, VS Code, and essential extensions. We will also explore the course structure and learning path.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Understanding Components, JSX, and the Virtual DOM",
            timeDuration: "1230",
            description:
              "Learn the fundamental building blocks of React. We will explore how JSX works under the hood, why React uses a virtual DOM, and how to create your first functional components.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Props, State, and Component Lifecycle",
            timeDuration: "1560",
            description:
              "Deep dive into React's data flow model. Understand the difference between props and state, when to use each, and how React components mount, update, and unmount.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "React Hooks Deep Dive",
        subSections: [
          {
            title: "useState and useEffectManaging State and Side Effects",
            timeDuration: "1340",
            description:
              "Master the two most important React hooks. Build interactive components with useState and handle API calls, subscriptions, and DOM manipulation with useEffect.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "useContext, useReducer, and Custom Hooks",
            timeDuration: "1180",
            description:
              "Learn advanced hooks for complex state management. Build a custom theme system using useContext, implement a shopping cart with useReducer, and create reusable custom hooks.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Building RESTful APIs with Express",
        subSections: [
          {
            title: "Express Server Setup and Routing Architecture",
            timeDuration: "1420",
            description:
              "Set up a production-ready Express server with proper project structure, middleware configuration, error handling, and route organization using the MVC pattern.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "MongoDB Integration with Mongoose ODM",
            timeDuration: "1650",
            description:
              "Connect your Express API to MongoDB. Learn schema design, validation, population, indexing, and build a complete CRUD API for a blog application.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Authentication with JWT and bcrypt",
            timeDuration: "1890",
            description:
              "Implement a secure authentication system from scratch. Cover password hashing with bcrypt, JWT token generation, protected routes, role-based access control, and refresh tokens.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Capstone Project: E-commerce Platform",
        subSections: [
          {
            title: "Project Planning, Database Design, and API Architecture",
            timeDuration: "1120",
            description:
              "Plan the complete e-commerce application. Design the database schema, plan API endpoints, set up the project with proper folder structure, and configure environment variables.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Building the Storefront and Cart System",
            timeDuration: "2100",
            description:
              "Build the product listing page, search and filter functionality, product detail view, and a fully functional shopping cart with quantity management and price calculation.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Payment Integration and Deployment",
            timeDuration: "1780",
            description:
              "Integrate Razorpay for payment processing, implement order management, add email notifications, and deploy the full-stack application to AWS with CI/CD pipeline.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },
  {
    courseName: "Next.js 14Production-Grade Applications",
    courseDescription:
      "Learn Next.js from the ground up and build server-rendered, statically generated, and edge-optimized web applications. Covers App Router, Server Components, API routes, and deployment strategies.",
    whatYouWillLearn:
      "Understand Server Components vs Client Components\nBuild dynamic routes and nested layouts with App Router\nImplement ISR, SSG, and SSR rendering strategies\nOptimize performance with streaming and caching\nDeploy to Vercel with preview environments",
    price: 1999,
    tag: ["nextjs", "react", "ssr", "typescript", "full-stack"],
    category: "Web Development",
    instructorIndex: 0,
    instructions: [
      "Familiarity with React fundamentals",
      "Basic knowledge of JavaScript/TypeScript",
      "Node.js installed on your machine",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800",
    sections: [
      {
        sectionName: "Next.js Fundamentals",
        subSections: [
          {
            title: "App Router Architecture and File-Based Routing",
            timeDuration: "1100",
            description:
              "Understand the new App Router paradigm in Next.js 14. Learn file-based routing, route groups, parallel routes, and intercepting routes with practical examples.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Server Components and Data Fetching Patterns",
            timeDuration: "1450",
            description:
              "Master React Server Components in Next.js. Learn when to use server vs client components, how data fetching works at the component level, and patterns for hybrid rendering.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Advanced Patterns and Deployment",
        subSections: [
          {
            title: "Middleware, Authentication, and Edge Runtime",
            timeDuration: "1320",
            description:
              "Implement middleware for auth guards, geolocation-based routing, and A/B testing. Deploy to the edge for sub-50ms response times globally.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Performance Optimization and Production Deployment",
            timeDuration: "1680",
            description:
              "Optimize your Next.js app with image optimization, font loading, bundle analysis, and caching strategies. Deploy to Vercel with preview environments and analytics.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- Mobile Development (Sneha Iyer - index 3) ---
  {
    courseName: "React NativeBuild Cross-Platform Mobile Apps",
    courseDescription:
      "Build native mobile applications for iOS and Android from a single codebase. Learn React Native with Expo, navigation, state management, device APIs, and publishing to app stores.",
    whatYouWillLearn:
      "Build cross-platform apps with React Native and Expo\nImplement smooth navigation with React Navigation\nAccess device features like camera, location, and notifications\nManage app state with Redux Toolkit and AsyncStorage\nPublish apps to Google Play Store and Apple App Store",
    price: 2299,
    tag: ["react-native", "mobile", "expo", "ios", "android"],
    category: "Mobile App Development",
    instructorIndex: 3,
    instructions: [
      "JavaScript and React fundamentals",
      "A physical mobile device for testing",
      "Mac required for iOS development (optional)",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
    sections: [
      {
        sectionName: "React Native Core Concepts",
        subSections: [
          {
            title: "Expo Setup and Core Components",
            timeDuration: "980",
            description:
              "Set up your React Native development environment with Expo. Learn core components like View, Text, ScrollView, FlatList, and understand how React Native bridges to native code.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Styling, Flexbox, and Responsive Layouts",
            timeDuration: "1150",
            description:
              "Master styling in React Native using StyleSheet API, Flexbox for layouts, platform-specific styling, and responsive design patterns for different screen sizes.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "NavigationStack, Tab, and Drawer Patterns",
            timeDuration: "1380",
            description:
              "Implement all major navigation patterns using React Navigation. Build stack navigators, bottom tabs, drawer menus, and deep linking for a complete app navigation experience.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Device APIs and Native Features",
        subSections: [
          {
            title: "Camera, Image Picker, and Media Handling",
            timeDuration: "1240",
            description:
              "Access the device camera and gallery. Build a photo-sharing feature with image cropping, compression, and upload to cloud storage using Cloudinary.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Push Notifications and Background Tasks",
            timeDuration: "1560",
            description:
              "Implement push notifications with Expo Notifications and Firebase Cloud Messaging. Handle notification permissions, scheduling, and background task processing.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "App Store Deployment",
        subSections: [
          {
            title: "Building, Signing, and Publishing Your App",
            timeDuration: "1820",
            description:
              "Prepare your app for production. Configure app icons, splash screens, create builds with EAS Build, and walk through the submission process for both Google Play and App Store.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- Data Science (Priya Sharma - index 1) ---
  {
    courseName: "Python for Data Science and Business Analytics",
    courseDescription:
      "Learn Python programming and data analysis from scratch. Master NumPy, Pandas, Matplotlib, and Seaborn to analyze real-world datasets, build dashboards, and present data-driven insights.",
    whatYouWillLearn:
      "Write Python programs for data manipulation and analysis\nUse Pandas for data cleaning, transformation, and aggregation\nCreate publication-quality visualizations with Matplotlib and Seaborn\nPerform exploratory data analysis on real-world datasets\nBuild interactive dashboards with Plotly and Streamlit",
    price: 1799,
    tag: ["python", "data-science", "pandas", "analytics", "visualization"],
    category: "Data Science & Analytics",
    instructorIndex: 1,
    instructions: [
      "No prior programming experience required",
      "Basic understanding of mathematics and statistics is helpful",
      "Anaconda or Python 3.10+ installed",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    sections: [
      {
        sectionName: "Python Programming Foundations",
        subSections: [
          {
            title: "Variables, Data Types, and Control Flow",
            timeDuration: "1050",
            description:
              "Start your Python journey with variables, strings, numbers, lists, dictionaries, loops, and conditional statements. Practice with hands-on coding exercises after each concept.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Functions, Modules, and File Handling",
            timeDuration: "1280",
            description:
              "Learn to write reusable functions, import modules, read/write CSV and JSON files, and handle exceptions. Build a data processing script as a mini project.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Data Analysis with Pandas",
        subSections: [
          {
            title: "DataFrames, Indexing, and Data Cleaning",
            timeDuration: "1480",
            description:
              "Master Pandas DataFrames for real-world data analysis. Learn indexing, slicing, handling missing values, removing duplicates, and type conversions on a messy retail dataset.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "GroupBy, Merge, Pivot Tables, and Time Series",
            timeDuration: "1620",
            description:
              "Advanced Pandas operations including groupby aggregations, multi-table merges, pivot tables, and time series analysis. Analyze an e-commerce sales dataset end to end.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Data Visualization",
        subSections: [
          {
            title: "Matplotlib and Seaborn for Statistical Visualization",
            timeDuration: "1340",
            description:
              "Create bar charts, histograms, scatter plots, heatmaps, and box plots. Learn to customize themes, annotations, and multi-plot layouts for professional presentations.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Interactive Dashboards with Plotly and Streamlit",
            timeDuration: "1560",
            description:
              "Build interactive, web-based data dashboards. Create drill-down charts with Plotly and deploy a live dashboard using Streamlit with filters and real-time data updates.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },
  {
    courseName: "SQL MasteryFrom Queries to Database Design",
    courseDescription:
      "Become proficient in SQL from basic SELECT queries to complex joins, subqueries, window functions, and database design. Practice on PostgreSQL with real datasets from Kaggle.",
    whatYouWillLearn:
      "Write complex SQL queries with joins, subqueries, and CTEs\nUse window functions for advanced analytics\nDesign normalized database schemas\nOptimize query performance with indexing and EXPLAIN plans\nBuild data pipelines with stored procedures and triggers",
    price: 1299,
    tag: ["sql", "database", "postgresql", "analytics", "data-engineering"],
    category: "Data Science & Analytics",
    instructorIndex: 1,
    instructions: [
      "No programming experience needed",
      "PostgreSQL installed (free) or use an online SQL playground",
      "Interest in working with data",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800",
    sections: [
      {
        sectionName: "SQL Fundamentals",
        subSections: [
          {
            title: "SELECT, WHERE, ORDER BY, and Aggregate Functions",
            timeDuration: "1100",
            description:
              "Learn the core SQL commands. Query data from tables, filter rows with WHERE, sort results, and calculate summaries with COUNT, SUM, AVG, MIN, and MAX.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "JOINs, Subqueries, and Set Operations",
            timeDuration: "1450",
            description:
              "Combine data from multiple tables using INNER, LEFT, RIGHT, and FULL JOINs. Write subqueries, use EXISTS and IN operators, and understand UNION and INTERSECT.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Advanced SQL and Performance",
        subSections: [
          {
            title: "Window Functions and Common Table Expressions",
            timeDuration: "1380",
            description:
              "Master ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, and running totals with window functions. Use CTEs and recursive CTEs for hierarchical data queries.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Indexing, Query Plans, and Performance Tuning",
            timeDuration: "1200",
            description:
              "Understand how databases execute queries. Learn to read EXPLAIN output, create effective indexes, avoid common performance pitfalls, and optimize slow queries.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- Machine Learning (Priya Sharma - index 1) ---
  {
    courseName: "Machine Learning with PythonZero to Deployment",
    courseDescription:
      "A comprehensive machine learning course that takes you from understanding algorithms to deploying models in production. Covers supervised learning, unsupervised learning, deep learning, and MLOps.",
    whatYouWillLearn:
      "Understand the math behind regression, classification, and clustering\nBuild and evaluate ML models with scikit-learn\nTrain neural networks using TensorFlow and Keras\nHandle real-world data challenges: imbalanced data, feature engineering, missing values\nDeploy ML models as REST APIs with FastAPI and Docker",
    price: 2999,
    tag: ["machine-learning", "python", "tensorflow", "deep-learning", "mlops"],
    category: "Machine Learning & AI",
    instructorIndex: 1,
    instructions: [
      "Python programming basics",
      "High school level math (algebra and basic statistics)",
      "A machine with at least 8GB RAM (GPU optional)",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800",
    sections: [
      {
        sectionName: "Supervised Learning",
        subSections: [
          {
            title: "Linear Regression and Gradient Descent from Scratch",
            timeDuration: "1620",
            description:
              "Build linear regression from scratch using NumPy. Understand cost functions, gradient descent optimization, and how scikit-learn implements it. Apply it to predict house prices.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Classification: Logistic Regression, Decision Trees, and Random Forests",
            timeDuration: "1890",
            description:
              "Learn classification algorithms and when to use each. Build a credit risk prediction model, evaluate with confusion matrices, ROC curves, and handle class imbalance.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Model Evaluation, Cross-Validation, and Hyperparameter Tuning",
            timeDuration: "1340",
            description:
              "Master model selection with k-fold cross-validation, Grid Search, and Random Search. Understand bias-variance tradeoff and prevent overfitting in production models.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Deep Learning with TensorFlow",
        subSections: [
          {
            title: "Neural Networks: Theory and Implementation",
            timeDuration: "1780",
            description:
              "Understand neurons, activation functions, backpropagation, and loss functions. Build a neural network from scratch, then replicate it with TensorFlow/Keras.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "CNNs for Image Classification and Transfer Learning",
            timeDuration: "2010",
            description:
              "Build convolutional neural networks for image recognition. Apply transfer learning with pre-trained models like ResNet and MobileNet to classify medical images with 95%+ accuracy.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "MLOps and Deployment",
        subSections: [
          {
            title: "Deploying ML Models with FastAPI and Docker",
            timeDuration: "1540",
            description:
              "Package your trained model as a REST API using FastAPI. Containerize with Docker, set up model versioning, monitoring, and deploy to AWS/GCP for production use.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- Cloud & DevOps (Vikram Patel - index 2) ---
  {
    courseName: "AWS Certified Solutions ArchitectComplete Guide",
    courseDescription:
      "Prepare for the AWS Solutions Architect Associate exam while building real infrastructure. Covers EC2, S3, VPC, RDS, Lambda, CloudFormation, and architectural best practices.",
    whatYouWillLearn:
      "Design highly available, fault-tolerant architectures on AWS\nConfigure VPCs, subnets, security groups, and NACLs\nBuild serverless applications with Lambda, API Gateway, and DynamoDB\nAutomate infrastructure with CloudFormation and Terraform\nPass the AWS Solutions Architect Associate certification exam",
    price: 2799,
    tag: ["aws", "cloud", "devops", "certification", "infrastructure"],
    category: "Cloud Computing & DevOps",
    instructorIndex: 2,
    instructions: [
      "An AWS Free Tier account",
      "Basic Linux command line knowledge",
      "Understanding of networking concepts (IP, DNS, HTTP)",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
    sections: [
      {
        sectionName: "AWS Core Services",
        subSections: [
          {
            title: "EC2, AMIs, and Auto Scaling Groups",
            timeDuration: "1520",
            description:
              "Launch and configure EC2 instances, create custom AMIs, set up launch templates, and configure Auto Scaling to handle variable traffic loads automatically.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "S3, CloudFront, and Storage Strategies",
            timeDuration: "1340",
            description:
              "Master S3 bucket policies, versioning, lifecycle rules, and cross-region replication. Set up CloudFront CDN for global content delivery with edge caching.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "VPC Design: Subnets, NAT, and Security Groups",
            timeDuration: "1680",
            description:
              "Design a production VPC with public and private subnets, NAT gateways, security groups, and NACLs. Implement VPC peering and transit gateway for multi-account setups.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Serverless and Infrastructure as Code",
        subSections: [
          {
            title: "Lambda, API Gateway, and DynamoDB",
            timeDuration: "1450",
            description:
              "Build a complete serverless API. Create Lambda functions, configure API Gateway endpoints, and use DynamoDB for NoSQL storage with global secondary indexes.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "CloudFormation and Terraform for IaC",
            timeDuration: "1890",
            description:
              "Automate your entire AWS infrastructure. Write CloudFormation templates and Terraform configurations to provision, update, and tear down environments reproducibly.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },
  {
    courseName: "Docker & KubernetesContainer Orchestration Mastery",
    courseDescription:
      "Learn containerization with Docker and orchestration with Kubernetes. Build, ship, and run applications anywhere. Covers Docker Compose, Helm charts, monitoring, and production deployment.",
    whatYouWillLearn:
      "Containerize any application with Docker and multi-stage builds\nOrchestrate containers with Kubernetes deployments, services, and ingress\nManage configurations with ConfigMaps, Secrets, and Helm charts\nSet up monitoring with Prometheus and Grafana\nDeploy to EKS, GKE, or self-managed Kubernetes clusters",
    price: 2199,
    tag: ["docker", "kubernetes", "devops", "containers", "microservices"],
    category: "Cloud Computing & DevOps",
    instructorIndex: 2,
    instructions: [
      "Basic Linux terminal skills",
      "Docker Desktop installed",
      "Understanding of web application architecture",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800",
    sections: [
      {
        sectionName: "Docker Fundamentals",
        subSections: [
          {
            title: "Images, Containers, and Dockerfiles",
            timeDuration: "1180",
            description:
              "Understand container fundamentals. Build images with Dockerfiles, manage containers, use volumes for persistence, and optimize image sizes with multi-stage builds.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Docker Compose and Multi-Container Applications",
            timeDuration: "1350",
            description:
              "Define and run multi-container applications with Docker Compose. Set up a full development environment with app server, database, Redis cache, and Nginx reverse proxy.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Kubernetes in Production",
        subSections: [
          {
            title: "Pods, Deployments, Services, and Ingress",
            timeDuration: "1720",
            description:
              "Master Kubernetes core objects. Deploy applications with rolling updates, expose them with services and ingress controllers, and manage replicas for high availability.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Helm Charts, Monitoring, and Production Best Practices",
            timeDuration: "1540",
            description:
              "Package applications with Helm charts, set up Prometheus and Grafana for monitoring, configure resource limits, and implement production security best practices.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- Cybersecurity (Rahul Deshmukh - index 4) ---
  {
    courseName: "Ethical Hacking and Penetration Testing",
    courseDescription:
      "Learn offensive security from a certified ethical hacker. Master reconnaissance, vulnerability scanning, exploitation, and post-exploitation techniques using industry-standard tools.",
    whatYouWillLearn:
      "Perform network scanning and enumeration with Nmap and Wireshark\nExploit vulnerabilities in web applications (OWASP Top 10)\nConduct password attacks and privilege escalation\nWrite professional penetration testing reports\nPrepare for CEH and OSCP certifications",
    price: 3499,
    tag: [
      "cybersecurity",
      "ethical-hacking",
      "penetration-testing",
      "security",
      "networking",
    ],
    category: "Cybersecurity",
    instructorIndex: 4,
    instructions: [
      "Basic networking knowledge (TCP/IP, DNS)",
      "A computer that can run VirtualBox or VMware",
      "Kali Linux ISO downloaded (free)",
      "This course is for authorized security testing only",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
    sections: [
      {
        sectionName: "Reconnaissance and Scanning",
        subSections: [
          {
            title: "Passive and Active Information Gathering",
            timeDuration: "1290",
            description:
              "Learn OSINT techniques to gather information about targets without direct interaction. Then move to active scanning with Nmap, discovering open ports, services, and OS fingerprints.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Vulnerability Scanning with Nessus and OpenVAS",
            timeDuration: "1150",
            description:
              "Set up and run automated vulnerability scanners. Interpret scan results, prioritize findings by CVSS score, and understand false positives vs true vulnerabilities.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Web Application Security",
        subSections: [
          {
            title: "SQL Injection, XSS, and CSRFAttack and Defense",
            timeDuration: "1880",
            description:
              "Understand and exploit the most critical web vulnerabilities. Practice on DVWA and Juice Shop, then learn how to remediate each vulnerability in production code.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Authentication Bypass and Session Hijacking",
            timeDuration: "1420",
            description:
              "Exploit broken authentication mechanisms, insecure session management, and JWT vulnerabilities. Learn secure authentication implementation patterns.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Post-Exploitation and Reporting",
        subSections: [
          {
            title: "Privilege Escalation and Lateral Movement",
            timeDuration: "1560",
            description:
              "Escalate privileges on Linux and Windows systems. Move laterally through a network, maintain access, and understand how to detect these techniques as a defender.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Writing Professional Pentest Reports",
            timeDuration: "920",
            description:
              "Document findings professionally. Structure a penetration testing report with executive summary, technical details, risk ratings, and remediation recommendations.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- UI/UX Design (Ananya Krishnan - index 5) ---
  {
    courseName: "UI/UX DesignFrom Research to High-Fidelity Prototypes",
    courseDescription:
      "Learn the complete UX design process. From user research and information architecture to wireframing, visual design, and interactive prototyping in Figma. Build a portfolio-ready case study.",
    whatYouWillLearn:
      "Conduct user interviews, surveys, and usability testing\nCreate user personas, journey maps, and information architecture\nDesign wireframes and high-fidelity mockups in Figma\nBuild interactive prototypes with animations and transitions\nPresent design decisions backed by research and data",
    price: 1899,
    tag: ["ui-ux", "figma", "design", "user-research", "prototyping"],
    category: "UI/UX Design",
    instructorIndex: 5,
    instructions: [
      "No design experience needed",
      "Figma account (free)",
      "Interest in understanding how people use products",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800",
    sections: [
      {
        sectionName: "UX Research and Strategy",
        subSections: [
          {
            title: "User Research Methods: Interviews, Surveys, and Observation",
            timeDuration: "1240",
            description:
              "Learn qualitative and quantitative research methods. Plan and conduct user interviews, design surveys, synthesize findings into actionable insights with affinity diagrams.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Personas, Journey Maps, and Information Architecture",
            timeDuration: "1380",
            description:
              "Transform research data into design artifacts. Create realistic user personas, map user journeys to find pain points, and define information architecture with card sorting.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Visual Design in Figma",
        subSections: [
          {
            title: "Figma Essentials: Components, Auto Layout, and Design Systems",
            timeDuration: "1520",
            description:
              "Master Figma for professional UI design. Build reusable components with variants, use auto layout for responsive designs, and create a scalable design system.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Typography, Color Theory, and Visual Hierarchy",
            timeDuration: "1160",
            description:
              "Apply visual design principles to create beautiful, accessible interfaces. Choose type scales, build color palettes with contrast ratios, and establish clear visual hierarchy.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Interactive Prototyping and Usability Testing",
            timeDuration: "1340",
            description:
              "Create interactive prototypes with smart animations and micro-interactions. Conduct moderated usability tests, analyze results, and iterate on designs based on user feedback.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },
  {
    courseName: "Design SystemsBuilding Scalable Component Libraries",
    courseDescription:
      "Learn to create, document, and maintain design systems that bridge the gap between design and development. Build a production-grade component library in Figma with handoff documentation.",
    whatYouWillLearn:
      "Audit existing interfaces and define design tokens\nBuild atomic design components with Figma variants and properties\nCreate comprehensive documentation and usage guidelines\nEstablish contribution workflows and governance models\nBridge design-development handoff with Storybook integration",
    price: 1499,
    tag: ["design-systems", "figma", "component-library", "atomic-design"],
    category: "UI/UX Design",
    instructorIndex: 5,
    instructions: [
      "Intermediate Figma skills",
      "Understanding of basic HTML/CSS",
      "Experience working on a product team is helpful",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
    sections: [
      {
        sectionName: "Design System Foundations",
        subSections: [
          {
            title: "Design Tokens: Colors, Typography, Spacing, and Elevation",
            timeDuration: "1180",
            description:
              "Define the atomic building blocks of your design system. Create a token architecture for colors, typography scales, spacing units, and elevation shadows that map to CSS variables.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Atomic Design: Atoms, Molecules, Organisms, and Templates",
            timeDuration: "1420",
            description:
              "Apply Brad Frost's atomic design methodology. Build components from primitive atoms to complex organisms, ensuring consistency and reusability across the entire product.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Documentation and Governance",
        subSections: [
          {
            title: "Component Documentation and Usage Guidelines",
            timeDuration: "1050",
            description:
              "Write clear, developer-friendly documentation for each component. Define do's and don'ts, accessibility requirements, and edge case behavior with annotated examples.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- Blockchain (Karthik Rajan - index 6) ---
  {
    courseName: "Solidity & Smart Contract Development",
    courseDescription:
      "Learn blockchain development with Ethereum. Write, test, and deploy smart contracts using Solidity, Hardhat, and ethers.js. Build a DeFi protocol and an NFT marketplace from scratch.",
    whatYouWillLearn:
      "Write secure smart contracts in Solidity\nTest and deploy contracts with Hardhat and ethers.js\nBuild frontend dApps with React and Web3 integration\nUnderstand DeFi primitives: AMMs, lending, staking\nAudit smart contracts for common vulnerabilities",
    price: 2699,
    tag: ["blockchain", "solidity", "ethereum", "web3", "defi", "nft"],
    category: "Blockchain & Web3",
    instructorIndex: 6,
    instructions: [
      "JavaScript programming proficiency",
      "Basic understanding of blockchain concepts",
      "MetaMask wallet installed in your browser",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800",
    sections: [
      {
        sectionName: "Solidity Fundamentals",
        subSections: [
          {
            title: "Blockchain Basics and Ethereum Architecture",
            timeDuration: "1080",
            description:
              "Understand how blockchains work at a technical level. Learn about consensus mechanisms, the EVM, gas, transactions, and how smart contracts are executed on Ethereum.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Solidity Syntax: Variables, Functions, and Modifiers",
            timeDuration: "1350",
            description:
              "Write your first smart contracts. Learn Solidity's type system, storage vs memory, function visibility, modifiers, events, and error handling with require and revert.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Inheritance, Interfaces, and Design Patterns",
            timeDuration: "1520",
            description:
              "Master advanced Solidity patterns. Implement contract inheritance, use interfaces for composability, and apply design patterns like Ownable, Pausable, and Proxy.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "DeFi and NFT Projects",
        subSections: [
          {
            title: "Building an ERC-20 Token and Staking Contract",
            timeDuration: "1680",
            description:
              "Create a custom ERC-20 token with minting and burning. Build a staking contract where users can lock tokens and earn yield. Test everything with Hardhat.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "NFT Marketplace: Minting, Listing, and Trading",
            timeDuration: "2200",
            description:
              "Build a complete NFT marketplace. Implement ERC-721 minting, IPFS metadata storage, marketplace listing with auctions, and a React frontend for browsing and purchasing NFTs.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Security and Auditing",
        subSections: [
          {
            title: "Smart Contract Vulnerabilities and Audit Techniques",
            timeDuration: "1440",
            description:
              "Learn to identify and prevent reentrancy, integer overflow, front-running, and access control vulnerabilities. Walk through real audit reports and use tools like Slither and Mythril.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- More Web Dev (Arjun Mehta - index 0) ---
  {
    courseName: "Advanced TypeScript and System Design Patterns",
    courseDescription:
      "Go beyond the basics of TypeScript. Learn advanced type system features, design patterns, and architectural strategies used in large-scale production applications.",
    whatYouWillLearn:
      "Master generics, conditional types, mapped types, and template literals\nApply SOLID principles and GoF design patterns in TypeScript\nArchitect large codebases with clean architecture and DDD\nBuild type-safe APIs with tRPC and Zod validation\nWrite comprehensive tests with Vitest and type-level testing",
    price: 1799,
    tag: ["typescript", "design-patterns", "architecture", "system-design"],
    category: "Web Development",
    instructorIndex: 0,
    instructions: [
      "Solid JavaScript fundamentals",
      "Basic TypeScript experience",
      "Familiarity with Node.js or React projects",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800",
    sections: [
      {
        sectionName: "Advanced TypeScript Type System",
        subSections: [
          {
            title: "Generics, Constraints, and Conditional Types",
            timeDuration: "1480",
            description:
              "Deep dive into TypeScript's type system. Build generic utility types, use conditional types for type-level logic, and understand distributive conditional types.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Mapped Types, Template Literals, and Type Guards",
            timeDuration: "1320",
            description:
              "Create sophisticated type transformations with mapped types and template literal types. Build exhaustive type guards and discriminated unions for safe runtime checks.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "Design Patterns in TypeScript",
        subSections: [
          {
            title: "Creational and Structural Patterns",
            timeDuration: "1560",
            description:
              "Implement Factory, Builder, Singleton, Adapter, and Decorator patterns in TypeScript. Understand when each pattern is appropriate and when simpler solutions suffice.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Behavioral Patterns and Clean Architecture",
            timeDuration: "1740",
            description:
              "Apply Observer, Strategy, Command, and Mediator patterns. Structure a full-stack application using clean architecture with dependency inversion and hexagonal ports and adapters.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },

  // --- Mobile Dev (Sneha Iyer - index 3) ---
  {
    courseName: "Flutter & DartBeautiful Native Apps",
    courseDescription:
      "Build stunning, natively compiled applications for mobile, web, and desktop from a single Dart codebase. Master Flutter widgets, state management with Riverpod, and Firebase backend integration.",
    whatYouWillLearn:
      "Learn Dart programming language from scratch\nBuild beautiful UIs with Flutter's widget system\nManage state with Riverpod and Bloc patterns\nIntegrate Firebase for auth, Firestore, and cloud functions\nPublish production apps with CI/CD using Codemagic",
    price: 2099,
    tag: ["flutter", "dart", "mobile", "cross-platform", "firebase"],
    category: "Mobile App Development",
    instructorIndex: 3,
    instructions: [
      "No prior mobile development experience required",
      "Basic programming knowledge in any language",
      "Flutter SDK and Android Studio installed",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800",
    sections: [
      {
        sectionName: "Dart Language and Flutter Basics",
        subSections: [
          {
            title: "Dart Language Fundamentals",
            timeDuration: "1150",
            description:
              "Learn Dart from scratch: variables, functions, classes, null safety, async/await, streams, and collections. Build small programs to solidify each concept.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Flutter Widget Tree, Material Design, and Layouts",
            timeDuration: "1380",
            description:
              "Understand Flutter's widget composition model. Build responsive layouts with Row, Column, Stack, ListView, and GridView. Apply Material Design 3 theming.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
      {
        sectionName: "State Management and Firebase",
        subSections: [
          {
            title: "State Management with Riverpod",
            timeDuration: "1540",
            description:
              "Master Riverpod for scalable state management. Learn providers, state notifiers, async providers, and dependency injection. Refactor a todo app from setState to Riverpod.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
          {
            title: "Firebase Auth, Firestore, and Cloud Functions",
            timeDuration: "1720",
            description:
              "Integrate Firebase into your Flutter app. Implement email/Google authentication, real-time data sync with Firestore, and server-side logic with cloud functions.",
            videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
          },
        ],
      },
    ],
  },
]

// ---------- REVIEWS ----------
// Reviews are assigned to courses by index, with realistic content
const reviewTemplates = [
  {
    rating: 5,
    review:
      "Absolutely worth every rupee. The instructor explains complex concepts in such a clear and structured way. I've taken several online courses before, but this one stands out because of the hands-on projects and real-world examples. My confidence as a developer has grown significantly.",
  },
  {
    rating: 5,
    review:
      "This course transformed my career. I went from knowing the basics to landing a job at a product company within 3 months of completing it. The project-based approach and the instructor's industry experience made all the difference.",
  },
  {
    rating: 4,
    review:
      "Very well-structured course with excellent content. The only reason I'm not giving 5 stars is that a few sections could use more advanced examples. But overall, this is one of the best courses on this topic I've found online.",
  },
  {
    rating: 5,
    review:
      "The depth of this course is incredible. I was skeptical at first because of the price, but the quality of the lectures and the responsiveness of the instructor made it worth every penny. Highly recommend to anyone serious about learning.",
  },
  {
    rating: 4,
    review:
      "Great course overall. The instructor clearly has deep expertise and communicates effectively. I especially liked the capstone projectit gave me something concrete for my portfolio. Would love to see more bonus content added in future updates.",
  },
  {
    rating: 3,
    review:
      "Good content but pacing was a bit fast in the advanced sections. I had to re-watch several lectures to fully grasp the concepts. That said, the fundamentals section is very solid and well-explained for beginners.",
  },
  {
    rating: 5,
    review:
      "One of the most comprehensive courses I've ever taken. Every lecture feels intentionalno filler content. The instructor's real-world anecdotes from working at top companies make the material relatable and memorable.",
  },
  {
    rating: 4,
    review:
      "Really enjoyed this course. The balance between theory and practice is spot on. I built three projects during the course and each one taught me something new. The instructor responds to questions within a day, which is rare.",
  },
  {
    rating: 5,
    review:
      "If you're self-taught like me, this course fills in all the gaps that tutorials and documentation leave behind. I finally understand not just the 'how' but the 'why' behind things. Already enrolled in another course by the same instructor.",
  },
  {
    rating: 4,
    review:
      "Solid course with practical, industry-relevant content. I work as a junior developer and this course taught me patterns and practices that my senior colleagues use daily. It's already helped me write better code at work.",
  },
  {
    rating: 5,
    review:
      "Best investment I've made in my education. The instructor doesn't just teach the technologythey teach you how to think like a professional developer. The architecture discussions and code review sessions were my favorite parts.",
  },
  {
    rating: 3,
    review:
      "Content quality is high but I wish there were more exercises between lectures. I learn best by doing, and a few sections felt more lecture-heavy. Still, the projects at the end of each module are excellent.",
  },
  {
    rating: 5,
    review:
      "Coming from a non-CS background, I was worried this would be too advanced. But the instructor builds concepts gradually and every lecture builds on the previous one. I felt supported throughout the entire journey.",
  },
  {
    rating: 4,
    review:
      "Very thorough course. The instructor clearly spent a lot of time preparing the curriculum. The real-world project walkthroughs are invaluableit's like pair programming with a senior developer. Recommended.",
  },
]

module.exports = {
  categories,
  instructors,
  students,
  admins,
  courses,
  reviewTemplates,
}

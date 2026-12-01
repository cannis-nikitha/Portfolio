// ============================================================
// Portfolio Data – Cannis Nikitha KP
// ============================================================

export const personal = {
  name: "Cannis Nikitha KP",
  nickname: "Cannis",
  initials: "CN",
  title: "Integrated M.Sc. Software Systems Student",
  tagline: "Building Full-Stack Apps, Explainable AI, Java Fintech & Big Data Systems",
  email: "24pw10@psgtech.ac.in",
  phone: "+91 72002 36267",
  location: "Coimbatore, Tamil Nadu, India",
  github: "https://github.com/cannis-nikitha",
  githubUsername: "cannis-nikitha",
  linkedin: "https://www.linkedin.com/in/cannis-nikitha",
  resumePdf: "/resume.pdf",
  avatar: "/avatar.png",
  status: "Open to Opportunities",
  openToWork: true,
};

export const about = {
  summary: `I'm Cannis Nikitha KP, currently pursuing the 3rd year of the 5-year Integrated M.Sc. Software Systems at the Department of Applied Mathematics and Computational Sciences, PSG College of Technology, Coimbatore. I build full-stack web applications with React and Node.js, Explainable AI medical imaging platforms with PyTorch, privacy-focused Java fintech systems with Spring Boot and PostgreSQL, distributed Big Data analytics pipelines with Apache Spark and Kafka, and low-level Linux systems tools in C. Beyond software, I compete as a Tamil Nadu State-Level and Zonal Champion High Jump athlete.`,
  focus: [
    "Full-Stack Web Development",
    "Explainable AI & Computer Vision",
    "Java & Enterprise Backend Systems",
    "Big Data & Stream Processing",
    "Linux Systems & POSIX Programming",
    "Database Design & Engineering",
  ],
};

export const education = [
  {
    id: "msc",
    degree: "M.Sc. Software Systems (5-Year Integrated)",
    institution: "PSG College of Technology, Coimbatore",
    location: "Coimbatore, Tamil Nadu",
    period: "2024 – 2029 (3rd Year)",
    gpa: "CGPA: 6.52",
    icon: "🎓",
  },
  {
    id: "hsc",
    degree: "XII (Higher Secondary, State Board)",
    institution: "St. Joseph's Matric. Hr. Sec. School, Coimbatore",
    location: "Coimbatore, Tamil Nadu",
    period: "2024",
    gpa: "86.5%",
    icon: "📚",
  },
  {
    id: "sslc",
    degree: "X (SSLC, State Board)",
    institution: "St. Joseph's Matric. Hr. Sec. School, Coimbatore",
    location: "Coimbatore, Tamil Nadu",
    period: "2022",
    gpa: "84%",
    icon: "🏫",
  },
];

export const skillCategories = [
  {
    id: "languages",
    label: "Programming Languages",
    icon: "💻",
    color: "cyan",
    skills: ["Python", "Java", "C", "C++", "JavaScript"],
  },
  {
    id: "frameworks",
    label: "Frameworks & Web",
    icon: "🌐",
    color: "purple",
    skills: ["React.js", "Node.js", "Flask", "Spring Boot", "JavaFX", "REST APIs"],
  },
  {
    id: "aiml",
    label: "AI, ML & Computer Vision",
    icon: "🤖",
    color: "cyan",
    skills: ["PyTorch", "ResNet / CNN", "Grad-CAM (XAI)", "YOLOv", "OpenCV", "Scikit-learn"],
  },
  {
    id: "bigdata",
    label: "Big Data & Streaming",
    icon: "📊",
    color: "purple",
    skills: ["Apache Spark", "PySpark ML", "Apache Kafka", "HBase", "Streamlit", "Pandas / Plotly"],
  },
  {
    id: "databases",
    label: "Databases & Persistence",
    icon: "🗄️",
    color: "cyan",
    skills: ["PostgreSQL", "MongoDB", "HBase", "PostGIS", "Spring Data JPA", "Hibernate"],
  },
  {
    id: "tools",
    label: "Platforms & Tools",
    icon: "🛠️",
    color: "purple",
    skills: ["Linux (POSIX)", "Windows", "Git", "GitHub", "VS Code", "Docker", "Maven"],
  },
];

export const projects = [
  {
    id: "oncovision-xai",
    title: "Oncovision-XAI",
    subtitle: "Explainable AI Medical Imaging Platform",
    description:
      "Developed an AI-powered medical imaging platform for detecting brain tumors from MRI, lung cancer from CT scans, and pneumonia from chest X-rays using PyTorch-based CNN and ResNet architectures, integrated with Grad-CAM Explainable AI and automated PDF diagnostic reports.",
    problem:
      "Clinical screening models require transparent decision localization and F2-optimized sensitivity to avoid costly false negatives.",
    category: "Explainable AI",
    tech: ["Python", "PyTorch", "ResNet", "CNN", "Grad-CAM", "OpenCV", "Scikit-learn", "Streamlit", "ReportLab"],
    features: [
      "Multi-modal disease detection for brain tumors (MRI), lung cancer (CT), and pneumonia (chest X-rays) using PyTorch CNN and ResNet architectures",
      "Integrated Grad-CAM Explainable AI to visualize model decision regions with confidence-based human review alerts",
      "Automated PDF diagnostic report generation powered by ReportLab and an interactive Streamlit interface",
      "Achieved 93.9% CT, 91.81% MRI, and 89.58% X-ray test accuracy with F2-score optimization to prioritize disease detection and minimize false negatives",
    ],
    github: "https://github.com/cannis-nikitha",
    demo: null,
    icon: "🩻",
    color: "cyan",
  },
  {
    id: "ledgr",
    title: "Ledgr",
    subtitle: "Privacy-Focused Desktop Fintech Application",
    description:
      "Developed a privacy-focused desktop fintech application using Java 21, JavaFX, and Spring Boot, integrating RBI Account Aggregator (AA) sandbox workflows, ReBIT-compliant multi-account processing, automated categorization, and PostgreSQL persistence.",
    problem:
      "Managing multi-account personal finances securely without sacrificing user privacy or transparent financial planning.",
    category: "Java & Fintech",
    tech: ["Java 21", "JavaFX", "Spring Boot", "PostgreSQL", "Spring Data JPA", "Hibernate", "Maven"],
    features: [
      "Integrated RBI Account Aggregator (AA) sandbox workflows for consent-based, secure financial data ingestion",
      "Implemented ReBIT-compliant multi-account data processing, automated transaction categorization, and real-time transaction simulation",
      "Persisted financial records reliably in PostgreSQL using Spring Data JPA and Hibernate",
      "Built a global Privacy Shield alongside a scholarship runway calculator, roommate expense splitter, and post-graduation salary simulator",
    ],
    github: "https://github.com/cannis-nikitha",
    demo: null,
    icon: "💳",
    color: "purple",
  },
  {
    id: "geopulse",
    title: "GeoPulse",
    subtitle: "End-to-End Big Data & AQI Analytics Platform",
    description:
      "Developed an end-to-end Big Data analytics platform processing 3.4 million+ air-quality records using Python ETL, Apache Spark (RDD, SQL, ML), Kafka, Spark Structured Streaming, and HBase, paired with an 8-page Streamlit dashboard.",
    problem:
      "High-volume environmental telemetry needs scalable batch/streaming ingestion and accurate forecasting to surface actionable air-quality insights.",
    category: "Big Data",
    tech: ["Python", "Apache Spark", "PySpark ML", "Apache Kafka", "HBase", "Streamlit", "PostgreSQL/PostGIS", "Docker", "Pandas", "Plotly"],
    features: [
      "Processed 3.4 million+ air-quality records using Python ETL, Apache Spark (RDD, SQL, ML), Kafka, Spark Structured Streaming, and HBase",
      "Implemented data cleaning, validation, distributed batch processing, and real-time streaming pipelines with event deduplication and hourly window aggregation",
      "Built a next-day AQI prediction system using Linear Regression and Random Forest, achieving R² of 0.824 and reducing prediction MAE by 9.9% against the persistence baseline",
      "Created an interactive 8-page Streamlit dashboard for pollution trends, spatial analysis, predictive insights, streaming operations, and data quality monitoring",
    ],
    github: "https://github.com/cannis-nikitha",
    demo: null,
    icon: "🌍",
    color: "cyan",
  },
  {
    id: "cinescope",
    title: "Cinescope",
    subtitle: "Movie Review & Recommendation App (Feb – Mar 2025)",
    description:
      "Developed a full-stack movie application using React.js, JavaScript, and MongoDB to manage user reviews, ratings, and extensive movie metadata with custom genre-based and content-based filtering delivered via REST APIs.",
    problem:
      "Users struggle to discover films that match their taste across large catalogs of reviews and metadata.",
    category: "Full-Stack Web",
    tech: ["React.js", "JavaScript", "MongoDB", "Node.js", "REST API"],
    features: [
      "Full-stack movie application managing user reviews, ratings, and extensive movie metadata in MongoDB",
      "Implemented custom genre-based and content-based filtering algorithms for personalized recommendations",
      "Delivered recommendation and catalog services through clean REST API endpoints",
      "Built an interactive, responsive frontend with React.js and JavaScript",
    ],
    github: "https://github.com/cannis-nikitha/CineScope",
    demo: null,
    icon: "🎬",
    color: "purple",
  },
  {
    id: "image-recognition",
    title: "Image Recognition & Object Detection",
    subtitle: "Real-Time YOLOv Vision Pipeline (Feb – Mar 2026)",
    description:
      "Developed a real-time deep-learning application using Python, OpenCV, and NumPy integrated with pre-trained YOLOv models to detect and classify objects in live imagery.",
    problem:
      "Real-time visual inspection requires fast image preprocessing and accurate multi-class object detection on live streams.",
    category: "Computer Vision",
    tech: ["Python", "OpenCV", "NumPy", "YOLOv", "Deep Learning"],
    features: [
      "Real-time deep-learning pipeline to detect and classify objects in live imagery",
      "Image preprocessing pipeline built with OpenCV and NumPy for consistent frame inference",
      "Integrated pre-trained YOLOv models for accurate feature extraction and multi-class object detection",
    ],
    github: "https://github.com/cannis-nikitha/Image-recognition-and-object-detection",
    demo: null,
    icon: "👁️",
    color: "cyan",
  },
  {
    id: "unified-admin-console",
    title: "Unified Admin Console",
    subtitle: "Linux System Administration & IPC Console (Jan – Mar 2026)",
    description:
      "Developed a Linux administration console using C and POSIX APIs to seamlessly integrate process, file, user, and network management into a single terminal application with live IPC-powered resource monitoring.",
    problem:
      "Managing Linux processes, files, users, and network diagnostics typically requires juggling fragmented command-line utilities.",
    category: "Systems / Linux",
    tech: ["C", "POSIX APIs", "Linux", "IPC", "fork / pipe", "Shared Memory", "Semaphores"],
    features: [
      "Integrated process, file, user, and network management into a single terminal application using C and POSIX APIs",
      "Implemented live system monitoring utilizing core IPC mechanisms including fork, pipe, shared memory, and semaphores",
      "Synchronized concurrent resource tracking across processes safely in Linux",
    ],
    github: "https://github.com/cannis-nikitha/unified-admin-interface",
    demo: null,
    icon: "🖥️",
    color: "purple",
  },
];

export const projectCategories = [
  "All",
  "Explainable AI",
  "Java & Fintech",
  "Big Data",
  "Full-Stack Web",
  "Computer Vision",
  "Systems / Linux",
];

export const timeline = [
  {
    id: "sslc",
    year: "2022",
    title: "Completed X (SSLC) – 84%",
    org: "St. Joseph's Matric. Hr. Sec. School, Coimbatore",
    description: "Completed Secondary School Leaving Certificate under the State Board with 84% aggregate.",
    icon: "🏫",
    type: "education",
  },
  {
    id: "hsc",
    year: "2024",
    title: "Completed XII (Higher Secondary) – 86.5%",
    org: "St. Joseph's Matric. Hr. Sec. School, Coimbatore",
    description: "Graduated Higher Secondary under the State Board with 86.5% before entering Integrated M.Sc. Software Systems.",
    icon: "📚",
    type: "education",
  },
  {
    id: "msc-start",
    year: "2024 – 2029",
    title: "Integrated M.Sc. Software Systems",
    org: "PSG College of Technology, Coimbatore",
    description: "Pursuing the 5-year Integrated M.Sc. Software Systems (currently 3rd Year, 6.52 CGPA) at the Department of Applied Mathematics and Computational Sciences.",
    icon: "🎓",
    type: "education",
  },
  {
    id: "cinescope",
    year: "Feb – Mar 2025",
    title: "Built Cinescope – Movie Review & Recommendation App",
    org: "Full-Stack Web Project",
    description: "Built a full-stack React.js, JavaScript, and MongoDB movie platform with custom genre-based and content-based REST API recommendations.",
    icon: "🎬",
    type: "project",
  },
  {
    id: "athletics",
    year: "2024 – Present",
    title: "State, Zonal & District Athletics Honours",
    org: "Athletics & Handball – Tamil Nadu",
    description: "Zonal Champion in High Jump, 5th at TN State Level, Gold Medalist at Anna University Zonals, medals at CM Trophy, Centies & CIT Trophy, and Zonal Handball Runner-up.",
    icon: "🏅",
    type: "achievement",
  },
  {
    id: "systems-cv",
    year: "Jan – Mar 2026",
    title: "Unified Admin Console & YOLOv Object Detection",
    org: "Systems & Computer Vision Projects",
    description: "Engineered a C/POSIX Linux administration console with IPC monitoring alongside a real-time Python, OpenCV, and YOLOv object detection system.",
    icon: "🖥️",
    type: "project",
  },
  {
    id: "flagship-projects",
    year: "2026",
    title: "Oncovision-XAI, Ledgr & GeoPulse",
    org: "Explainable AI, Java Fintech & Big Data",
    description: "Built a PyTorch/Grad-CAM medical imaging platform (93.9% CT accuracy), a JavaFX/Spring Boot RBI AA fintech app, and a 3.4M+ record Spark/Kafka/HBase AQI platform.",
    icon: "🚀",
    type: "project",
  },
];

export const achievements = [
  {
    id: "high-jump-champion",
    title: "State & Zonal High Jump Champion",
    description: "Zonal Champion in High Jump, 5th at Tamil Nadu State Level, Gold Medalist at Anna University Zonals (4th at District Level), and 3rd Position at CM Trophy.",
    icon: "🏅",
    category: "Sports",
    color: "cyan",
  },
  {
    id: "jumps-medalist",
    title: "Long & Triple Jump Athletics Medalist",
    description: "Secured 1st Position in Long Jump and 3rd in Triple Jump at CIT Trophy, 3rd in Long Jump at Centies, plus multiple medals in open district-level meets.",
    icon: "🥇",
    category: "Sports",
    color: "purple",
  },
  {
    id: "handball",
    title: "Zonal Handball Runner-Up",
    description: "Zonal Handball Runner-up and multi-sport collegiate competitor representing PSG College of Technology alongside track and field events.",
    icon: "🏆",
    category: "Sports",
    color: "cyan",
  },
  {
    id: "hindi-exams",
    title: "8 Examinations in Hindi",
    description: "Completed 8 certified examinations in Hindi, demonstrating long-term linguistic proficiency alongside technical academics.",
    icon: "📜",
    category: "Education",
    color: "purple",
  },
  {
    id: "psg-msc",
    title: "PSG College of Technology",
    description: "Pursuing the 3rd year of the 5-year Integrated M.Sc. Software Systems at the Dept. of Applied Mathematics and Computational Sciences (CGPA: 6.52).",
    icon: "🎓",
    category: "Education",
    color: "cyan",
  },
  {
    id: "engineering-projects",
    title: "Multi-Domain Systems & AI Builder",
    description: "Delivered 6 engineering projects spanning Explainable AI (Oncovision-XAI), Java Fintech (Ledgr), Big Data (GeoPulse), C/POSIX Linux Systems, CV, and Full-Stack Web.",
    icon: "💻",
    category: "Programming",
    color: "purple",
  },
];

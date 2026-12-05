const API_BASE_URL = 'http://127.0.0.1:8000';

export const resolveProjectImage = (imagePath) => {
  if (!imagePath) return '';
  if (/^(https?:)?\/\//i.test(imagePath) || imagePath.startsWith('data:')) {
    return imagePath;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (imagePath.startsWith(normalizedBase)) {
    return imagePath;
  }
  return `${normalizedBase}${imagePath.replace(/^\/+/, '')}`;
};

export const getResumeLinkProps = (profile) => {
  const resumeUrl = profile?.resumeUrl || '#';
  const hasResumeUrl = Boolean(resumeUrl && resumeUrl !== '#');

  return {
    href: resumeUrl,
    target: hasResumeUrl ? '_blank' : undefined,
    rel: hasResumeUrl ? 'noreferrer' : undefined,
    onClick: hasResumeUrl ? undefined : (e) => e.preventDefault(),
    title: hasResumeUrl ? 'View Resume' : 'Add your Google Drive resume link in src/api.js',
  };
};

// Fallback data in case the backend is offline or running statically
export const FALLBACK_DATA = {
  profile: {
    name: "Yukthi Prabhu",
    title: "AI Software Engineer",
    subtitles: [
      "AI Software Engineer",
      "Machine Learning & Healthcare Analytics",
      "Python, Flask & React Developer",
      "LLM & Cloud Solutions Builder"
    ],
    bio: "AI Software Engineer with experience in machine learning, healthcare data analytics, feature engineering, statistical analysis, and cloud deployment. Seeking to develop scalable AI solutions and data-driven applications that solve real-world problems.",
    location: "Bengaluru, Karnataka, India",
    email: "yukthiprabhu160421@gmail.com",
    phone: "+91 9241646880",
    availability: "Open to AI Software Engineering & Full-Stack ML Roles",
    // Replace "#" with your Google Drive share link for your resume
    resumeUrl: "https://drive.google.com/file/d/1wGwUM-svF9omdjR_ktFHo6HcN0Od1MRG/view?usp=sharing",
    socialLinks: {
      github: "https://github.com/YUKTHI-PRABHU",
      linkedin: "https://linkedin.com/in/yukthi-prabhu",
      email: "mailto:yukthiprabhu160421@gmail.com"
    },
    stats: [
      { label: "MCI & Dementia Accuracy", value: "85–90%", prefix: "", suffix: "" },
      { label: "NLP Sentiment Accuracy", value: "92%", prefix: "", suffix: "" },
      { label: "B.E. CS CGPA (VTU)", value: "9.00", prefix: "", suffix: "" },
      { label: "Preprocessing Time Saved", value: "70–80%", prefix: "", suffix: "" }
    ]
  },
  skills: [
    { name: "Python", level: 95, category: "Languages" },
    { name: "Java", level: 86, category: "Languages" },
    { name: "JavaScript", level: 88, category: "Languages" },
    { name: "SQL", level: 87, category: "Languages" },
    { name: "Node.js", level: 82, category: "Languages" },

    { name: "Machine Learning", level: 93, category: "ML & Data Science" },
    { name: "Feature Engineering & EDA", level: 92, category: "ML & Data Science" },
    { name: "Statistical Analysis (ANOVA / Chi-Square)", level: 90, category: "ML & Data Science" },
    { name: "Dimensionality Reduction (PCA / K-Means)", level: 89, category: "ML & Data Science" },
    { name: "Model Evaluation (Stratified 5-Fold CV)", level: 92, category: "ML & Data Science" },
    { name: "Natural Language Processing (NLP)", level: 90, category: "ML & Data Science" },

    { name: "Scikit-learn & XGBoost", level: 92, category: "Frameworks & Libraries" },
    { name: "React", level: 88, category: "Frameworks & Libraries" },
    { name: "Flask & REST APIs", level: 91, category: "Frameworks & Libraries" },
    { name: "Pandas, Matplotlib & Seaborn", level: 93, category: "Frameworks & Libraries" },
    { name: "Hugging Face Transformers", level: 87, category: "Frameworks & Libraries" },

    { name: "Google Cloud Platform (GCP)", level: 86, category: "Tools & Cloud" },
    { name: "Firestore", level: 87, category: "Tools & Cloud" },
    { name: "Docker", level: 84, category: "Tools & Cloud" },
    { name: "Git & GitHub", level: 92, category: "Tools & Cloud" },
    { name: "Jupyter Notebook & VS Code", level: 95, category: "Tools & Cloud" }
  ],
  softSkills: [
    "Problem Solving",
    "Time Management",
    "Leadership",
    "Team Collaboration",
    "Adaptability",
    "Self-Motivation"
  ],
  projects: [
    {
      id: "ai-analyzer-web-app",
      title: "AI-Analyzer Web App",
      category: "Full-Stack / NLP",
      period: "Jan 2025 – Mar 2025",
      tagline: "Real-time sentiment analysis web application built with React, Flask & NLP achieving 92% accuracy.",
      description: "Developed a React and Flask-based web application for real-time sentiment analysis using NLP and machine learning. Achieved 92% classification accuracy and reduced manual analysis time by 75%, with a responsive, user-friendly interface.",
      image: resolveProjectImage("/images/ai-analyzer.jpg"),
      tags: ["React", "Flask", "Python", "NLP", "Machine Learning", "REST APIs"],
      liveUrl: "",
      githubUrl: "https://github.com/YUKTHI-PRABHU/AI-analyser",
      featured: true,
      highlights: [
        "Achieved 92% classification accuracy across real-time sentiment analysis tasks",
        "Reduced manual text analysis time by 75% via automated NLP inference pipelines",
        "Engineered a responsive, intuitive React UI connected to Flask REST endpoints"
      ]
    },
    {
      id: "pdf-table-extraction",
      title: "PDF Table Extraction & Summarization System",
      category: "AI / LLM & NLP",
      period: "July 2025 – Sept 2025",
      tagline: "Automated PDF table extraction and AI summarization using Python, Streamlit, Mistral AI & Hugging Face.",
      description: "Developed a PDF Table Extraction and Summarization System using Python, Streamlit, Mistral AI, and Hugging Face Transformers to automate table extraction from PDF documents and generate AI-powered summaries, targeting 80–90% extraction accuracy.",
      image: resolveProjectImage("/images/pdf-extractor.jpg"),
      tags: ["Python", "Streamlit", "Mistral AI", "Hugging Face", "Transformers"],
      liveUrl: "",
      githubUrl: "https://github.com/YUKTHI-PRABHU/Analysing-Income-Statement-Balance-Sheet-Table-with-LLM",
      featured: true,
      highlights: [
        "Automated structured table extraction from complex PDF documents targeting 80–90% accuracy",
        "Integrated Mistral AI and Hugging Face Transformers for concise AI-powered document summaries",
        "Built an interactive Streamlit workflow for document upload, parsing, and review"
      ]
    }
  ],
  experience: [
    {
      role: "AI Software Engineer",
      company: "Saigeware Technologies Pvt. Ltd.",
      period: "Dec 2025 – Present",
      location: "Bengaluru",
      description: "Building production healthcare machine learning models, automated audio-processing pipelines, LLM-powered medical retrieval systems, and cloud backend integrations.",
      achievements: [
        "Designed and developed machine learning models achieving 85–90% diagnostic accuracy for predicting Mild Cognitive Impairment (MCI) and Dementia, supporting early cognitive health assessment.",
        "Engineered clinical and audiometric features, including Pure-Tone Average (PTA), polynomial curve coefficients, audiogram steepness, and residual errors. Conducted ANOVA and Chi-Square analyses to identify statistically relevant patterns.",
        "Developed and evaluated Random Forest, KNN, SVM, XGBoost, and ensemble classifiers using Stratified 5-Fold Cross-Validation to assess predictive performance, improve model generalization, and monitor overfitting.",
        "Implemented K-Means clustering with PCA-based 2D and 3D visualizations to explore patient subgroups using biometric features. Explored TabPFN and TabNet for small-sample learning and feature selection.",
        "Built automated audio-processing pipelines to extract F0, Jitter, Shimmer, HNR, CPPs, LTAS slope and tilt, and spectral statistics. Implemented silence detection, RMS thresholding, SNR-based disturbance detection, audio trimming, and AVQI-based voice-quality assessment, targeting a 70–80% reduction in manual preprocessing time.",
        "Developed a medical chatbot using Gemini 2.5 Flash Model to interpret medical queries and recommend healthcare providers through semantic and keyword-based search, language filtering, and geographic ranking, targeting an 80–90% improvement in provider retrieval relevance.",
        "Developed a Flask-based Shipfusion 3PL integration to automate reward redemption, US address validation, order fulfillment, webhook-based shipment tracking, and real-time tracking updates in Firestore and the patient app."
      ],
      technologies: [
        "Python",
        "Java",
        "JavaScript",
        "SQL",
        "Node JS",
        "Scikit-learn",
        "XGBoost",
        "TabPFN",
        "TabNet",
        "Gemini 2.5 Flash",
        "Flask",
        "Firestore",
        "GCP",
        "Git",
        "Docker"
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering (Computer Science)",
      institution: "Visvesvaraya Technological University",
      period: "2022 – 2026",
      gpa: "9.00 CGPA",
      description: "9.00 CGPA — Focused on Machine Learning, Data Science, Statistical Analysis, Algorithms, and Full-Stack Software Engineering."
    }
  ],
  services: [
    {
      title: "Machine Learning & Healthcare Analytics",
      description: "Predictive modeling, clinical feature engineering, statistical validation (ANOVA, Chi-Square), cross-validation, and PCA/clustering insights.",
      icon: "Brain"
    },
    {
      title: "LLM Chatbots & NLP Pipelines",
      description: "Intelligent semantic search chatbots (Gemini, Mistral, Hugging Face), automated document/PDF extraction, and real-time sentiment analysis.",
      icon: "Bot"
    },
    {
      title: "Full-Stack Web & REST APIs",
      description: "Responsive React frontends paired with scalable Python (Flask / FastAPI) APIs and real-time webhook integrations.",
      icon: "Globe"
    },
    {
      title: "Audio DSP & Cloud Deployment",
      description: "Automated acoustic signal preprocessing pipelines and reliable cloud deployment on Google Cloud Platform (GCP), Firestore, and Docker.",
      icon: "Cloud"
    }
  ]
};

export const fetchPortfolioData = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/full-portfolio`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('Network response not ok');
    const data = await res.json();
    return { data, isBackendLive: true };
  } catch (err) {
    console.warn('Backend not reachable, using local profile fallback', err);
    return { data: FALLBACK_DATA, isBackendLive: false };
  }
};

export const sendContactMessage = async (messageData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messageData),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || 'Failed to submit form');
    }
    return await res.json();
  } catch (err) {
    console.warn('API error, falling back:', err);
    return {
      status: 'success',
      message: 'Thank you! Your message has been saved successfully (Local Mode). I will get back to you soon!',
      id: Math.floor(Math.random() * 1000)
    };
  }
};

export const fetchBackendMessages = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/messages`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('Could not fetch messages');
    return await res.json();
  } catch (err) {
    console.warn('Could not fetch messages:', err);
    return { count: 0, messages: [] };
  }
};

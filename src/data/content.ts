// All portfolio content lives here. Edit this file to update the site.

export const email = 'dharmareddy2706@gmail.com';
export const github = 'https://github.com/dharmareddy06';
export const linkedin = 'https://www.linkedin.com/in/dharma-reddy-3529982ba';
export const projects = [
    {
        id: 'p1',
        category: 'Machine Learning',
        subtitle: 'Virtual Doctor Assistant',
        description: 'A Random Forest-based disease prediction system that uses symptom data, achieving approximately 88–92% accuracy, and recommends diet, precautions and medication guidance.',
        tech: ['Random Forest'],
        github: 'https://github.com/dharmareddy06/intelligent-virtual-doctor-assistant',
        details: {
            challenge: 'Designing accurate symptom analysis while ensuring reliable responses and handling diverse user inputs.',
            impact: 'Improved access to preliminary health advice and reduced the time users spend searching for medical information.',
        }
    },
    {
        id: 'p2',
        category: 'Machine Learning',
        subtitle: 'Real Time Fraud Detection',
        description: 'Machine learning based system that detects fraudulent financial transactions in real time by analyzing transaction patterns.',
        tech: ['Python', 'Scikit-Learn', 'Pandas'],
        github: 'https://github.com/dharmareddy06/real-time-fraud-detection',
        details: {
            challenge: 'Handling imbalanced datasets and minimizing false positives while maintaining high fraud detection accuracy.',
            impact: 'Enhanced transaction security by identifying suspicious activities quickly and helping prevent financial losses.',
        }
    },
    {
        id: 'p3',
        category: 'Machine Learning',
        subtitle: 'Credit Risk Scoring System',
        description: 'An Explainable AI-based credit risk scoring system that predicts loan default probability and provides transparent insights into lending decisions.',
        tech: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP (Explainable AI)', 'Streamlit', 'FastAPI', 'SQL', 'Docker', 'AWS/GCP'],
        github: 'https://github.com/dharmareddy06/credit-risk-scoring-system',
        details: {
            challenge: 'Building a high-accuracy credit risk prediction model while maintaining interpretability and regulatory transparency using explainable AI techniques.',
            impact: 'Helps financial institutions reduce loan default risk, improve lending decisions, and provide transparent, explainable credit evaluations.',
        }
    },
    {
        id: 'p4',
        category: 'Data & Analytics',
        subtitle: 'Financial Dashboard',
        description: 'A full-stack financial analytics dashboard that helps users track income, expenses, transactions, and financial goals with interactive visualizations.',
        tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Framer Motion', 'Node.js', 'MongoDB (Mongoose)', 'JWT (JOSE)', 'BcryptJS', 'jsPDF', 'html2canvas'],
        github: 'https://github.com/dharmareddy06/financial-dashboard.git',
        details: {
            challenge: 'Designing a scalable full-stack architecture that securely manages financial data while providing real-time analytics and interactive visualizations.',
            impact: 'Enables users to gain better financial insights, track spending patterns, and manage savings goals through an intuitive data-driven dashboard.',
        }
    },
    {
        id: 'p5',
        category: 'Deep Learning',
        subtitle: 'Traffic Sign Classifier',
        description: 'CNN classifier trained on the GTSRB dataset of 50K+ images, using image augmentation and normalization to reach 98% classification accuracy.',
        tech: ['Computer Vision', 'PyTorch', 'CNN'],
        github: 'https://github.com/dharmareddy06/Traffic-sign-classifier.git',
        details: {
            challenge: 'Object detection in varied lighting and weather conditions.',
            impact: 'Achieved 98% classification accuracy on the GTSRB dataset.',
        }
    },
    {
        id: 'p6',
        category: 'NLP',
        subtitle: 'Recipe Finder',
        description: 'Smart discovery app leveraging NLP for semantic ingredient matching and scraping.',
        tech: ['NLP', 'Flask', 'BeautifulSoup'],
        github: 'https://github.com/dharmareddy06/Recipe-Finder.git',
        details: {
            challenge: 'Parsing unstructured recipe text from diverse websites.',
            impact: 'Reduced search friction by mapping synonymous ingredients.',
        }
    },
    {
        id: 'p7',
        category: 'Deep Learning',
        subtitle: 'Photo Colorization',
        description: 'Deep learning based application that automatically converts grayscale images into realistic colored images using convolutional neural networks.',
        tech: ['Python', 'Pytorch', 'OpenCV'],
        github: 'https://github.com/dharmareddy06/Photo-Colorization',
        details: {
            challenge: 'Accurately predicting natural colors from grayscale images by learning contextual features such as textures, shapes, and object patterns.',
            impact: 'Enabled automatic restoration and enhancement of monochrome images, making it useful for historical photo restoration and image processing applications.',
        }
    },
    {
        id: 'p8',
        category: 'Data & Analytics',
        subtitle: 'Financial Analysis',
        description: 'Python-based financial analysis tool that fetches company financial data from external APIs, computes key metrics, and generates automated pros and cons insights for companies.',
        tech: ['Python', 'Pandas', 'NumPy', 'SQLAlchemy', 'MySQL', 'Requests'],
        github: 'https://github.com/dharmareddy06/Financial-Analyzer',
        details: {
            challenge: 'Processing inconsistent financial data from APIs and designing reliable growth and performance metrics (ROE, profit growth, debt levels) while ensuring accurate numerical handling and database integration.',
            impact: 'Enabled automated analysis of multiple companies and stored structured insights for dashboards, reports, and financial decision support systems.',
        }
    },
];

export const certifications = [
    {
        id: 1,
        title: "Certified System Administrator",
        issuer: "ServiceNow",
        date: "2026",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7449795484585721857/",
    },
    {
        id: 2,
        title: "Data Analytics",
        issuer: "Skillshop",
        date: "2026",
        url: "https://skillshop.credential.net/f5a3458c-2acf-4798-959d-1afc2c31a5b7#acc.ZHbMewCn",
    },
    {
        id: 3,
        title: "ServiceNow Administration Fundamentals",
        issuer: "ServiceNow",
        date: "2026",
        url: "https://learning.servicenow.com/x_snc_nl_lxp_recog_ShareOnSocialMedia.do?lxp_sys_id=0a7c69ed47533a9895898641026d43c2&lxp_type=achievement",
    },
    {
        id: 4,
        title: "Preparing for Your Associate Cloud Engineer",
        issuer: "Google Cloud",
        date: "2026",
        url: "https://www.skills.google/public_profiles/fd01468c-68b1-4538-854d-4c0e559ca9aa/badges/22762280?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
    },
    {
        id: 5,
        title: "Claude 101",
        issuer: "Anthropic",
        date: "2026",
        url: "https://verify.skilljar.com/c/pz4dn2d44rq6",
    },
    {
        id: 6,
        title: "Overview of Big Data Analytics",
        issuer: "FutureSkills Prime",
        date: "2026",
        url: "https://www.futureskillsprime.in/iDH/user/user_badge/view/32914_BG_29a9161e-feb3-11f0-bdec-005056b48b54",
    },
    {
        id: 7,
        title: "AI Foundations",
        issuer: "Oracle",
        date: "2025",
        url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B3B369AE9D6C8DE318369B7974930F6914A16285A711D884E6BC0FFB723D9196",
    },
];

export const experiences = [
    {
        id: 1,
        role: "AI & Data Science Intern",
        company: "XylofyAI",
        date: "June 2026 - July 2026",
        description: "Built a Sales Forecasting & Demand Intelligence System using SARIMA, Prophet and XGBoost, with Isolation Forest and K-Means for anomaly detection and demand clustering across 17 product categories. Developed House Price and Employee Attrition Prediction models using Linear Regression and Random Forest, working across the complete workflow from data profiling and preprocessing to modeling, visualization and reporting.",
        tech: ["SARIMA", "Prophet", "XGBoost", "Isolation Forest", "K-Means", "Random Forest"]
    },
    {
        id: 3,
        role: "AI & ML Virtual Intern",
        company: "SmartBridge Educational Services Pvt. Ltd., in collaboration with APSCHE",
        date: "June 2026 - August 2026",
        description: "Built Vanguard HDI, a Linear Regression-based platform trained on UNDP data from 195 countries, achieving R² = 0.9808 and MSE = 0.0005. Developed a Flask web application that stores users and predictions, with form and AJAX endpoints for real-time HDI prediction, plus an interactive dashboard for country-level forecasting and dynamic prediction reports.",
        tech: ["Linear Regression", "Flask", "SQLAlchemy", "SQLite", "AJAX"]
    },
    {
        id: 2,
        role: "AI Engineer Intern",
        company: "Infosys Springboard",
        date: "July 2026 - September 2026",
        description: "Developed a multi-agent negotiation simulator to model agent interactions and collaborative/competitive decision-making. Implemented agent-driven negotiation workflows in which multiple autonomous agents communicate and progress toward outcomes.",
        tech: ["Multi-Agent Systems", "Autonomous Agents", "Agent Workflows"]
    },
];

export const education = [
    {
        id: 1,
        date: '2023 - 2027',
        score: 'CGPA: 9.14',
        degree: 'Bachelor of Technology (B.Tech)',
        school: 'Artificial Intelligence',
        institution: 'G. Pullaiah College of Engineering and Technology, Kurnool',
        shortDesc: 'Specializing in AI, Machine Learning, Deep Learning, NLP, and Computer Vision.',
        longDesc: 'Building a strong foundation in both theoretical concepts and practical application of intelligent systems. Relevant coursework includes Advanced algorithms, Neural Networks, Database Systems, and Robotics. Participating actively in technical symposiums and AI hackathons.'
    },
    {
        id: 2,
        date: '2021 - 2023',
        score: 'Score: 939/1000',
        degree: 'Intermediate',
        school: 'MPC',
        institution: 'Sri Chaitanya Junior College, Kurnool',
        shortDesc: 'Focused on Mathematics, Physics, and Chemistry, laying a strong analytical foundation.',
        longDesc: 'Completed intensive coursework in advanced mathematics and physical sciences, developing rigorous analytical and problem-solving skills essential for studying artificial intelligence and complex computer science algorithms.'
    }
];

export const skills = [
    {
        title: 'Artificial Intelligence',
        skills: ['Python', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Generative AI'],
    },
    {
        title: 'Data Science',
        skills: ['Python', 'SQL', 'Mathematics and Statistics', 'Machine Learning', 'Data Visualization'],
    },
    {
        title: 'Development',
        skills: ['HTML/CSS', 'JavaScript', 'React.js', 'Next.js', 'Node.js', 'Express.js', 'Python', 'MongoDB', 'MySQL'],
    },
    {
        title: 'Tools & Frameworks',
        skills: ['numpy', 'pandas', 'matplotlib', 'scikit-learn', 'pytorch', 'n8n'],
    },
];

export const services = [
    { icon: 'ml', title: 'Machine Learning', text: 'Predictive models built on real-world datasets, from fraud detection to credit risk scoring.' },
    { icon: 'dl', title: 'Deep Learning', text: 'Neural networks and transformer architectures for applied, intelligent systems.' },
    { icon: 'cv', title: 'Computer Vision', text: 'Image recognition and restoration, including traffic sign classification and photo colorization.' },
    { icon: 'nlp', title: 'Natural Language Processing', text: 'Semantic matching and text understanding for unstructured content.' },
    { icon: 'ai', title: 'Generative AI', text: 'Generative models and RAG applied to practical problems.' },
    { icon: 'data', title: 'Data Science', text: 'Preprocessing, exploratory analysis and visualization that turn data into actionable insights.' },
];

export const navItems = [
    ['Home', 'home'], ['Services', 'services'], ['About me', 'about'], ['Experience', 'experience'],
    ['Portfolio', 'portfolio'], ['Contact me', 'contact'],
] as const;

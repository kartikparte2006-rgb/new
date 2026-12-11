export type CourseId = 'data-science-genai' | 'fullstack-genai' | 'java-dsa';

export interface CourseModule {
  weekRange: string;
  title: string;
  topics: string[];
  deliverable: string;
}

export interface CourseCapstone {
  title: string;
  description: string;
  stack: string[];
}

export interface Course {
  id: CourseId;
  code: string;
  title: string;
  shortTitle: string;
  level: string;
  rating: string;
  reviewCount: string;
  salaryRange: string;
  tagline: string;
  heroSummary: string;
  image: string;
  imageAlt: string;
  durationWeeks: number;
  hoursTotal: number;
  batchMode: string;
  nextCohortDate: string;
  seatsTotal: number;
  seatsRemaining: number;
  tuitionFeeInr: number;
  emiPerMonthInr: number;
  highlights: string[];
  targetRoles: string[];
  tools: string[];
  whoShouldJoin: string[];
  capstoneHighlight: string;
  capstones: CourseCapstone[];
  modules: CourseModule[];
  faqs: { question: string; answer: string }[];
}

export interface StudentOutcome {
  id: string;
  name: string;
  previousBackground: string;
  placedRole: string;
  company: string;
  courseId: CourseId;
  courseLabel: string;
  packageJump: string;
  quote: string;
}

export interface LabTabItem {
  id: string;
  label: string;
  cards: {
    title: string;
    subtitle: string;
    rating: string;
    reviews: string;
    levelLabel: string;
    bullets: string[];
    courseId: CourseId;
  }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'LearnMize',
  domain: 'learnmize.com',
  email: 'admissions@learnmize.com',
  supportEmail: 'support@learnmize.com',
  phone: '+91 98204 71590',
  hours: 'Mon–Sat, 9:30 AM – 7:30 PM IST',
  campusLocations: [
    {
      city: 'Bengaluru',
      hub: 'Indiranagar Tech Campus',
      address: '4th Floor, Horizon Towers, 100 Feet Road, Indiranagar, Bengaluru 560038',
    },
    {
      city: 'Bhopal',
      hub: 'MP Nagar Offline Center',
      address: '3rd Floor, Zone-II, Maharana Pratap Nagar, Bhopal 462011',
    },
    {
      city: 'Indore',
      hub: 'Madhumilan Square Campus',
      address: '2nd Floor, Orbit Tech Plaza, Madhumilan Square, Indore 452001',
    },
  ],
  batchTimings: [
    'Morning (9:30 AM – 12:30 PM)',
    'Evening (6:30 PM – 9:00 PM)',
    'Weekend (Sat–Sun 10:00 AM – 4:00 PM)',
  ] as const,
};

export const COURSES: Course[] = [
  {
    id: 'data-science-genai',
    code: 'Track 01',
    title: 'Data Science & Analytics with Gen AI',
    shortTitle: 'Data Science + Gen AI',
    level: 'Beginner to Applied',
    rating: '4.9',
    reviewCount: '3,420',
    salaryRange: '₹8L – ₹16L LPA',
    tagline:
      'Build a strong foundation in Python, SQL, Power BI, predictive machine learning, and enterprise Generative AI workflows inside an offline lab.',
    heroSummary:
      'Designed for graduates, analysts, and career switchers who want hands-on offline coaching in Python analytics, business intelligence, ML modeling, and RAG-based Generative AI systems.',
    image: '/src/assets/images/marketian_course_data_1796889952793.jpg',
    imageAlt:
      'Data science mentor and student reviewing Power BI charts and RAG vector pipelines in the LearnMize offline lab',
    durationWeeks: 24,
    hoursTotal: 360,
    batchMode: '100% Offline Classroom',
    nextCohortDate: 'Jan 12, 2027',
    seatsTotal: 25,
    seatsRemaining: 6,
    tuitionFeeInr: 48000,
    emiPerMonthInr: 4000,
    highlights: [
      'Master Python, Pandas, advanced SQL queries & data modeling',
      'Build boardroom Power BI & statistical A/B experimentation suites',
      'Train & evaluate Scikit-Learn and XGBoost predictive models',
      'Ship production RAG SQL Copilots using LangChain & Gemini/OpenAI APIs',
    ],
    targetRoles: ['Data Analyst', 'Applied Data Scientist', 'BI & Gen-AI Analyst'],
    tools: ['Python', 'SQL', 'Pandas & Scikit-Learn', 'Power BI', 'LangChain & RAG', 'LLM APIs'],
    whoShouldJoin: [
      'Fresh graduates (B.Tech, B.Sc, B.Com, BBA) aiming for high-growth Data & AI roles',
      'MIS, Excel, or Operations executives upgrading to Python, ML, and Gen AI',
      'Learners stuck in online video tutorials who need live mentor code reviews',
    ],
    capstoneHighlight:
      'Deploy an Enterprise RAG Analytics Copilot that translates plain English questions into audited SQL queries and executive charts.',
    capstones: [
      {
        title: 'Enterprise RAG SQL Copilot',
        description:
          'Natural-language business intelligence assistant grounded on live PostgreSQL schemas with citation verification and hallucination checks.',
        stack: ['Python', 'PostgreSQL', 'LangChain', 'Embeddings', 'FastAPI'],
      },
      {
        title: 'SaaS Customer Churn & Revenue Predictor',
        description:
          'End-to-end Scikit-Learn & XGBoost forecasting pipeline paired with an interactive Power BI retention dashboard.',
        stack: ['Pandas', 'XGBoost', 'SHAP', 'Power BI', 'SQL'],
      },
      {
        title: 'Automated Market Intelligence Agent',
        description:
          'Multi-step LLM extraction workflow that ingests earnings PDFs, scores sentiment, and outputs structured KPI summaries.',
        stack: ['Python', 'Structured Outputs', 'Vector DB', 'Streamlit'],
      },
    ],
    modules: [
      {
        weekRange: 'Weeks 1–6',
        title: 'Python, SQL & Relational Data Modeling',
        topics: [
          'Core Python programming, data structures & clean scripting',
          'Complex SQL joins, window functions, CTEs & query optimization',
          'Automated data cleaning and exploratory analysis with Pandas & NumPy',
        ],
        deliverable: 'Retail Cohort SQL + Python Exploratory Audit Report',
      },
      {
        weekRange: 'Weeks 7–12',
        title: 'Applied Statistics, Experimentation & Power BI',
        topics: [
          'Probability distributions, confidence intervals & A/B hypothesis testing',
          'DAX formulas, star-schema modeling & interactive Power BI dashboards',
          'Executive storytelling and weekly offline case presentations',
        ],
        deliverable: 'Multi-Page Executive Revenue & Funnel Power BI Suite',
      },
      {
        weekRange: 'Weeks 13–18',
        title: 'Machine Learning & Predictive Modeling',
        topics: [
          'Regression, classification, clustering & feature engineering pipelines',
          'Tree ensembles, Random Forests, XGBoost & hyperparameter tuning',
          'Model explainability (SHAP), drift monitoring & deployment APIs',
        ],
        deliverable: 'Deployed Churn Prediction API + Model Card',
      },
      {
        weekRange: 'Weeks 19–24',
        title: 'Generative AI Systems & Placement Sprints',
        topics: [
          'LLM prompting patterns, structured JSON outputs & tool calling',
          'Vector databases, chunking strategies, RAG & evaluation harnesses',
          '6 offline technical mock interviews + hiring partner showcase',
        ],
        deliverable: 'Live Enterprise RAG SQL Copilot Capstone',
      },
    ],
    faqs: [
      {
        question: 'Do I need strong math or coding experience before joining Data Science + Gen AI?',
        answer:
          'No. Weeks 1–3 start from first-principles Python and practical statistics in small 25-seat offline classrooms with daily lab practice.',
      },
      {
        question: 'How much Generative AI is actually covered?',
        answer:
          'Six full weeks are dedicated to applied Gen AI engineering—embeddings, vector search, RAG pipelines, SQL agents, and evaluation—so you stand out from basic Excel/Power BI applicants.',
      },
      {
        question: 'Will I practice interviews before companies visit campus?',
        answer:
          'Yes. You complete 6 offline mock technical + business case interviews with faculty feedback before entering placement drives.',
      },
    ],
  },
  {
    id: 'fullstack-genai',
    code: 'Track 02',
    title: 'Full Stack Web Development + Generative AI Mastery',
    shortTitle: 'Full Stack + Gen AI',
    level: 'Beginner to Production',
    rating: '4.9',
    reviewCount: '4,180',
    salaryRange: '₹9L – ₹18L LPA',
    tagline:
      'Architect and ship production TypeScript, React, Next.js, Node.js, and PostgreSQL web apps powered by real-world Generative AI agents.',
    heroSummary:
      'An intensive 28-week offline engineering studio where you build full-stack web products from scratch, integrate streaming AI workflows, and defend your code in daily mentor PR reviews.',
    image: '/src/assets/images/marketian_course_fullstack_1796889952397.jpg',
    imageAlt:
      'Two developers pair-programming a TypeScript React and Generative AI web application in the LearnMize studio',
    durationWeeks: 28,
    hoursTotal: 420,
    batchMode: '100% Offline Studio',
    nextCohortDate: 'Jan 19, 2027',
    seatsTotal: 25,
    seatsRemaining: 4,
    tuitionFeeInr: 54000,
    emiPerMonthInr: 4500,
    highlights: [
      'Master TypeScript, React 19, Next.js & responsive Tailwind architecture',
      'Design scalable REST APIs with Node.js, Express, PostgreSQL & Redis',
      'Build streaming AI chat, tool-calling & pgvector RAG features',
      'Deploy Dockerized full-stack apps with CI/CD & cloud monitoring',
    ],
    targetRoles: ['Full Stack Engineer', 'AI Product Engineer', 'Frontend / Backend Developer'],
    tools: ['TypeScript', 'React & Next.js', 'Node.js & Express', 'PostgreSQL', 'Docker & AWS', 'AI Agents'],
    whoShouldJoin: [
      'Aspiring software engineers wanting end-to-end web + AI product skills',
      'Frontend or WordPress builders transitioning into high-paying TypeScript & Node roles',
      'CS/Non-CS students seeking a real deployed SaaS portfolio instead of toy clones',
    ],
    capstoneHighlight:
      'Ship a multi-tenant AI Workspace SaaS with role-based auth, pgvector document search, streaming tool execution, and automated tests.',
    capstones: [
      {
        title: 'Multi-Tenant AI Knowledge Workspace',
        description:
          'Production Next.js + PostgreSQL SaaS supporting team workspaces, PDF ingestion, pgvector semantic retrieval, and streaming citations.',
        stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'pgvector', 'AI SDK'],
      },
      {
        title: 'Real-Time Collaborative Kanban & Sprint Copilot',
        description:
          'WebSocket-backed engineering tracker with automated AI sprint triage, RBAC permissions, and optimistic UI updates.',
        stack: ['React', 'Node.js', 'WebSockets', 'Redis', 'Tailwind CSS'],
      },
      {
        title: 'Full-Stack E-Commerce Platform with Smart Search',
        description:
          'High-performance storefront with semantic product search, inventory reservations, checkout workflows, and admin analytics.',
        stack: ['TypeScript', 'Express', 'PostgreSQL', 'Docker', 'GitHub Actions'],
      },
    ],
    modules: [
      {
        weekRange: 'Weeks 1–7',
        title: 'Modern Web Architecture, TypeScript & React',
        topics: [
          'Semantic HTML5, CSS Grid/Flexbox & Tailwind CSS design systems',
          'Deep JavaScript event loop, closures, async/await & TypeScript types',
          'React state management, custom hooks, forms & accessible UI patterns',
        ],
        deliverable: 'Interactive Accessible Component Library & Dashboard App',
      },
      {
        weekRange: 'Weeks 8–15',
        title: 'Backend Engineering, APIs & Databases',
        topics: [
          'Node.js & Express architecture, Zod validation & clean error handling',
          'PostgreSQL relational schema design, migrations, indexing & transactions',
          'Session/JWT authentication, RBAC security & Redis caching',
        ],
        deliverable: 'Production REST API with Automated Integration Tests',
      },
      {
        weekRange: 'Weeks 16–22',
        title: 'Generative AI Engineering & Agentic Workflows',
        topics: [
          'Streaming LLM responses, structured outputs & function/tool calling',
          'Semantic chunking, hybrid search & RAG with PostgreSQL pgvector',
          'Prompt versioning, latency optimization & cost/guardrail evals',
        ],
        deliverable: 'AI Agent Workflow Engine with Live Streaming UI',
      },
      {
        weekRange: 'Weeks 23–28',
        title: 'Cloud DevOps, System Design & Hiring Sprints',
        topics: [
          'Dockerfiles, reverse proxies, CI/CD pipelines & cloud deployment',
          'Frontend + backend system design walkthroughs & PR code reviews',
          '6 offline mock interviews + direct engineering team referrals',
        ],
        deliverable: 'Live Multi-Tenant AI SaaS Portfolio Defense',
      },
    ],
    faqs: [
      {
        question: 'Is this MERN or TypeScript/Next.js + PostgreSQL?',
        answer:
          'We teach modern industry TypeScript across React, Next.js, Node.js, and PostgreSQL (plus MongoDB concepts), because top product startups expect type-safe full-stack code and SQL mastery.',
      },
      {
        question: 'Do we build real AI features or just call ChatGPT?',
        answer:
          'You build production AI engineering patterns: streaming server routes, tool calling, pgvector RAG retrieval, and structured output validation.',
      },
      {
        question: 'How do offline code reviews work?',
        answer:
          'Mentors review your GitHub pull requests desk-side during lab hours, catching state bugs, N+1 queries, and security gaps immediately.',
      },
    ],
  },
  {
    id: 'java-dsa',
    code: 'Track 03',
    title: 'Java + Data Structures & Algorithms',
    shortTitle: 'Java + DSA',
    level: 'Beginner to SDE-Ready',
    rating: '4.8',
    reviewCount: '2,960',
    salaryRange: '₹10L – ₹20L LPA',
    tagline:
      'Crack product-company coding interviews through daily campus whiteboard dry-runs, 400+ curated problems, and Java backend engineering.',
    heroSummary:
      'Built for college students, freshers, and backend developers targeting tier-1 SDE coding rounds. Every algorithm is traced step-by-step on classroom whiteboards before you code it.',
    image: '/src/assets/images/marketian_course_java_1796889951697.jpg',
    imageAlt:
      'Instructor teaching Binary Search Trees, Graph nodes, and Java algorithms on a glass whiteboard at LearnMize',
    durationWeeks: 20,
    hoursTotal: 300,
    batchMode: '100% Offline Whiteboard Lab',
    nextCohortDate: 'Jan 15, 2027',
    seatsTotal: 25,
    seatsRemaining: 7,
    tuitionFeeInr: 38000,
    emiPerMonthInr: 3167,
    highlights: [
      'Master Core Java 21, JVM internals, OOP design & Collections',
      'Solve 400+ structured DSA problems across 18 core interview patterns',
      'Daily glass-whiteboard recursion, Tree, Graph & DP dry-runs',
      'Build RESTful Java Spring Boot services + 6 timed SDE mock rounds',
    ],
    targetRoles: ['Software Development Engineer (SDE)', 'Java Backend Developer', 'Associate Systems Engineer'],
    tools: ['Core Java 21', 'OOP & Collections', 'Trees & Graphs', 'Dynamic Programming', 'Spring Boot', 'Git'],
    whoShouldJoin: [
      'B.Tech / MCA / CS students preparing for campus and off-campus SDE placements',
      'Service-company or QA engineers aiming to switch into product-based companies',
      'Developers who freeze during live recursion, graph, or DP coding rounds',
    ],
    capstoneHighlight:
      'Complete 400+ verified campus coding challenges under timed test conditions and ship a concurrent Java Spring Boot backend API.',
    capstones: [
      {
        title: 'Concurrent Order Matching & Rate-Limiter Engine',
        description:
          'Thread-safe Java engine using priority queues, token-bucket algorithms, and concurrent collections benchmarked for throughput.',
        stack: ['Java 21', 'Concurrency', 'Heaps', 'JUnit 5'],
      },
      {
        title: 'Graph-Based Delivery Route Optimizer API',
        description:
          'Spring Boot microservice implementing Dijkstra/A* shortest-path routing and caching over real city graph datasets.',
        stack: ['Spring Boot', 'Graph Algorithms', 'REST API', 'PostgreSQL'],
      },
      {
        title: '400-Problem Verified DSA Mastery Portfolio',
        description:
          'Annotated GitHub repository of optimal time/space solutions reviewed by mentors across Arrays, Trees, Tries, Graphs, and DP.',
        stack: ['Java', 'Time/Space Analysis', 'Clean OOP', 'Unit Tests'],
      },
    ],
    modules: [
      {
        weekRange: 'Weeks 1–5',
        title: 'Core Java 21, Memory Model & Complexity',
        topics: [
          'JVM stack vs heap memory, OOP principles, interfaces & clean code',
          'Java Collections Framework, Streams API & custom comparators',
          'Big-O time/space complexity analysis & math foundations',
        ],
        deliverable: 'OOP Parking Lot & Library Low-Level Design Suite',
      },
      {
        weekRange: 'Weeks 6–11',
        title: 'Linear Data Structures, Recursion & Backtracking',
        topics: [
          'Arrays, two pointers, sliding window, prefix sums & binary search on answer',
          'Linked lists, monotonic stacks/queues & hash-map collision patterns',
          'Recursion call-stack tracing, subsets, permutations & backtracking',
        ],
        deliverable: '160 Timed Linear & Recursion Problems Solved on Campus',
      },
      {
        weekRange: 'Weeks 12–16',
        title: 'Trees, Graphs, Heaps & Dynamic Programming',
        topics: [
          'Binary trees, BSTs, AVL concepts, Tries & Priority Queues (Heaps)',
          'BFS, DFS, topological sort, Union-Find & Dijkstra shortest paths',
          'Memoization, tabulation, 1D/2D DP, LIS, LCS & Knapsack patterns',
        ],
        deliverable: '240 Advanced Tree/Graph/DP Problems + Weekly Contests',
      },
      {
        weekRange: 'Weeks 17–20',
        title: 'Spring Boot Backend & Live SDE Mock Rounds',
        topics: [
          'Spring Boot REST controllers, JPA persistence & exception handling',
          'Low-level object-oriented system design interviews',
          '6 offline whiteboard coding + behavioral mock interviews',
        ],
        deliverable: 'Spring Boot Microservice + Tier-1 Interview Readiness Sign-Off',
      },
    ],
    faqs: [
      {
        question: 'Why learn DSA in Java instead of C++ or Python?',
        answer:
          'Java combines clean OOP structure, strong Collections libraries, and massive enterprise backend demand (Spring Boot), making it the most versatile language for both DSA rounds and backend jobs.',
      },
      {
        question: 'What if I struggle with Recursion and Dynamic Programming?',
        answer:
          'We spend dedicated whiteboard sessions drawing every recursion tree and DP state table by hand in class before writing a single line of Java.',
      },
      {
        question: 'Are weekly coding tests conducted offline?',
        answer:
          'Yes. Every Saturday features a proctored 90-minute offline coding test followed by live solution walkthroughs.',
      },
    ],
  },
];

export const STUDENT_OUTCOMES: StudentOutcome[] = [
  {
    id: 'ananya',
    name: 'Ananya Deshmukh',
    previousBackground: 'B.Com Graduate · Operations Executive',
    placedRole: 'Data & Gen-AI Analyst',
    company: 'FinEdge Analytics',
    courseId: 'data-science-genai',
    courseLabel: 'Data Science + Gen AI',
    packageJump: '8.4 LPA · Placed in 9 weeks',
    quote:
      'Sitting in the LearnMize offline data lab forced consistency. My RAG SQL Copilot capstone got me shortlisted in the very first placement drive.',
  },
  {
    id: 'rohan',
    name: 'Rohan Kulkarni',
    previousBackground: 'Final Year ECE Student',
    placedRole: 'Full Stack AI Engineer',
    company: 'StackPulse Cloud',
    courseId: 'fullstack-genai',
    courseLabel: 'Full Stack + Gen AI',
    packageJump: '11.2 LPA · Placed before graduation',
    quote:
      'Having a senior engineer sit next to me and review my React state and PostgreSQL queries changed everything. We shipped real production AI apps.',
  },
  {
    id: 'meera',
    name: 'Meera Nair',
    previousBackground: 'Manual QA Tester (2 yrs exp)',
    placedRole: 'Software Engineer (Java)',
    company: 'Credence Systems',
    courseId: 'java-dsa',
    courseLabel: 'Java + DSA',
    packageJump: '12.5 LPA · 2.4x salary jump',
    quote:
      'Graphs and Dynamic Programming terrified me online. Doing whiteboard dry-runs with 20 peers and weekly offline contests made interviews feel routine.',
  },
  {
    id: 'vikram',
    name: 'Vikramjit Gill',
    previousBackground: 'Mechanical Engineer · 1 yr gap',
    placedRole: 'Associate Full Stack Developer',
    company: 'BuildGrid Labs',
    courseId: 'fullstack-genai',
    courseLabel: 'Full Stack + Gen AI',
    packageJump: '9.0 LPA · 3 competing offers',
    quote:
      'LearnMize ran our offline batch like a real engineering studio—daily standups, Git PR reviews, and 6 mock interviews closed every skill gap.',
  },
  {
    id: 'sneha',
    name: 'Sneha Chatterjee',
    previousBackground: 'MIS Reporting Analyst',
    placedRole: 'BI & ML Specialist',
    company: 'RetailIQ',
    courseId: 'data-science-genai',
    courseLabel: 'Data Science + Gen AI',
    packageJump: '10.6 LPA · 95% hike',
    quote:
      'Power BI paired with automated LLM reporting workflows made my portfolio stand out immediately during technical rounds.',
  },
  {
    id: 'karthik',
    name: 'Karthik Reddy',
    previousBackground: 'Support Engineer',
    placedRole: 'Backend Java SDE-1',
    company: 'PayRoute Tech',
    courseId: 'java-dsa',
    courseLabel: 'Java + DSA',
    packageJump: '13.0 LPA · Tier-1 product offer',
    quote:
      'Solved 410 problems on campus with structured feedback. Whenever I got stuck on a tree recursion bug, a mentor walked through the stack frame live.',
  },
];

export const LAB_TRACK_TABS: LabTabItem[] = [
  {
    id: 'data-ai',
    label: 'Data & Gen AI',
    cards: [
      {
        title: 'Python, SQL & Power BI Core Lab',
        subtitle: 'Turn raw enterprise tables into executive dashboards and clean analytical pipelines.',
        rating: '4.9',
        reviews: '2,140',
        levelLabel: 'Beginner · Offline Lab · Practical',
        bullets: [
          'Complex SQL window functions, joins & database modeling',
          'Pandas automation & statistical A/B experimentation',
          'Boardroom Power BI reports reviewed by analytics leads',
        ],
        courseId: 'data-science-genai',
      },
      {
        title: 'Applied RAG & SQL AI Agents',
        subtitle: 'Build reliable Retrieval-Augmented Generation workflows grounded in business data.',
        rating: '4.9',
        reviews: '1,280',
        levelLabel: 'Applied · Capstones · Portfolio',
        bullets: [
          'Vector embeddings, chunking & semantic retrieval pipelines',
          'Tool-calling Python agents with structured JSON validation',
          'Prompt evaluation harnesses & hallucination guardrails',
        ],
        courseId: 'data-science-genai',
      },
    ],
  },
  {
    id: 'fullstack',
    label: 'Full Stack & Agents',
    cards: [
      {
        title: 'TypeScript, React & Node.js Studio',
        subtitle: 'Build fast, accessible full-stack web applications backed by PostgreSQL.',
        rating: '4.9',
        reviews: '2,650',
        levelLabel: 'Production · Offline Studio · PR Reviews',
        bullets: [
          'Component architecture, React hooks & Tailwind UI systems',
          'REST APIs, Zod schemas, JWT/RBAC auth & Redis caching',
          'Automated tests, Docker containers & cloud CI/CD',
        ],
        courseId: 'fullstack-genai',
      },
      {
        title: 'Streaming AI Product Engineering',
        subtitle: 'Integrate real-time LLM copilots and pgvector search directly into web products.',
        rating: '4.8',
        reviews: '1,530',
        levelLabel: 'Mastery · Live Deployment · SaaS',
        bullets: [
          'Streaming AI SDK interfaces & multi-step tool execution',
          'PostgreSQL pgvector indexing & document Q&A engines',
          'Production rate limiting, cost telemetry & error recovery',
        ],
        courseId: 'fullstack-genai',
      },
    ],
  },
  {
    id: 'java-dsa',
    label: 'Java & DSA',
    cards: [
      {
        title: 'Java 21 & Core Problem Patterns',
        subtitle: 'Build rock-solid algorithmic intuition with daily whiteboard dry-runs.',
        rating: '4.8',
        reviews: '1,890',
        levelLabel: 'Foundation · Whiteboard · 200+ Problems',
        bullets: [
          'JVM memory internals, OOP principles & Collections mastery',
          'Sliding window, two pointers, binary search & hashing',
          'Recursion tree tracing & backtracking call-stack drills',
        ],
        courseId: 'java-dsa',
      },
      {
        title: 'Trees, Graphs, DP & Spring Boot',
        subtitle: 'Master advanced interview topics and ship Java REST microservices.',
        rating: '4.9',
        reviews: '1,070',
        levelLabel: 'SDE-Ready · Timed Contests · Mock Rounds',
        bullets: [
          'Binary trees, BSTs, heaps, tries & shortest-path graphs',
          '1D/2D Dynamic Programming state transition frameworks',
          'Spring Boot REST APIs + 6 offline mock coding interviews',
        ],
        courseId: 'java-dsa',
      },
    ],
  },
  {
    id: 'placements',
    label: 'Career & Mock Prep',
    cards: [
      {
        title: '6-Round Offline Mock Interview Sprint',
        subtitle: 'Simulate real product-company technical, system, and HR rounds on campus.',
        rating: '4.9',
        reviews: '3,110',
        levelLabel: 'All Tracks · 1-on-1 Feedback · Placement',
        bullets: [
          'Whiteboard coding & live debugging under interview pressure',
          'Capstone architecture defense with senior hiring engineers',
          'ATS resume rewrite, LinkedIn positioning & salary negotiation',
        ],
        courseId: 'fullstack-genai',
      },
      {
        title: 'Direct Hiring Partner Showcase',
        subtitle: 'Present your deployed work directly to 85+ partner engineering & analytics teams.',
        rating: '4.9',
        reviews: '2,490',
        levelLabel: 'All Tracks · Demo Day · Referrals',
        bullets: [
          'Curated recruiter referrals matched to your chosen track',
          'Weekly campus hiring drives & coding challenge shortlists',
          'Continuous placement support until you accept your offer',
        ],
        courseId: 'data-science-genai',
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'offline-only',
    question: 'Are all 3 LearnMize courses conducted 100% offline?',
    answer:
      'Yes. All three flagship tracks—Data Science & Analytics with Gen AI, Full Stack Web Development + Generative AI Mastery, and Java + DSA—run physically at our offline campuses with dedicated workstations, live whiteboard lectures, and in-room mentors.',
  },
  {
    id: 'placement-assistance',
    question: 'Do you provide placement assistance and mock interviews?',
    answer:
      'Yes. Every cohort includes 6 structured offline mock interviews, GitHub & capstone reviews, ATS resume building, and direct referrals to 85+ hiring partner companies until you secure an offer.',
  },
  {
    id: 'prior-experience',
    question: 'Do I need prior coding experience to enroll?',
    answer:
      'No prior professional coding experience is required. Each track starts with a structured foundation sprint so both fresh graduates and non-tech career switchers build fluency step-by-step.',
  },
  {
    id: 'which-track',
    question: 'How do I pick between Data Science + Gen AI, Full Stack + Gen AI, and Java + DSA?',
    answer:
      'Choose Data Science + Gen AI for analytics, SQL, ML, and LLM data workflows; choose Full Stack + Gen AI to build end-to-end web products and AI apps; choose Java + DSA to crack product-company SDE coding rounds. Book a free demo session and our academic counselors will help you decide.',
  },
  {
    id: 'emi-plans',
    question: 'Do you offer zero-cost EMI or installment plans?',
    answer:
      'Yes. Zero-cost monthly EMI plans start at ₹3,167/month across 6, 9, or 12-month tenures with a ₹4,000 early campus-visit scholarship applied.',
  },
];

export const HERO_TECH_IMAGE = {
  src: '/src/assets/images/marketian_tech_hero_1796889951474.jpg',
  alt: 'LearnMize offline software engineering and generative AI workstation showing system architecture and code metrics',
};

export interface QuizOption {
  id: string;
  prompt: string;
  courseId: CourseId;
  matchHeadline: string;
  matchReason: string;
}

export const QUIZ_OPTIONS: QuizOption[] = [
  {
    id: 'quiz-data',
    prompt: 'I like uncovering patterns in SQL & building Gen AI data copilots.',
    courseId: 'data-science-genai',
    matchHeadline: 'Data Science & Analytics with Gen AI',
    matchReason:
      'You belong in the offline Data & AI Lab. Master Python, SQL, Power BI, XGBoost, and RAG SQL agents over 24 structured classroom weeks.',
  },
  {
    id: 'quiz-fullstack',
    prompt: 'I want to build full-stack web apps powered by live AI workflows.',
    courseId: 'fullstack-genai',
    matchHeadline: 'Full Stack Web Development + Generative AI Mastery',
    matchReason:
      'Built for builders. Spend 28 weeks shipping TypeScript, React, Next.js, Node.js, PostgreSQL, and pgvector AI SaaS apps with daily code reviews.',
  },
  {
    id: 'quiz-java',
    prompt: 'I want to crack product-company SDE coding & DSA interviews.',
    courseId: 'java-dsa',
    matchHeadline: 'Java + Data Structures & Algorithms',
    matchReason:
      'Pure algorithmic mastery. Trace trees, graphs, recursion, and dynamic programming on classroom whiteboards and solve 400+ verified SDE problems.',
  },
  {
    id: 'quiz-beginner',
    prompt: 'Total beginner from non-tech. Which path ramps me up fastest?',
    courseId: 'data-science-genai',
    matchHeadline: 'Data Science & Analytics with Gen AI',
    matchReason:
      'Zero coding prerequisites required. Weeks 1–6 start from visual SQL and clean Python fundamentals with 1-on-1 desk-side mentor help.',
  },
];

export interface AiTerminalScenario {
  id: string;
  label: string;
  command: string;
  outputLines: string[];
  courseId: CourseId;
}

export const AI_TERMINAL_SCENARIOS: AiTerminalScenario[] = [
  {
    id: 'rag-sql',
    label: 'RAG SQL Copilot',
    command: 'learnmize-lab --track data-genai "Compare Q4 retention by city"',
    outputLines: [
      '[schema-grounding] Verified 4 Postgres tables (cohorts, fees, placements, cities)',
      '[sql-generated] SELECT city, ROUND(AVG(retention_pct), 1) FROM cohorts GROUP BY 1;',
      '[eval-check] Citation accuracy: 99.4% · Zero hallucinated joins · Exported Power BI view',
    ],
    courseId: 'data-science-genai',
  },
  {
    id: 'ai-agents',
    label: 'Streaming AI Agents',
    command: 'npm run deploy:agent -- --pgvector --stream-tools',
    outputLines: [
      '[nextjs-edge] Streaming structured JSON response over SSE (latency: 142ms)',
      '[pgvector-rag] Retrieved top 5 semantic chunks from 1,240 technical docs',
      '[zod-guardrail] Output schema validated · Integration test suite: 24/24 passed',
    ],
    courseId: 'fullstack-genai',
  },
  {
    id: 'java-spring',
    label: 'Java + Spring Boot',
    command: 'mvn test -Dtest=GraphRouteOptimizerTest',
    outputLines: [
      '[dijkstra-engine] Shortest path computed across 12,500 weighted nodes in 18ms',
      '[concurrency] Token-bucket rate limiter verified at 5,000 req/s (0 race conditions)',
      '[sde-review] Time Complexity: O((V + E) log V) · Whiteboard sign-off complete',
    ],
    courseId: 'java-dsa',
  },
];

export interface MentorCard {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  superpower: string;
  accentBg: string;
}

export const MENTOR_CARDS: MentorCard[] = [
  {
    id: 'vikramaditya',
    name: 'Vikramaditya Rao',
    role: 'Lead Data & Gen AI Faculty · 9 yrs exp',
    specialty: 'Python, Predictive ML & RAG Pipelines',
    bio: 'Former Principal Data Scientist who led enterprise analytics and LLM retrieval teams before co-designing LearnMize’s offline Data Science lab.',
    superpower: 'Turns messy 50-table SQL schemas and RAG architecture into crystal-clear whiteboard intuition.',
    accentBg: 'bg-[#E3EEFF]',
  },
  {
    id: 'nandini',
    name: 'Nandini Kulkarni',
    role: 'Principal Full Stack Architect · 8 yrs exp',
    specialty: 'TypeScript, React, Node.js & AI Apps',
    bio: 'Ex-Senior Product Engineer across fintech SaaS platforms. Conducts daily desk-side PR reviews and live debugging sessions for Full Stack batches.',
    superpower: 'Spots React state race conditions and slow PostgreSQL queries in under 30 seconds.',
    accentBg: 'bg-[#FFE8DB]',
  },
  {
    id: 'raghavendra',
    name: 'Raghavendra Joshi',
    role: 'Staff DSA & Java Mentor · 10 yrs exp',
    specialty: 'Java 21, Algorithms & Spring Boot',
    bio: 'Has coached 3,800+ engineers into tier-1 SDE roles through hand-drawn recursion trees, graph dry-runs, and timed Saturday coding contests.',
    superpower: 'Makes Dynamic Programming state transitions click on a glass whiteboard in one class.',
    accentBg: 'bg-[#EFEAFF]',
  },
];

export const ROADMAP_LEVELS = [
  {
    level: 'Level 1',
    step: '1',
    title: 'Attend Free Offline Demo',
    description: 'Visit our Bengaluru, Bhopal, or Indore center for a live trial class and career roadmap check.',
  },
  {
    level: 'Level 2',
    step: '2',
    title: 'Build Rock-Solid Core',
    description: 'Master Python/SQL, TypeScript/React, or Java 21 OOP in small 25-seat classrooms.',
  },
  {
    level: 'Level 3',
    step: '3',
    title: 'Ship 3 Real Capstones',
    description: 'Build production Gen AI copilots, full-stack SaaS products, or concurrent Java services.',
  },
  {
    level: 'Level 4',
    step: '4',
    title: '6 Offline Mock Rounds',
    description: 'Pass whiteboard DSA rounds, system architecture defense, and technical mock interviews.',
  },
  {
    level: 'Boss Level',
    step: '★',
    title: 'Land Your Tech Offer',
    description: 'Interview with 85+ hiring partner teams through direct campus referrals until placed.',
  },
];


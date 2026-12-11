export interface DsaOverviewItem {
  id: string;
  question: string;
  summary: string;
  keyTakeaways: string[];
}

export interface DsaHighlight {
  number: string;
  title: string;
  description: string;
  metric: string;
  bgClass: string;
}

export interface DsaCurriculumModule {
  id: string;
  code: string;
  weekRange: string;
  hoursLabel: string;
  title: string;
  overview: string;
  learningPoints: {
    step: string;
    heading: string;
    detail: string;
  }[];
  deliverable: string;
  tools: string[];
}

export interface DsaTrackPath {
  id: 'beginner' | 'intermediate' | 'sde-switch';
  label: string;
  durationBadge: string;
  audience: string;
  problemTarget: string;
  modules: DsaCurriculumModule[];
}

export interface DsaProjectCategory {
  id: 'engines' | 'backend' | 'portfolio';
  label: string;
  headline: string;
  summary: string;
  projects: {
    code: string;
    title: string;
    complexityGuarantee: string;
    description: string;
    architectureSteps: string[];
    stack: string[];
  }[];
}

export interface JavaMentorProfile {
  id: string;
  name: string;
  title: string;
  experience: string;
  focus: string;
  bio: string;
  whiteboardNote: string;
  bgClass: string;
}

export const JAVA_DSA_OVERVIEW_ITEMS: DsaOverviewItem[] = [
  {
    id: 'why-java-dsa',
    question: 'Why learn Data Structures & Algorithms in Java 21?',
    summary:
      'Product engineering teams test two things in coding interviews: how cleanly you model state under strict time/space bounds, and whether your code scales in real enterprise services. Java pairs strict OOP discipline and a battle-tested Collections library with direct Spring Boot backend demand.',
    keyTakeaways: [
      'Write type-safe solutions using Generics, Streams, Comparators, and Concurrent collections.',
      'Master memory layouts—stack frames, heap allocations, and garbage collection impact.',
      'Transition seamlessly from 45-minute DSA rounds straight into Java backend microservices.',
    ],
  },
  {
    id: 'structures-covered',
    question: 'Which linear, tree, graph, and DP patterns are covered?',
    summary:
      'Instead of memorizing random 800-problem sheets, we drill 18 repeatable algorithmic patterns across 400+ curated problems—so you recognize the underlying invariant inside unfamiliar interview questions.',
    keyTakeaways: [
      'Linear & Searching: Sliding Window, Two Pointers, Binary Search on Answer, Monotonic Stacks.',
      'Hierarchical: Binary Trees, BSTs, AVL balancing intuition, Heaps, Segment Trees & Tries.',
      'Graphs & Optimization: BFS/DFS, Topological Sort, Union-Find, Dijkstra, 1D/2D & Bitmask DP.',
    ],
  },
  {
    id: 'offline-advantage',
    question: 'How does LearnMize’s offline whiteboard lab differ from video courses?',
    summary:
      'Watching a 20-minute recursion video feels easy until a live interviewer asks you to trace base cases on a blank editor. In our 25-seat classrooms, instructors make you draw call stacks, dry-run edge cases, and explain Big-O complexity out loud before opening your IDE.',
    keyTakeaways: [
      'Desk-side mentor intervention the moment you stall on a recursive invariant or pointer bug.',
      'Every Saturday features a proctored 90-minute offline coding test with live debrief.',
      '6 simulated SDE interviews evaluating communication, edge-case testing, and clean Java.',
    ],
  },
];

export const JAVA_COMPLEXITY_BENCHMARKS = [
  { pattern: 'HashMap & Two-Pointer Scan', time: 'O(N)', space: 'O(N) / O(1)', useCase: 'Subarray & Frequency Queries' },
  { pattern: 'Binary Search on Answer', time: 'O(N log R)', space: 'O(1)', useCase: 'Capacity & Allocation Optimization' },
  { pattern: 'Dijkstra + PriorityQueue', time: 'O((V+E) log V)', space: 'O(V)', useCase: 'Weighted Shortest Path Routing' },
  { pattern: 'Tabulated 2D DP', time: 'O(N × M)', space: 'O(M) Optimized', useCase: 'Knapsack, Edit Distance & Scheduling' },
];

export const JAVA_DSA_HIGHLIGHTS: DsaHighlight[] = [
  {
    number: '01',
    title: 'Glass-Whiteboard Dry Runs',
    description:
      'Every recursion tree, pointer swap, and DP table is hand-traced in our offline classroom before you type a single line of Java.',
    metric: '100% Live Classroom',
    bgClass: 'bg-[#E3EEFF]',
  },
  {
    number: '02',
    title: '400+ Pattern-Based Problems',
    description:
      'Curated problem ladder organized across 18 core interview patterns with mentor-verified optimal time and space solutions.',
    metric: '18 Core Patterns',
    bgClass: 'bg-[#FFE8DB]',
  },
  {
    number: '03',
    title: 'Saturday Timed Contests',
    description:
      'Weekly 90-minute proctored offline coding sprints build exam speed, debug poise, and clean edge-case discipline.',
    metric: '20 Weekly Contests',
    bgClass: 'bg-[#EFEAFF]',
  },
  {
    number: '04',
    title: 'Java 21 & Collections Depth',
    description:
      'Go beyond syntax—understand JVM stack vs heap behavior, HashMap internals, Comparable vs Comparator, and concurrency.',
    metric: 'Modern Java 21',
    bgClass: 'bg-[#EAFFBF]',
  },
  {
    number: '05',
    title: 'Spring Boot & LLD Bridge',
    description:
      'Translate algorithmic speed into object-oriented Low-Level Design (Parking Lot, Rate Limiter) and RESTful Spring Boot APIs.',
    metric: 'Backend Ready',
    bgClass: 'bg-[#E3EEFF]',
  },
  {
    number: '06',
    title: '6 Tier-1 SDE Mock Rounds',
    description:
      'Face six realistic 45-minute technical & whiteboard evaluations scored on problem framing, complexity math, and code clarity.',
    metric: 'Max 25 Seats/Batch',
    bgClass: 'bg-[#FFE8DB]',
  },
];

export const JAVA_DSA_TRACKS: DsaTrackPath[] = [
  {
    id: 'beginner',
    label: 'Beginner Track',
    durationBadge: '20 Weeks · 300 Hrs Live',
    audience: 'Ideal for students & graduates starting from core Java loops, OOP, and fundamental problem solving.',
    problemTarget: '400+ Problems Solved',
    modules: [
      {
        id: 'beg-m1',
        code: 'Module 01',
        weekRange: 'Weeks 1–5',
        hoursLabel: '75 Hours Live Lab',
        title: 'Core Java 21, JVM Memory & Complexity Math',
        overview:
          'Build rock-solid Java fluency from variables and control flow to clean OOP design, JVM stack/heap tracing, and asymptotic Big-O analysis.',
        learningPoints: [
          {
            step: '01',
            heading: 'Java 21 OOP & Memory Model',
            detail: 'Classes, interfaces, polymorphism, pass-by-value references, stack frames vs heap objects.',
          },
          {
            step: '02',
            heading: 'Collections & Custom Comparators',
            detail: 'ArrayList, HashMap, HashSet, TreeMap internals, lambda sorting, and Streams basics.',
          },
          {
            step: '03',
            heading: 'Big-O Time & Space Proofs',
            detail: 'Analyze nested loops, recursive recurrence trees, and memory ceilings before coding.',
          },
        ],
        deliverable: 'OOP Parking Lot & Library Low-Level Design Suite in Java 21',
        tools: ['Java 21', 'IntelliJ IDEA', 'JUnit 5', 'Collections API'],
      },
      {
        id: 'beg-m2',
        code: 'Module 02',
        weekRange: 'Weeks 6–11',
        hoursLabel: '90 Hours Live Lab',
        title: 'Arrays, Linked Lists, Stacks & Recursion',
        overview:
          'Internalize sliding windows, binary search on answer, monotonic stacks, and recursive call-stack diagrams on campus whiteboards.',
        learningPoints: [
          {
            step: '01',
            heading: 'Two Pointers & Sliding Window',
            detail: 'Subarray sum invariants, prefix sums, Kadane variants, and frequency-map windows.',
          },
          {
            step: '02',
            heading: 'Binary Search & Monotonic Queues',
            detail: 'Search space reduction on rotated arrays, allocation bounds, and next-greater elements.',
          },
          {
            step: '03',
            heading: 'Recursion Trees & Backtracking',
            detail: 'Subsets, permutations, N-Queens pruning, and visual call-stack unrolling.',
          },
        ],
        deliverable: '160 Timed Linear & Backtracking Problems Verified in Class',
        tools: ['Sliding Window', 'Binary Search', 'Monotonic Stack', 'Backtracking'],
      },
      {
        id: 'beg-m3',
        code: 'Module 03',
        weekRange: 'Weeks 12–16',
        hoursLabel: '75 Hours Live Lab',
        title: 'Trees, Graphs, Heaps & Dynamic Programming',
        overview:
          'Master the exact data structures that decide tier-1 SDE rounds—hierarchical traversals, weighted shortest paths, and DP state transitions.',
        learningPoints: [
          {
            step: '01',
            heading: 'Binary Trees, BSTs, Tries & Heaps',
            detail: 'LCA, diameter, top-K priority queues, prefix tries, and balanced tree properties.',
          },
          {
            step: '02',
            heading: 'Graph Traversals & Shortest Paths',
            detail: 'BFS/DFS grids, Kahn topological sort, Disjoint Set Union (DSU), and Dijkstra.',
          },
          {
            step: '03',
            heading: 'Memoization & Tabulated DP',
            detail: 'Break down 1D/2D DP states across Knapsack, LIS, LCS, and grid path problems.',
          },
        ],
        deliverable: '240 Tree, Graph & DP Problems + Proctored Weekly Contests',
        tools: ['BST & Tries', 'PriorityQueue', 'Union-Find', '2D Dynamic Programming'],
      },
      {
        id: 'beg-m4',
        code: 'Module 04',
        weekRange: 'Weeks 17–20',
        hoursLabel: '60 Hours Live Lab',
        title: 'Spring Boot Backend & 6 SDE Mock Rounds',
        overview:
          'Pair your algorithmic depth with a live Java backend microservice and pass six realistic campus whiteboard & coding interviews.',
        learningPoints: [
          {
            step: '01',
            heading: 'Spring Boot REST & JPA',
            detail: 'Layered controller-service-repository architecture, PostgreSQL persistence, and validation.',
          },
          {
            step: '02',
            heading: 'Concurrency & Low-Level Design',
            detail: 'Thread-safe rate limiters, ExecutorService pools, and clean SOLID refactoring.',
          },
          {
            step: '03',
            heading: '6 Live SDE Mock Interviews',
            detail: 'Timed 45-minute offline coding + resume deep dives with rubric scorecards.',
          },
        ],
        deliverable: 'Graph Delivery Route Optimizer API + SDE Readiness Sign-Off',
        tools: ['Spring Boot', 'PostgreSQL', 'SOLID Design', 'Mock Interviews'],
      },
    ],
  },
  {
    id: 'intermediate',
    label: 'Intermediate Track',
    durationBadge: '16 Weeks · 240 Hrs Live',
    audience: 'For learners comfortable with basic Java syntax & arrays who want rapid mastery over Trees, Graphs, DP, and LLD.',
    problemTarget: '350+ Medium/Hard Problems',
    modules: [
      {
        id: 'int-m1',
        code: 'Module 01',
        weekRange: 'Weeks 1–4',
        hoursLabel: '60 Hours Live Lab',
        title: 'Complexity Refresh, Sliding Window & Binary Search',
        overview:
          'Audit and sharpen your linear problem speed with hard two-pointer invariants, monotonic deques, and monotonic answer-space binary search.',
        learningPoints: [
          {
            step: '01',
            heading: 'Answer-Space Optimization',
            detail: 'Solve aggressive cows, painter partition, and latency-bound binary search challenges.',
          },
          {
            step: '02',
            heading: 'Stacks, Heaps & Interval Sweeps',
            detail: 'Merge intervals, median data streams, and histogram area optimization.',
          },
          {
            step: '03',
            heading: 'Hashing & Bit Manipulation',
            detail: 'Subarray XOR invariants, bitmask subsets, and constant-time LRU Cache design.',
          },
        ],
        deliverable: 'LRU Cache & Sliding-Window Benchmark Suite (110 Problems)',
        tools: ['Java Collections', 'Monotonic Deque', 'LRU Design', 'Bitmasks'],
      },
      {
        id: 'int-m2',
        code: 'Module 02',
        weekRange: 'Weeks 5–9',
        hoursLabel: '75 Hours Live Lab',
        title: 'Advanced Recursion, Trees & Segment Structures',
        overview:
          'Conquer complex hierarchical problems—tree serialization, parent pointers, prefix autocomplete tries, and range-query trees.',
        learningPoints: [
          {
            step: '01',
            heading: 'Tree State Propagation',
            detail: 'Path sums, camera placement, Morris traversal, and subtree DP return objects.',
          },
          {
            step: '02',
            heading: 'Tries & String Matching',
            detail: 'Word search II backtracking with tries, KMP prefix tables, and rolling hashes.',
          },
          {
            step: '03',
            heading: 'Heaps & Balanced Scheduling',
            detail: 'Task schedulers, K-way merge engines, and offline event sweep lines.',
          },
        ],
        deliverable: 'Trie Autocomplete Engine & 120 Tree/Recursion Challenges',
        tools: ['Binary Trees', 'Prefix Tries', 'KMP / Hashing', 'Sweep Line'],
      },
      {
        id: 'int-m3',
        code: 'Module 03',
        weekRange: 'Weeks 10–13',
        hoursLabel: '60 Hours Live Lab',
        title: 'Graphs, Network Flows & Dynamic Programming',
        overview:
          'Tackle the highest-weight interview rounds with multi-source BFS, cycle detection, Bellman-Ford, and multi-dimensional DP.',
        learningPoints: [
          {
            step: '01',
            heading: 'Shortest Paths & MST',
            detail: 'Dijkstra, Bellman-Ford negative cycles, Kruskal + DSU path compression.',
          },
          {
            step: '02',
            heading: 'DP State Design Mastery',
            detail: 'Top-down memoization to space-compressed bottom-up grids and stock-trading DP.',
          },
          {
            step: '03',
            heading: 'Bitmask & Tree DP Patterns',
            detail: 'Traveling salesperson subsets and independent set tree optimizations.',
          },
        ],
        deliverable: '120 Medium-Hard Graph & DP Contests Graded On-Campus',
        tools: ['Dijkstra / MST', 'Union-Find', '2D & State DP', 'Graph Modeling'],
      },
      {
        id: 'int-m4',
        code: 'Module 04',
        weekRange: 'Weeks 14–16',
        hoursLabel: '45 Hours Live Lab',
        title: 'Concurrency, LLD & Product SDE Hiring Sprints',
        overview:
          'Pair DSA mastery with multithreaded Java Low-Level Design and intensive campus hiring referrals.',
        learningPoints: [
          {
            step: '01',
            heading: 'Multithreaded Java Engine',
            detail: 'Locks, ReentrantLock, Atomic variables, and producer-consumer queues.',
          },
          {
            step: '02',
            heading: 'Machine Coding & LLD',
            detail: '90-minute machine coding rounds: Splitwise, Elevator Scheduler, Rate Limiter.',
          },
          {
            step: '03',
            heading: 'Direct Product Mock Loops',
            detail: '6 back-to-back SDE-1/SDE-2 mock interviews with partner engineers.',
          },
        ],
        deliverable: 'Concurrent Order Matching Engine + Hiring Demo Defense',
        tools: ['Java Concurrency', 'LLD Patterns', 'Spring Boot', 'Mock Loops'],
      },
    ],
  },
  {
    id: 'sde-switch',
    label: 'SDE-Switch Track',
    durationBadge: '12 Weeks · Intensive',
    audience: 'Built for working developers (1–4 yrs experience) switching from service/QA teams to Tier-1 product companies.',
    problemTarget: '260+ High-Yield Product Problems',
    modules: [
      {
        id: 'sw-m1',
        code: 'Module 01',
        weekRange: 'Weeks 1–3',
        hoursLabel: '45 Hours Evening/Weekend',
        title: 'High-Frequency Arrays, Windows & Stack Patterns',
        overview:
          'Fast-track high-signal linear problems commonly asked in screening and first technical rounds at product startups.',
        learningPoints: [
          {
            step: '01',
            heading: 'Screening-Round Speed Drills',
            detail: 'Solve 2 medium problems cleanly in 45 minutes with zero off-by-one errors.',
          },
          {
            step: '02',
            heading: 'LRU/LFU Cache & Custom Structures',
            detail: 'Design O(1) linked-hashmap structures and thread-safe caches.',
          },
          {
            step: '03',
            heading: 'Interval & Heap Algorithms',
            detail: 'Meeting rooms, CPU task schedulers, and streaming percentile trackers.',
          },
        ],
        deliverable: 'Timed Screening Assessment Score ≥ 85%',
        tools: ['Java 21', 'O(1) Structures', 'Concurrency Basics', 'Timed Drills'],
      },
      {
        id: 'sw-m2',
        code: 'Module 02',
        weekRange: 'Weeks 4–7',
        hoursLabel: '60 Hours Evening/Weekend',
        title: 'Trees, Graphs & Dynamic Programming Deep Dive',
        overview:
          'Eliminate gaps in non-linear structures and DP by writing state recurrence equations cleanly on classroom boards.',
        learningPoints: [
          {
            step: '01',
            heading: 'Recursive Tree & Graph Invariants',
            detail: 'Shortest bridges, alien dictionary topological ordering, and weighted routing.',
          },
          {
            step: '02',
            heading: 'Practical DP Frameworks',
            detail: 'Coin change, partition subset, word break, and stock cooldown states.',
          },
          {
            step: '03',
            heading: 'Live Dry-Run Articulation',
            detail: 'Practice narrating complexity trade-offs cleanly while coding under observation.',
          },
        ],
        deliverable: '140 Curated Product-Company Tree/Graph/DP Problems',
        tools: ['Graphs & DSU', 'DP Frameworks', 'Trie Search', 'Whiteboard Narration'],
      },
      {
        id: 'sw-m3',
        code: 'Module 03',
        weekRange: 'Weeks 8–10',
        hoursLabel: '45 Hours Evening/Weekend',
        title: 'Low-Level Design, Spring Boot & Concurrency',
        overview:
          'Stand out in SDE-1/SDE-2 interviews where strong object-oriented machine coding and Spring Boot fluency seal offers.',
        learningPoints: [
          {
            step: '01',
            heading: 'Clean SOLID Machine Coding',
            detail: 'Design extensible Parking Lot, Notification Router, and In-Memory Search.',
          },
          {
            step: '02',
            heading: 'Concurrency & Thread Pools',
            detail: 'Deadlock avoidance, CompletableFuture async pipelines, and rate limiters.',
          },
          {
            step: '03',
            heading: 'Spring Boot Microservice Hardening',
            detail: 'Transactional boundaries, connection pooling, and exception hierarchies.',
          },
        ],
        deliverable: 'Multithreaded Rate-Limiter + Spring Boot Service Review',
        tools: ['LLD / SOLID', 'Spring Boot', 'CompletableFuture', 'PostgreSQL'],
      },
      {
        id: 'sw-m4',
        code: 'Module 04',
        weekRange: 'Weeks 11–12',
        hoursLabel: '30 Hours Mock Sprints',
        title: 'Mock Loops, Resume Repositioning & Referrals',
        overview:
          'Re-frame QA/service experience into production engineering stories and complete 6 product-company mock loops.',
        learningPoints: [
          {
            step: '01',
            heading: '6 Simulated Product Interviews',
            detail: 'DSA + Machine Coding + System fundamentals scored with concrete feedback.',
          },
          {
            step: '02',
            heading: 'Resume & Impact Rewrite',
            detail: 'Quantify latency, reliability, and backend engineering ownership cleanly.',
          },
          {
            step: '03',
            heading: 'Direct Referral Drives',
            detail: 'Shortlisted introductions to LearnMize hiring partner engineering teams.',
          },
        ],
        deliverable: '6 Verified Mock Scorecards + Referral Portfolio',
        tools: ['Mock Interviews', 'ATS Resume', 'Hiring Referrals'],
      },
    ],
  },
];

export const JAVA_DSA_PROJECT_TABS: DsaProjectCategory[] = [
  {
    id: 'engines',
    label: 'Algorithmic Engines',
    headline: 'Core Data Structures Applied to High-Throughput Engines',
    summary:
      'Go past textbook exercises—implement concurrency-safe queues, priority matching, and O(1) rate limiting in pure Java 21.',
    projects: [
      {
        code: 'Build 01',
        title: 'Concurrent Order Matching & Rate-Limiter Engine',
        complexityGuarantee: 'O(log N) Order Insert · O(1) Token Check',
        description:
          'A thread-safe Java matching core utilizing min/max PriorityQueues for price-time priority bids paired with a sliding-window token-bucket rate limiter.',
        architectureSteps: [
          'Lock-striped order book separating buy/sell heaps for parallel throughput.',
          'Sliding-window log rate limiter validated under 5,000 req/s JUnit stress tests.',
          'Zero race conditions verified via CompletableFuture concurrency harness.',
        ],
        stack: ['Java 21', 'PriorityQueue', 'ReentrantLock', 'JUnit 5'],
      },
      {
        code: 'Build 02',
        title: 'Trie-Backed Instant Code & Symbol Autocomplete',
        complexityGuarantee: 'O(L) Prefix Lookup · Top-K Ranking',
        description:
          'Compressed prefix Trie supporting weighted frequency suggestions, fuzzy edit-distance fallback, and sub-millisecond in-memory queries.',
        architectureSteps: [
          'Compressed radix nodes reducing heap footprint by 58% on 100k tokens.',
          'Min-heap top-5 ranking cached directly inside high-traffic prefix nodes.',
        ],
        stack: ['Prefix Tries', 'Min-Heaps', 'Memory Profiling', 'Java Streams'],
      },
    ],
  },
  {
    id: 'backend',
    label: 'Spring Boot Backend',
    headline: 'Production Java Microservices Powered by Graph Algorithms',
    summary:
      'Connect your algorithmic skill directly to what backend recruiters hire for: clean Spring Boot APIs, PostgreSQL schemas, and graph routing.',
    projects: [
      {
        code: 'Build 03',
        title: 'Graph-Based Delivery Route Optimizer API',
        complexityGuarantee: 'O((V + E) log V) · < 20ms Route Calc',
        description:
          'RESTful Spring Boot microservice modeling city hubs as weighted directed graphs to compute optimal multi-stop courier routes.',
        architectureSteps: [
          'Dijkstra & A* heuristic solver benchmarked across 12,500 road graph intersections.',
          'PostgreSQL persistence for hub topology + LRU route cache layer.',
          'Clean controller-service separation with global exception handling.',
        ],
        stack: ['Spring Boot', 'Dijkstra / A*', 'PostgreSQL', 'REST API'],
      },
      {
        code: 'Build 04',
        title: 'Multi-Tenant Split-Expense Settlement Ledger',
        complexityGuarantee: 'Greedy Min-Heap Debt Simplification',
        description:
          'Machine-coding & Spring Boot ledger that minimizes group settlement transactions using net-balance max/min heaps.',
        architectureSteps: [
          'Reduces N*(N-1) group transfers down to minimal k settlements cleanly.',
          'Idempotent transaction endpoints with optimistic concurrency locks.',
        ],
        stack: ['Spring Data JPA', 'Greedy Heaps', 'SOLID LLD', 'PostgreSQL'],
      },
    ],
  },
  {
    id: 'portfolio',
    label: 'DSA Mastery Portfolio',
    headline: '400+ Pattern-Tagged Solutions & Proctored Test Record',
    summary:
      'Graduate with a mentor-audited problem repository and weekly contest scorecard that proves algorithmic readiness immediately.',
    projects: [
      {
        code: 'Build 05',
        title: '400-Problem Annotated Java Pattern Vault',
        complexityGuarantee: '18 Core Patterns · 100% Complexity Notes',
        description:
          'Structured GitHub repository grouping every solved Arrays, Trees, Graphs, and DP challenge with brute-force vs optimal time/space notes.',
        architectureSteps: [
          'Every problem includes invariant comment blocks and clean JUnit edge-case assertions.',
          'Reviewed line-by-line by faculty during Friday campus desk-side audits.',
        ],
        stack: ['Java 21', '18 Patterns', 'Time/Space Analysis', 'Git'],
      },
      {
        code: 'Build 06',
        title: '20 Proctored Campus Contest Scorecards',
        complexityGuarantee: '90-Min Timed Sprints · Editorial Walkthroughs',
        description:
          'Verified history of Saturday offline timed coding contests plus 6 formal Tier-1 mock interview evaluations.',
        architectureSteps: [
          'Tracks speed progression from easy warmups to timed 2-medium + 1-hard rounds.',
          'Direct readiness sign-off used to trigger hiring partner referrals.',
        ],
        stack: ['Timed Contests', 'Whiteboard Dry-Runs', 'Mock Rounds'],
      },
    ],
  },
];

export const JAVA_DSA_MENTORS: JavaMentorProfile[] = [
  {
    id: 'raghavendra',
    name: 'Raghavendra Joshi',
    title: 'Staff DSA & Java Mentor',
    experience: '10 yrs experience · Coached 3,800+ engineers',
    focus: 'Recursion Trees, Dynamic Programming & Low-Level Design',
    bio: 'Former backend architect who built low-latency payment ledgers before leading LearnMize’s offline Java + DSA curriculum across Bengaluru and Indore.',
    whiteboardNote:
      'If you can trace the base case and state transition clearly on a whiteboard, coding the Java solution takes 10 minutes.',
    bgClass: 'bg-[#E3EEFF]',
  },
  {
    id: 'siddharth',
    name: 'Siddharth Kulkarni',
    title: 'Principal Java & Spring Boot Faculty',
    experience: '8 yrs experience · Ex-FinTech Backend Lead',
    focus: 'Graph Algorithms, Java Concurrency & Spring Boot',
    bio: 'Conducts Saturday proctored contest debriefs and 1-on-1 machine-coding reviews, bridging algorithmic prep with real backend hiring bars.',
    whiteboardNote:
      'Interviewers remember how calmly you verify edge cases and explain memory trade-offs—not how fast you type boilerplate.',
    bgClass: 'bg-[#EFEAFF]',
  },
];

require('dotenv').config();
const { connectDB } = require('../config/db');
const { Branch } = require('../models/Branch');
const { Subject } = require('../models/Subject');
const { ExamScore } = require('../models/ExamScore');
const { Attendance } = require('../models/Attendance');
const { Notice } = require('../models/Notice');

const BRANCHES = [
  {
    code: 'CSE',
    name: 'Computer Science',
    shortName: 'B.Tech CSE',
    hod: 'Dr. Pankaj Sharma',
    totalSeats: 240,
    description: 'Computer Science & Engineering — Algorithms, OS, DBMS, Cloud & AI.',
  },
  {
    code: 'IT',
    name: 'Information Technology',
    shortName: 'B.Tech IT',
    hod: 'Dr. Ritu Gupta',
    totalSeats: 180,
    description: 'Information Technology — Full-Stack Web, Networking, and Data Systems.',
  },
  {
    code: 'ECE',
    name: 'Electronics',
    shortName: 'B.Tech ECE',
    hod: 'Dr. Vivek Malhotra',
    totalSeats: 120,
    description: 'Electronics & Communication — VLSI, Embedded Systems & SPICE Modeling.',
  },
  {
    code: 'ME',
    name: 'Mechanical',
    shortName: 'B.Tech ME',
    hod: 'Dr. S. K. Singh',
    totalSeats: 120,
    description: 'Mechanical Engineering — CAD/CAM, Robotics, and Thermal Systems.',
  },
  {
    code: 'CE',
    name: 'Civil',
    shortName: 'B.Tech CE',
    hod: 'Dr. Anjali Mishra',
    totalSeats: 60,
    description: 'Civil Engineering — Structural Design, Surveying, and Smart Infrastructure.',
  },
  {
    code: 'BBA',
    name: 'Business Administration',
    shortName: 'BBA',
    hod: 'Dr. Meenakshi Verma',
    totalSeats: 120,
    description: 'Business Administration — Management, FinTech, and Business Analytics.',
  },
];

const SUBJECTS = [
  {
    code: '25CS301',
    name: 'Object Oriented Programming Paradigm',
    branch: 'Computer Science',
    semester: 3,
    credits: 3,
    ltp: '3-0-0',
    category: 'Academic Curriculum Core',
    objectives: [
      'Build strong understanding of OOP principles.',
      'Apply OOP concepts to real-world problems.',
      'Develop modular, reusable and maintainable code.',
      'Bridge theory with modern programming practices.',
      'Implement generic programming in problem solving.',
    ],
    units: [
      {
        unitNumber: 1,
        title: 'Unit 1 – Introduction & C++ Foundations',
        hours: 8,
        topics:
          'Evolution of Programming paradigms (monolithic, procedural, structured, OOP), Structured vs Object Oriented Development, Structure of C++ program, classes and objects, scope resolution (::), reference variables, inline functions, function overloading, default arguments, variadic functions, auto, range-based for loop.',
      },
      {
        unitNumber: 2,
        title: 'Unit 2 – Classes, Constructors & Memory',
        hours: 8,
        topics:
          'Accessing class members, data hiding, objects as arguments and return values, friend functions/classes, static members, constructors and destructors, nested classes, pointers to objects, this pointer, unique_ptr, shared_ptr, nullptr.',
      },
      {
        unitNumber: 3,
        title: 'Unit 3 – Polymorphism & Operator Overloading',
        hours: 8,
        topics:
          'Compile-time and runtime polymorphism, function overloading, function overriding, constructor chaining, unary and binary operator overloading using member and friend functions, basic-to-object and object-to-basic conversions.',
      },
      {
        unitNumber: 4,
        title: 'Unit 4 – Inheritance & Virtual Functions',
        hours: 6,
        topics:
          'Single, multilevel, multiple, hierarchical inheritance, composition vs inheritance, member accessibility, derived class constructors, virtual functions, base class pointers, pure virtual functions, abstract classes, virtual destructors.',
      },
      {
        unitNumber: 5,
        title: 'Unit 5 – Templates & Standard Template Library (STL)',
        hours: 6,
        topics:
          'Function and class templates, generic programming, STL overview: containers (pair, vector, set, map, stack, queue), iterators, algorithms (sort, find), function objects (comparators, lambda expressions).',
      },
    ],
    books: [
      { title: 'Object Oriented Programming with C++', authors: 'Reema Thareja', edition: 'Revised 1st Ed', publisher: 'Oxford University Press', year: '2018', category: 'Prescribed' },
      { title: 'Object Oriented Programming with C++', authors: 'E Balagurusamy', edition: '9th', publisher: 'McGraw Hill', year: '2026', category: 'Prescribed' },
      { title: 'C++ Primer', authors: 'Stanley B. Lippman, Barbara Moo', edition: '5th', publisher: 'Addison-Wesley', year: '2013', category: 'Reference' },
      { title: 'The C++ Programming Language', authors: 'Bjarne Stroustrup', edition: '4th', publisher: 'Addison-Wesley', year: '2013', category: 'Reference' },
    ],
    webReferences: ['https://nptel.ac.in/courses/106105234', 'https://nptel.ac.in/courses/106105151'],
  },
  {
    code: '25CS302',
    name: 'Operating System',
    branch: 'Computer Science',
    semester: 3,
    credits: 3,
    ltp: '3-0-0',
    category: 'Academic Curriculum Core',
    objectives: [
      'Understand fundamental concepts and architectures of operating systems.',
      'Analyze process management, scheduling, synchronization, and deadlock handling.',
      'Apply memory management and virtual memory techniques.',
      'Evaluate disk and file management techniques for effective storage.',
    ],
    units: [
      {
        unitNumber: 1,
        title: 'Unit 1 – Introduction & Process Fundamentals',
        hours: 8,
        topics:
          'OS Overview, Batch, Interactive, Time-sharing, Real-Time, Multiprocessor & Multithreaded systems; Kernel vs User Mode, System calls, Layered, Monolithic & Microkernel architectures; Virtualization Basics (VMs vs Containers); Process States & PCB.',
      },
      {
        unitNumber: 2,
        title: 'Unit 2 – CPU Scheduling & Deadlock Management',
        hours: 8,
        topics:
          'CPU-I/O burst, preemptive/non-preemptive scheduling, FCFS, SJF, SRTF, Priority, Round Robin, Multilevel Queue, Linux/Android scheduling; Deadlock Characterization, Prevention, Banker’s Algorithm, RAG, WFG, Recovery, Starvation vs Deadlock.',
      },
      {
        unitNumber: 3,
        title: 'Unit 3 – Process Synchronization & Concurrency',
        hours: 8,
        topics:
          'Concurrent Processes, Race Condition, Critical Section Problem, Peterson’s Algorithm, Test-and-Set, Mutex Locks, Semaphores, IPC (Shared Memory, Message Passing), Producer-Consumer, Dining Philosophers, Sleeping Barber.',
      },
      {
        unitNumber: 4,
        title: 'Unit 4 – Memory Management & Virtual Memory',
        hours: 6,
        topics:
          'Logical vs Physical Address Space, Address Binding, Fixed/Variable Partitioning, Fragmentation, First/Best/Worst Fit, Paging, Page Tables, TLB, Segmentation, Demand Paging, Page Faults, Thrashing, Working Set Model.',
      },
      {
        unitNumber: 5,
        title: 'Unit 5 – Disk & File System Management',
        hours: 6,
        topics:
          'Disk Structure, Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK), RAID levels, File Attributes, Operations, Buffering/Caching, Sequential & Direct Access, Directory Structures, Journaling & Log-Structured File Systems.',
      },
    ],
    books: [
      { title: 'Operating System Concepts', authors: 'Abraham Silberschatz, Peter B. Galvin, Greg Gagne', edition: '10th', publisher: 'John Wiley & Sons', year: '2018', category: 'Prescribed' },
      { title: 'Modern Operating Systems', authors: 'Andrew S. Tanenbaum', edition: '5th', publisher: 'Pearson', year: '2022', category: 'Prescribed' },
      { title: 'Operating Systems: Internals and Design Principles', authors: 'William Stallings', edition: '10th', publisher: 'Pearson', year: '2018', category: 'Reference' },
    ],
    webReferences: ['https://onlinecourses.nptel.ac.in/e-learning/preview/noc26_cs156'],
  },
  {
    code: '25CS303',
    name: 'Advanced Data Structure',
    branch: 'Computer Science',
    semester: 3,
    credits: 3,
    ltp: '3-0-0',
    category: 'Academic Curriculum Core',
    objectives: [
      'Develop strong foundation in stacks, queues, trees, heaps, graphs, and tries.',
      'Build proficiency in recursion, divide-and-conquer, recurrence relations, and complexity analysis.',
      'Enhance C++ & STL problem-solving skills.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Stack & Queue', hours: 6, topics: 'Stack representation & applications (Infix, Prefix, Postfix); Queue types (Linear, Circular, Dequeue, Priority Queue); STL Stack and Queue.' },
      { unitNumber: 2, title: 'Unit 2 – Recursion & Divide and Conquer', hours: 6, topics: 'Direct/indirect/tail recursion, Merge Sort, Quick Sort, Recurrence relations, Recursion Tree, Master Theorem.' },
      { unitNumber: 3, title: 'Unit 3 – Trees, Balanced Trees & Tries', hours: 8, topics: 'Binary Tree, BST, Traversals (BFS, DFS), AVL Tree, B-Tree, B+ Tree, Red-Black Tree, Threaded Binary Tree, Tries (insert, search, prefix search).' },
      { unitNumber: 4, title: 'Unit 4 – Heap & Priority Queue', hours: 8, topics: 'Max/Min Heap, Heapify, Heap Sort, Priority Queue in STL with custom comparators.' },
      { unitNumber: 5, title: 'Unit 5 – Graphs & Traversal Applications', hours: 8, topics: 'Adjacency Matrix/List, DFS, BFS, Connected Components, Cycle Detection, Topological Sort (DAG), SCC, Articulation Points, Bridges.' },
    ],
    books: [
      { title: 'Introduction to Algorithms', authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein', edition: '4th', publisher: 'The MIT Press', year: '2022', category: 'Prescribed' },
      { title: 'Data Structures, Algorithms and Applications in C++', authors: 'Sartaj Sahni', edition: '2nd', publisher: 'Universities Press', year: '2005', category: 'Prescribed' },
      { title: 'Data Structures and Algorithms Made Easy', authors: 'Narasimha Karumanchi', edition: '6th', publisher: 'Careermonk Publications', year: '2016', category: 'Reference' },
    ],
    webReferences: ['https://nptel.ac.in/courses/106102064', 'https://onlinecourses.nptel.ac.in/noc26_cs08/preview'],
  },
  {
    code: '25VA301',
    name: 'Data Visualization using Python',
    branch: 'Computer Science',
    semester: 3,
    credits: 3,
    ltp: '2-0-2',
    category: 'Professional Elective (Track – AI)',
    objectives: [
      'Understand principles and rationale of effective data visualization.',
      'Learn Python libraries (Pandas, NumPy, Matplotlib, Seaborn, Plotly) for visualization tasks.',
      'Select and build appropriate visual representations for real-world datasets.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Python & Data Visualization Intro', hours: 9, topics: 'Python basics, Pandas & NumPy, Visual Encoding, Data Formats (CSV, JSON, Excel), EDA on dirty datasets.' },
      { unitNumber: 2, title: 'Unit 2 – Foundation for Visualization', hours: 9, topics: 'Plot structure, Line/Bar/Scatter/Histogram plots, Subplots, Styling & Annotations, Seaborn Exploratory Dashboards.' },
      { unitNumber: 3, title: 'Unit 3 – Statistical Visualization', hours: 10, topics: 'Categorical & Distribution plots, Central Tendency, Dispersion, Outliers, Correlation, Box plots, Folium/Plotly maps.' },
      { unitNumber: 4, title: 'Unit 4 – Interactive Visualization', hours: 10, topics: 'Plotly interactive features, Dash framework, Callbacks, Streamlit, Real-time dashboards, D3.js & SVG.' },
      { unitNumber: 5, title: 'Unit 5 – Best Practices & Case Studies', hours: 10, topics: 'Color theory & accessibility, Storytelling with data, Power BI, Confusion Matrix/Feature Importance, GenAI EDA.' },
    ],
    books: [
      { title: 'Python Data Science Handbook', authors: 'Jake VanderPlas', edition: '2nd', publisher: "O'Reilly Media", year: '2022', category: 'Prescribed' },
      { title: 'Storytelling with Data', authors: 'Cole Nussbaumer Knaflic', edition: '1st', publisher: 'Wiley', year: '2015', category: 'Prescribed' },
      { title: 'Python for Data Analysis', authors: 'Wes McKinney', edition: '3rd', publisher: "O'Reilly Media", year: '2022', category: 'Reference' },
    ],
    webReferences: ['https://www.kaggle.com/learn/data-visualization', 'https://plotly.com/python/'],
  },
  {
    code: '25CS401',
    name: 'Computer Organization and Architecture',
    branch: 'Computer Science',
    semester: 4,
    credits: 3,
    ltp: '3-0-0',
    category: 'Academic Curriculum Core',
    objectives: [
      'Introduce principles of computer organization and architectural concepts.',
      'Provide knowledge of arithmetic, instruction set design, control unit, pipelining, memory, and I/O.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Introduction & Bus Architecture', hours: 8, topics: 'Von Neumann & Harvard architecture, Functional units, Buses, Multiplexer, Decoder, Registers, Instruction formats, Addressing modes, 8085 architecture.' },
      { unitNumber: 2, title: 'Unit 2 – Arithmetic Logic Unit (ALU)', hours: 7, topics: 'Look-ahead carry adders, Booth’s algorithm, Restoring Division, Floating-point arithmetic, IEEE 754 standard.' },
      { unitNumber: 3, title: 'Unit 3 – Control Unit & Pipelining', hours: 7, topics: 'Instruction cycles, Pipelining, RISC vs CISC, Hardwired & Micro-programmed Control Unit, GPU & NPU architecture.' },
      { unitNumber: 4, title: 'Unit 4 – Memory Organization', hours: 7, topics: 'Hierarchical memory, Memory Interleaving, Cache Coherence, Cache Mapping (Direct, Associative, Set-Associative), LRU/FIFO/LFU, Write policies.' },
      { unitNumber: 5, title: 'Unit 5 – I/O Processor & Parallelism', hours: 7, topics: 'Peripheral devices, Interrupts, Programmed I/O, Interrupt-driven I/O, DMA, Flynn’s Classification (SISD, SIMD, MISD, MIMD).' },
    ],
    books: [
      { title: 'Computer System Architecture', authors: 'Morris Mano', edition: '3rd', publisher: 'Pearson', year: '2017', category: 'Prescribed' },
      { title: 'Computer Organization and Architecture', authors: 'William Stallings', edition: '11th', publisher: 'Pearson', year: '2022', category: 'Prescribed' },
      { title: 'Computer Organization', authors: 'Carl Hamacher, Zvonko Vranesic', edition: '5th', publisher: 'McGraw Hill', year: '2012', category: 'Reference' },
    ],
    webReferences: ['https://nptel.ac.in/courses/106106166'],
  },
  {
    code: '25CS402',
    name: 'Database Management System',
    branch: 'Computer Science',
    semester: 4,
    credits: 3,
    ltp: '3-0-0',
    category: 'Academic Curriculum Core',
    objectives: [
      'Understand database systems, data models, and ER modeling.',
      'Develop proficiency in relational algebra, SQL queries, and normalization.',
      'Learn transaction management, concurrency control, and recovery.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Introduction & ER Modeling', hours: 8, topics: 'DBMS vs File System, Three-Schema Architecture, Data Independence, ER & Enhanced ER Diagrams, Keys, Reduction to Tables.' },
      { unitNumber: 2, title: 'Unit 2 – Relational Model & Relational Algebra', hours: 8, topics: 'Domains, Tuples, Integrity Constraints, Select, Project, Union, Intersection, Difference, Cartesian Product, Joins, Division.' },
      { unitNumber: 3, title: 'Unit 3 – Structured Query Language (SQL)', hours: 8, topics: 'DDL, DML, DCL, TCL, Aggregate Functions, Subqueries, Group By, Having, Inner/Outer/Self Joins.' },
      { unitNumber: 4, title: 'Unit 4 – Database Design & Normalization', hours: 6, topics: 'Functional Dependencies, Armstrong’s Axioms, Canonical Cover, 1NF, 2NF, 3NF, BCNF, 4NF, 5NF, Lossless Join.' },
      { unitNumber: 5, title: 'Unit 5 – Transaction & Concurrency Control', hours: 6, topics: 'ACID Properties, Serializability, Precedence Graph, 2-Phase Locking, Timestamp Protocols, Deadlock Handling, Log-based Recovery.' },
    ],
    books: [
      { title: 'Database System Concepts', authors: 'Abraham Silberschatz, Henry F. Korth, S. Sudarshan', edition: '7th', publisher: 'McGraw Hill', year: '2019', category: 'Prescribed' },
      { title: 'Fundamentals of Database Systems', authors: 'Ramez Elmasri, Shamkant B. Navathe', edition: '7th', publisher: 'Addison-Wesley', year: '2015', category: 'Prescribed' },
      { title: 'Database Management Systems', authors: 'Raghu Ramakrishnan', edition: '3rd', publisher: 'McGraw Hill', year: '2002', category: 'Reference' },
    ],
    webReferences: ['https://onlinecourses.nptel.ac.in/noc26_cs39/preview'],
  },
  {
    code: '25CS403',
    name: 'Design and Analysis of Algorithm',
    branch: 'Computer Science',
    semester: 4,
    credits: 3,
    ltp: '3-0-0',
    category: 'Academic Curriculum Core',
    objectives: [
      'Analyze computational, combinatorial, and optimization problems.',
      'Master algorithmic patterns: Sliding Window, Prefix Sum, Two Pointers, Greedy, Backtracking, and Dynamic Programming.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Sliding Window', hours: 8, topics: 'Fixed-size and variable-length sliding window approaches, substring/subarray constraint problems with hash maps and sets.' },
      { unitNumber: 2, title: 'Unit 2 – Prefix Sum & Two Pointers', hours: 4, topics: 'Cumulative sums, 2D prefix sums, same-direction, opposite-direction, and fast/slow two-pointer patterns.' },
      { unitNumber: 3, title: 'Unit 3 – Greedy Approach', hours: 8, topics: 'Greedy choice property, Interval scheduling, Priority Queue greedy, Union-Find (DSU), Kruskal, Prim, Dijkstra.' },
      { unitNumber: 4, title: 'Unit 4 – Backtracking Approach', hours: 6, topics: 'State-space tree construction & pruning, Binary/multiple choice, Permutations, N-Queens, Grid backtracking.' },
      { unitNumber: 5, title: 'Unit 5 – Dynamic Programming', hours: 10, topics: 'Memoization vs Tabulation, Space optimization, DP on Trees, Bellman-Ford, Floyd-Warshall, Travelling Salesman Problem.' },
    ],
    books: [
      { title: 'Introduction to Algorithms', authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein', edition: '4th', publisher: 'The MIT Press', year: '2022', category: 'Prescribed' },
      { title: 'Guide to Competitive Programming', authors: 'Antti Laaksonen', edition: '2nd', publisher: 'Springer', year: '2020', category: 'Prescribed' },
      { title: 'The Algorithm Design Manual', authors: 'Steven S. Skiena', edition: '3rd', publisher: 'Springer', year: '2020', category: 'Reference' },
    ],
    webReferences: ['https://onlinecourses.nptel.ac.in/e-learning/preview/noc26_cs146', 'https://onlinecourses.nptel.ac.in/e-learning/preview/noc26_cs110'],
  },
  {
    code: '25VA451',
    name: 'FSD Workshop-II',
    branch: 'Computer Science',
    semester: 4,
    credits: 1,
    ltp: '0-0-2',
    category: 'Skill-centric / Industry Connect',
    objectives: [
      'Introduce containerization and orchestration with Docker and Kubernetes.',
      'Integrate Generative AI and LLMs into full-stack applications.',
      'Implement CI/CD pipelines with GitHub Actions and deploy on Render/cloud.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Docker & Kubernetes Foundations', hours: 4, topics: 'Dockerfiles for Node.js, local container builds, Kubernetes Pods & Services YAML (Minikube/K3s).' },
      { unitNumber: 2, title: 'Unit 2 – Generative AI & Prompt Engineering', hours: 4, topics: 'OpenAI / Hugging Face text generation tools, AI-assisted coding workflows.' },
      { unitNumber: 3, title: 'Unit 3 – CI/CD & Cloud Deployment', hours: 6, topics: 'GitHub Actions build/test workflows, Dockerized deployment on Render/Railway.' },
      { unitNumber: 4, title: 'Unit 4 – System Design & Backend APIs', hours: 4, topics: 'Project charter, ERD schema design, REST API endpoints with MongoDB.' },
      { unitNumber: 5, title: 'Unit 5 – Full-Stack Integration & Monitoring', hours: 6, topics: 'React frontend + Express backend integration, Kubernetes deployment, Grafana/logging monitoring.' },
    ],
    books: [
      { title: 'Web Technologies – A Developer’s Perspective', authors: 'N.P. Gopalan, J. Akilandeswari', edition: '3rd', publisher: 'Pearson', year: '2025', category: 'Prescribed' },
      { title: 'Node.js, Express, MongoDB & JavaScript', authors: 'Brad Dayley', edition: '11th', publisher: 'Pearson', year: '2024', category: 'Prescribed' },
    ],
    webReferences: ['https://aws.amazon.com/training/', 'https://learn.microsoft.com'],
  },
  {
    code: '25CS351',
    name: 'Object Oriented Programming Paradigm Lab',
    branch: 'Computer Science',
    semester: 3,
    credits: 1,
    ltp: '0-0-2',
    category: 'Academic Curriculum Core Lab',
    objectives: [
      'Implement classes, objects, constructors, smart pointers, and operator overloading in C++.',
      'Apply inheritance, virtual functions, templates, and STL containers in lab exercises.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Classes & Objects Lab', hours: 6, topics: 'Procedural to OOP conversion, parameter passing, inline functions, bank account class.' },
      { unitNumber: 2, title: 'Unit 2 – Memory & Smart Pointers Lab', hours: 6, topics: 'Constructors/destructors, static/friend members, unique_ptr, shared_ptr.' },
      { unitNumber: 3, title: 'Unit 3 – Polymorphism & Inheritance Lab', hours: 6, topics: 'Unary/binary operator overloading, single & multilevel inheritance, virtual functions.' },
      { unitNumber: 4, title: 'Unit 4 – Templates & STL Lab', hours: 6, topics: 'Function/class templates, STL vector, map, set, sort/find, lambda expressions.' },
    ],
    books: [
      { title: 'A Tour of C++', authors: 'Bjarne Stroustrup', edition: '3rd', publisher: 'Addison-Wesley', year: '2022', category: 'Reference' },
    ],
    webReferences: ['https://onlinecourses.nptel.ac.in/noc25_cs34'],
  },
  {
    code: '25CS352',
    name: 'Operating System Lab',
    branch: 'Computer Science',
    semester: 3,
    credits: 1,
    ltp: '0-0-2',
    category: 'Academic Curriculum Core Lab',
    objectives: [
      'Gain hands-on experience with OS commands, shell scripting, and process creation.',
      'Implement CPU scheduling, Banker’s deadlock avoidance, and page replacement algorithms.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Shell Scripting & Processes', hours: 6, topics: 'Linux/DOS commands, shell scripts, process & thread creation/termination.' },
      { unitNumber: 2, title: 'Unit 2 – CPU Scheduling Lab', hours: 8, topics: 'FCFS, SJF, SRTF, Priority, and Round Robin scheduling simulations.' },
      { unitNumber: 3, title: 'Unit 3 – Deadlock & Memory Lab', hours: 10, topics: 'Banker’s Algorithm, First/Best/Worst Fit fragmentation, FIFO & LRU page replacement.' },
    ],
    books: [
      { title: 'Operating System Concepts', authors: 'Silberschatz, Galvin, Gagne', edition: '10th', publisher: 'Wiley', year: '2018', category: 'Prescribed' },
    ],
    webReferences: ['https://onlinecourses.nptel.ac.in/e-learning/preview/noc26_cs156'],
  },
  {
    code: '25VA351',
    name: 'FSD Workshop-I',
    branch: 'Computer Science',
    semester: 3,
    credits: 1,
    ltp: '0-0-2',
    category: 'Basic Engineering Course',
    objectives: [
      'Build event-driven Node.js servers and REST APIs with Express.js.',
      'Model and query MongoDB collections and deploy MERN Student Management Systems.',
    ],
    units: [
      { unitNumber: 1, title: 'Unit 1 – Node.js & Event Loop', hours: 6, topics: 'EventEmitter, fs module CRUD, HTTP server, setTimeout/setImmediate/nextTick.' },
      { unitNumber: 2, title: 'Unit 2 – Express.js & GraphQL', hours: 6, topics: 'GET/POST/PUT/DELETE routes, serving HTML, basic GraphQL API.' },
      { unitNumber: 3, title: 'Unit 3 – MongoDB & MERN SMS Project', hours: 12, topics: 'MongoDB CRUD, REST API + React frontend, Dockerize and deploy on Render.' },
    ],
    books: [
      { title: 'Web Technologies – A Developer’s Perspective', authors: 'N.P. Gopalan, J. Akilandeswari', edition: '3rd', publisher: 'Pearson', year: '2025', category: 'Prescribed' },
    ],
    webReferences: ['https://aws.amazon.com/training/'],
  },
];

const ENRICHED_SUBJECTS = SUBJECTS.map((sub) => ({
  ...sub,
  courseOutcomes: sub.courseOutcomes || [
    { coNumber: 'CO1', statement: `Understand fundamental principles of ${sub.name}.`, knowledgeLevel: 'K2' },
    { coNumber: 'CO2', statement: `Apply core concepts and techniques of ${sub.name} to structured problems.`, knowledgeLevel: 'K3' },
    { coNumber: 'CO3', statement: `Analyze efficiency, trade-offs, and design patterns in ${sub.name}.`, knowledgeLevel: 'K4' },
    { coNumber: 'CO4', statement: `Design and implement modular solutions using ${sub.name} tools.`, knowledgeLevel: 'K5' },
    { coNumber: 'CO5', statement: `Evaluate real-world systems and case studies related to ${sub.name}.`, knowledgeLevel: 'K5' },
  ],
  evaluationPattern:
    sub.ltp === '0-0-2'
      ? { mt1: 0, mt2: 0, endTerm: 50, cia: 50, total: 100 }
      : { mt1: 15, mt2: 15, endTerm: 40, cia: 30, total: 100 },
}));

const EXAM_SCORES = [
  { studentId: 'STU-2026-001', studentName: 'Aarav Sharma', examName: 'Mid Term - I', subjectCode: '25CS301', subjectName: 'Object Oriented Programming Paradigm', marksPercent: 92, grade: 'A+', cgpa: 9.2, status: 'Pass' },
  { studentId: 'STU-2026-002', studentName: 'Priya Verma', examName: 'End Term', subjectCode: '25CS302', subjectName: 'Operating System', marksPercent: 88, grade: 'A', cgpa: 9.0, status: 'Pass' },
  { studentId: 'STU-2026-003', studentName: 'Rohan Mehta', examName: 'Mid Term - II', subjectCode: '25CS303', subjectName: 'Advanced Data Structure', marksPercent: 76, grade: 'B+', cgpa: 8.1, status: 'Pass' },
  { studentId: 'STU-2026-004', studentName: 'Ananya Iyer', examName: 'End Term', subjectCode: '25CS402', subjectName: 'Database Management System', marksPercent: 95, grade: 'A+', cgpa: 9.6, status: 'Pass' },
  { studentId: 'STU-2026-005', studentName: 'Kabir Khan', examName: 'Mid Term - I', subjectCode: '25CS403', subjectName: 'Design and Analysis of Algorithm', marksPercent: 34, grade: 'F', cgpa: 4.2, status: 'Fail' },
  { studentId: 'STU-2026-001', studentName: 'Aarav Sharma', examName: 'CIA', subjectCode: '25VA451', subjectName: 'FSD Workshop-II', marksPercent: 90, grade: 'A+', cgpa: 9.1, status: 'Pass' },
];

const ATTENDANCE_RECORDS = [
  { studentId: 'STU-2026-001', studentName: 'Aarav Sharma', subjectCode: '25CS301', attendedClasses: 34, totalClasses: 36 },
  { studentId: 'STU-2026-002', studentName: 'Priya Verma', subjectCode: '25CS302', attendedClasses: 32, totalClasses: 36 },
  { studentId: 'STU-2026-003', studentName: 'Rohan Mehta', subjectCode: '25CS303', attendedClasses: 28, totalClasses: 36 },
  { studentId: 'STU-2026-004', studentName: 'Ananya Iyer', subjectCode: '25CS402', attendedClasses: 35, totalClasses: 36 },
  { studentId: 'STU-2026-005', studentName: 'Kabir Khan', subjectCode: '25CS403', attendedClasses: 24, totalClasses: 36 },
];

const NOTICES = [
  { title: 'Mid Term - I Schedule', author: 'Exam Cell', category: 'Exam', message: 'MT-1 for B.Tech CSE 2nd Year starts next Monday.' },
  { title: 'FSD Workshop-II Deployment', author: 'Dr. Pankaj Sharma', category: 'Academic', message: 'Submit Render live URL and GitHub repo before Friday.' },
  { title: 'Coding Contest – CO1 & CO2', author: 'CSE Dept', category: 'Event', message: 'Online contest for 25CS303 & 25CS403 this Saturday at 5 PM.' },
];

async function seedAcademics() {
  try {
    await connectDB();
    await Promise.all([
      Branch.deleteMany({}),
      Subject.deleteMany({}),
      ExamScore.deleteMany({}),
      Attendance.deleteMany({}),
      Notice.deleteMany({}),
    ]);

    const [branches, subjects, scores, attendance, notices] = await Promise.all([
      Branch.insertMany(BRANCHES),
      Subject.insertMany(ENRICHED_SUBJECTS),
      ExamScore.insertMany(EXAM_SCORES),
      Attendance.insertMany(ATTENDANCE_RECORDS),
      Notice.insertMany(NOTICES),
    ]);

    console.log(
      `Seeded ${branches.length} branches, ${subjects.length} subjects, ${scores.length} exam scores, ${attendance.length} attendance records, and ${notices.length} notices.`
    );
    process.exit(0);
  } catch (error) {
    console.error('Academic seed failed:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  seedAcademics();
}

module.exports = {
  BRANCHES,
  SUBJECTS: ENRICHED_SUBJECTS,
  EXAM_SCORES,
  ATTENDANCE_RECORDS,
  NOTICES,
};

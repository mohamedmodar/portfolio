// All the words on the site live here, so you can edit them without touching the layout.

export const profile = {
  name: 'Mohamed Ibrahem',
  role: 'Software engineer',
  availability: 'Open to full-time and remote roles, worldwide',
  focus: 'Backend, APIs, databases and the data that flows through them.',
  lede:
    'I take ideas from concept to working product: designing the data model, building the APIs, connecting the services and shipping the whole thing. Based in Alexandria, Egypt, and open to roles anywhere in the world.',
  location: 'Alexandria, Egypt',
  email: 'mohameddowidar555@gmail.com',
  phoneIntl: '201143077544',
  github: 'https://github.com/mohamedmodar',
  linkedin: 'https://www.linkedin.com/in/mohamed-ibrahem-8598b2234',
  cvs: [
    { label: 'Full-stack software engineer', desc: 'Backend, APIs, React, testing and CI/CD', file: '/cv/Mohamed_Ibrahem_Software_Engineer_CV.pdf' },
    { label: 'AI & data engineer', desc: 'Data pipelines, ETL, machine learning', file: '/cv/Mohamed_Ibrahem_AI_Data_Engineer_CV.pdf' },
  ],
}

export const about = [
  'I’m a software developer focused on building practical, full-stack applications, with a stronger interest in backend engineering, APIs, databases and system integration. I enjoy connecting different technologies into one reliable product and solving real problems with it.',
  'I graduated in Computer Science from Alexandria University in 2025. Since then I’ve delivered a complete learning platform for a client team as a freelancer, and led a four-person team as the only software engineer on an AI-powered real-estate platform.',
  'Outside code I edit, organise and read. I co-founded Medad, a cultural and scientific magazine, and I help run book clubs and lectures at Bayt El Hayah, a cultural space in Alexandria.',
]

export const facts = [
  ['Based in', 'Alexandria, Egypt'],
  ['Open to', 'Full-time, remote or relocation, worldwide'],
  ['Education', 'BSc Computer Science, Alexandria University, 2025'],
  ['Languages', 'Arabic (native), English (fluent)'],
]

export const projects = [
  {
    name: 'Inveslty',
    kind: 'AI real-estate investment platform',
    role: 'Team lead and sole software engineer on a graduation project',
    repo: 'https://github.com/mohamedmodar/Inveslty',
    images: [
      { src: '/projects/inveslty-home.webp', w: 822, h: 733, alt: 'Inveslty home page: a 3D model of Alexandria where each tower is a district, as tall as its average price per square metre', label: 'Home' },
      { src: '/projects/inveslty-community.webp', w: 1586, h: 752, alt: 'Inveslty community page showing today’s gold prices per gram and Egyptian pound exchange rates', label: 'Market watch' },
    ],
    summary:
      'Estimates apartment prices in Alexandria and gives personalised investment guidance. I designed the architecture, built the data pipeline and APIs, and integrated four services into one product.',
    points: [
      'Scraped and cleaned 4,000+ apartment listings across 11 districts from several real-estate sites.',
      'Co-built an XGBoost pricing model reaching R² 0.902 without overfitting, served from a FastAPI microservice with Pydantic validation.',
      'Wrote 9 Express/TypeScript REST APIs with session auth, ownership checks and bcrypt.',
      'Added a Gemini-powered advisor and chatbot for personalised investment guidance.',
    ],
    stack: ['TypeScript', 'Node.js', 'Express', 'React', 'MongoDB', 'Python', 'FastAPI', 'XGBoost', 'Docker', 'Nginx'],
    // Architecture diagram: nodes left to right
    flow: [
      { label: 'React + Nginx', note: 'Web client' },
      { label: 'Node.js API', note: '9 REST endpoints' },
      { label: 'FastAPI', note: 'XGBoost pricing' },
      { label: 'MongoDB', note: 'Listings, users' },
    ],
  },
  {
    name: 'NovaLearn',
    kind: 'Personalised learning platform',
    role: 'Freelance engineer for an external client team',
    repo: 'https://github.com/mohamedmodar/nova-learn',
    images: [
      { src: '/projects/novalearn-home.webp', w: 1600, h: 752, alt: 'NovaLearn home page: a star map placing the learner at the centre with six recommended courses around them', label: 'Your picks' },
      { src: '/projects/novalearn-catalog.webp', w: 1600, h: 795, alt: 'NovaLearn course catalog with 18,466 courses, search, level and category filters', label: 'Course catalog' },
    ],
    demo: 'https://mohamedmodar.github.io/nova-learn/',
    summary:
      'A learning platform that recommends courses and builds learning paths from each learner’s goals, skills and activity. I owned it end to end, from data model to deployment.',
    points: [
      'Designed a FastAPI backend with 21 REST endpoints across 9 routers over 8 PostgreSQL tables (SQLAlchemy).',
      'Built a hybrid recommender from scratch combining TF-IDF, SBERT and a Two-Tower TensorFlow model.',
      'Covered auth, onboarding, enrolments, progress and recommendations with 14 Pytest integration tests.',
      'Shipped 3 services in multi-stage Docker images with a GitHub Actions CI/CD pipeline; JWT, bcrypt and rate limiting for security.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'TensorFlow', 'SBERT', 'Pytest', 'Docker', 'GitHub Actions'],
    flow: [
      { label: 'React', note: 'Learner app' },
      { label: 'FastAPI', note: '21 endpoints' },
      { label: 'Recommender', note: 'TF-IDF, SBERT, Two-Tower' },
      { label: 'PostgreSQL', note: '8 tables' },
    ],
  },
  {
    name: 'TuneTag',
    kind: 'Music genre tagging app',
    role: 'Personal project, built solo end to end',
    repo: 'https://github.com/mohamedmodar/music-genre-classification',
    images: [
      { src: '/projects/tunetag-analysis.webp', w: 1600, h: 1000, alt: 'TuneTag result page: a track tagged Metal, with ten 3-second slices that all agree and a score for every genre', label: 'Track analysis' },
      { src: '/projects/tunetag-playlist.webp', w: 1600, h: 1000, alt: 'TuneTag playlist page: 13 songs sorted into genre groups, each with a download button for its playlist file', label: 'Sorted playlist' },
    ],
    summary:
      'Tags music by genre. Upload one track to see how the model hears it, slice by slice, or drop in up to 50 songs and get them sorted into genre playlists you can download. It began as a Kaggle notebook; I audited it, fixed how it was evaluated and rebuilt it as a full-stack app.',
    points: [
      'Found that the notebook’s 88% accuracy was inflated by data leakage, then retrained with song-level splits: an SVM tags 84% of songs it has never heard, against 77% for the original model on the same test.',
      'Rebuilt feature extraction from raw audio with librosa, 58 features per 3-second slice, and checked it against the dataset’s own values.',
      'Built a NestJS API on PostgreSQL and Prisma with argon2 auth, rotating refresh cookies and a background job queue in Postgres that sorts playlists in batches.',
      'Ships as four services with Docker Compose behind a single Nginx entry point, covered by 108 tests across the API, the ML service and the frontend.',
    ],
    stack: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Prisma', 'Python', 'FastAPI', 'scikit-learn', 'librosa', 'Docker'],
    flow: [
      { label: 'React', note: 'Upload and results' },
      { label: 'NestJS API', note: 'Auth, queue, playlists' },
      { label: 'FastAPI', note: 'librosa + SVM' },
      { label: 'PostgreSQL', note: 'Analyses, playlists' },
    ],
  },
]

export const smallProjects = [
  {
    name: 'Retail data analysis in R',
    repo: 'https://github.com/mohamedmodar/data-analysis-by-R',
    image: { src: '/projects/r-spending.webp', w: 934, h: 731, alt: 'Bar chart of total spending by customer age, highest at 22, 37 and 55' },
    summary:
      'Explored grocery spending across Egyptian cities with K-means clustering, Apriori association rules and visualisation, turning the results into stocking recommendations.',
    stack: ['R', 'K-means', 'Apriori', 'Visualisation'],
  },
]

export const skills = [
  { group: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'Express', 'TypeScript', 'REST API design', 'Microservices', 'JWT, bcrypt, rate limiting'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'SQL', 'SQLAlchemy', 'Prisma', 'Data modelling', 'Web scraping', 'Pandas, NumPy', 'Pydantic validation'] },
  { group: 'Machine learning', items: ['XGBoost', 'Scikit-learn', 'TensorFlow', 'Recommender systems', 'Audio features (librosa)', 'LLM integration (Gemini)'] },
  { group: 'Delivery', items: ['Docker, Compose', 'GitHub Actions CI/CD', 'Pytest', 'Nginx', 'Linux', 'Git'] },
  { group: 'Frontend', items: ['React', 'JavaScript (ES6+)', 'Tailwind CSS'] },
]

export const learning = 'Currently learning Apache Airflow, Apache Spark, AWS (S3, Glue) and data warehousing.'

// Newest first
export const timeline = [
  { logo: '/logos/novalearn.svg', when: '2025', what: 'Freelance Engineer, NovaLearn', where: 'Client project', detail: 'Delivered a full-stack learning platform for an external team, end to end.' },
  { logo: '/logos/fcds.webp', when: '2025', what: 'BSc Computer Science', where: 'Faculty of Computers and Data Science, Alexandria University', detail: 'Graduated with grade Very Good.' },
  { logo: '/logos/inveslty.webp', when: '2025', what: 'Team Lead & Engineer, Inveslty', where: 'Graduation project', detail: 'Led four people as the only software engineer, from data collection to deployed product.' },
  { logo: '/logos/depi.webp', when: 'Oct 2024 – May 2025', what: 'React Developer Intern', where: 'Digital Egypt Pioneers Initiative (DEPI), Alexandria', detail: 'Built React apps on REST APIs with multiple teams in a six-month programme.' },
  { logo: '/logos/sprints.webp', when: 'Jul – Oct 2023', what: 'Backend Developer Trainee', where: 'Sprints, remote', detail: 'Built backend services with Node.js, Express and MongoDB: REST APIs, JWT auth and data models.' },
]

// Newest first
export const community = [
  { logo: '/logos/bayt-el-hayah.webp', what: 'Volunteer & Events Organiser', where: 'Bayt El Hayah Cultural Space', when: '2023 – now', detail: 'Book clubs, seminars and lectures for 50–60 people; helps run the community library.' },
  { logo: '/logos/medad.webp', what: 'Co-founder & Editor-in-Chief', where: 'Medad, cultural-scientific magazine', when: '2022 – 2025', detail: 'Led editorial planning of 10+ issues for 200+ readers.' },
  { logo: '/logos/hackerrank.webp', what: 'Vice Head, Media & Marketing', where: 'HackerRank Campus Club, FCDS', when: '2022 – 2024', detail: 'Co-organised “Ctrl + A”, a 200-person career event.' },
]

// The interactive pyramid: the layers every product I build stands on, from the base up
export const stackLayers = [
  { name: 'Data', tools: 'PostgreSQL, MongoDB, SQL, data modelling, scraping and cleaning', example: 'Collected and cleaned 4,000+ listings into the dataset behind Inveslty.' },
  { name: 'Models', tools: 'XGBoost, Scikit-learn, TensorFlow, SBERT, Gemini', example: 'A pricing model at R² 0.902 and a three-model hybrid recommender.' },
  { name: 'Backend & APIs', tools: 'Python, FastAPI, Node.js, NestJS, Express, TypeScript, JWT, rate limiting', example: '21 REST endpoints across 9 routers for NovaLearn.' },
  { name: 'Delivery', tools: 'Docker, Compose, GitHub Actions, Pytest, Nginx, Linux', example: '14 integration tests and a CI/CD pipeline shipping 3 services.' },
  { name: 'Interface', tools: 'React, JavaScript, Tailwind CSS', example: 'The screens people actually use, wired to the APIs underneath.' },
  { name: 'The product', tools: 'Everything above, working as one', example: 'Inveslty, NovaLearn and TuneTag: complete products, from idea to deployment.' },
]

// Create a free form at https://formspree.io, then put its ID (the part after /f/) here
// or set VITE_FORMSPREE_ID in Vercel. Without it, the form opens the visitor's email app.
export const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || 'mzegavzw'

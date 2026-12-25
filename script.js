// ---------- Data ----------
const experience = [
  {
    role: 'Analyst - Master Data Management (MDM)',
    company: 'Mastech',
    period: 'Jan 2026 – Present',
    location: 'Greater Chennai Area',
    points: [
      'Maintained high data accuracy, consistency, and integrity by managing and validating master data across diverse data sources (databases), reinforcing the “golden record” for critical business entities while executing data remediation activities.',
      'Advanced data governance and quality efforts by detecting and addressing data issues, implementing automated remediation workflows, and optimizing processes to support dependable, scalable, and insight-driven decision-making.'
    ]
  },
  {
    role: 'Intern',
    company: 'Mastech',
    period: 'May 2025 – Jan 2026',
    location: 'Greater Chennai Area',
    points: [
      'Ensured data accuracy, consistency, and integrity by maintaining and validating master data across systems, enhancing the “golden record” for business-critical entities.',
      'Supported data governance processes by identifying and resolving data quality issues, streamlining workflows, and enabling reliable insights for decision-making.'
    ]
  },
  {
    role: 'Data Science Intern',
    company: 'CodSoft',
    period: 'May 2024 – May 2024',
    location: 'Remote',
    points: [
      'Architected dynamic web applications using Python and Streamlit, transformed more than 7 complex datasets into actionable insights and boosted prediction accuracy to over 95% for enhanced decision-making.',
      'Utilized Seaborn and Matplotlib to create 5 plus interactive dashboards, enhancing data visualization and insights.'
    ]
  },
  {
    role: 'Data Segmentation Intern (DPI)',
    company: 'Government of Tamil Nadu',
    period: 'Dec 2023 – Jan 2024',
    location: 'Greater Chennai Area',
    points: [
      'Automated and streamlined data segmentation processes using Python and algorithms on over 500,000 continuous records across 50 fields, reduced processing time by over 97%, and saved more than 20 hours per week, enhancing efficiency and accuracy.',
      'Collaborated with DPI teams to implement data-driven strategies for educational initiatives.'
    ]
  },
  {
    role: 'Digital Content Creator',
    company: 'Kindle Direct Publishing',
    period: 'Feb 2023 – Aug 2023',
    location: 'Remote',
    points: [
      'Authored and published engaging eBooks on emerging technologies and trending concepts, captivating a diverse audience of tech enthusiasts and professionals, and sold over 55 copies of eBooks.',
      'Integrated AI-generated insights and data points using NLP techniques to enrich content and provide cutting-edge perspectives, published 4 books, each with over 12 chapters.'
    ]
  },
  {
    role: 'Data Science Intern',
    company: 'IETE',
    period: 'May 2023 – Jun 2023',
    location: 'Remote',
    points: [
      'Engineered real-time data science applications with dynamic Power BI dashboards and advanced Scikit-Learn models, crafting over 10 visualizations for 4 different applications.',
      'Formulated and deployed text and image processing techniques using TensorFlow and OpenCV.'
    ]
  }
];

const projects = [
  { title: 'AI Hub', period: 'Nov 2023 – Feb 2024', category: 'AI & NLP', badge: '2nd Prize · Project Day 2024', url: 'https://sites.google.com/view/aihub-1', desc: 'Zero-code AutoDS and AutoNLP solutions cutting processing time by 70% and broadening access to 31+ data operations.' },
  { title: 'TextTrac', period: 'May 2024', category: 'AI & NLP', badge: '95% Faster', url: 'https://texttrac-mmmj5kiucvh9muj66gekp4.streamlit.app/?', desc: 'Orchestrated NLP tools to execute 13+ preprocessing tasks with a single click, reducing text normalization time by 95%.' },
  { title: 'Vision Wizard', period: 'Jun 2024', category: 'Computer Vision', badge: 'No-Code CV', url: 'https://vision-wizard-durnsdepglthkhzx2peekt.streamlit.app/?', desc: 'Drag-and-drop platform reducing preprocessing time by 80%, enabling non-programmers to run 12+ computer vision tasks.' },
  { title: 'AI Nexus Hub', period: 'Jan 2025 – Apr 2025', category: 'AI & NLP', badge: 'Platform', url: 'https://benashael.wixsite.com/ainexushub', desc: 'Where Intelligence Meets Innovation — simplifying AI workflows with every click.' },
  { title: 'Open-Source Data Science Repo', period: 'Jan 2023 – Dec 2023', category: 'Data Science', badge: 'GitHub', url: 'https://github.com/Benashael', desc: 'Collection of Python, Pandas, NumPy, Scikit-Learn, and Matplotlib projects covering wrangling, EDA, predictive modeling, and NLP.' }
];

const skillGroups = [
  {
    title: 'MDM & Data Governance',
    icon: 'fa-shield-halved',
    items: [
      'Master Data Management',
      'Reltio Cloud MDM',
      'Reltio Integration Hub',
      'Data Stewardship',
      'Data Modeling',
      'Data Quality',
      'Merging',
      'Data Unification',
      'Data Validation',
      'Data Security',
      'Enterprise Architecture',
      'Implementation Planning'
    ]
  },
  {
    title: 'Cloud & Data Engineering',
    icon: 'fa-database',
    items: [
      'Snowflake',
      'IBM Db2',
      'Microsoft Azure',
      'Databases',
      'Data Lakes',
      'Data Warehousing',
      'Data Storage Technologies',
      'Enterprise Data Sharing',
      'Data Listing Development',
      'Batch Processing',
      'Data Integration',
      'Data Loading',
      'Data Import/export',
      'Data Transcoding',
      'XML',
      'SQL'
    ]
  },
  {
    title: 'AI, ML & Data Science',
    icon: 'fa-brain',
    items: [
      'Python (Programming Language)',
      'Data Science',
      'Data Analysis',
      'Machine Learning',
      'Natural Language Processing (NLP)',
      'Generative AI',
      'Computer Vision',
      'Claude Code',
      'Claude Skills',
      'Claude Code Subagents',
      'Scikit-Learn',
      'OpenCV',
      'NLTK',
      'Pandas (Software)',
      'NumPy',
      'Statistics',
      'Statistical Data Analysis',
      'Exploratory Data Analysis',
      'Data Segmentation'
    ]
  },
  {
    title: 'BI, Visualization & Tools',
    icon: 'fa-screwdriver-wrench',
    items: [
      'Microsoft Power BI',
      'Data Visualization',
      'Streamlit',
      'Jupyter',
      'Postman API',
      'Shell Scripting',
      'Linux',
      'Windows',
      'Java',
      'Programming',
      'GitHub',
      'Workflow Management',
      'Automation',
      'Google Analytics',
      'Microsoft Office',
      'Microsoft PowerPoint',
      'Zoom'
    ]
  },
  {
    title: 'Interpersonal & Leadership',
    icon: 'fa-users',
    items: [
      'Team Leadership',
      'Communication',
      'Critical Thinking',
      'Analytical Thinking',
      'Problem Solving',
      'Time Management'
    ]
  },
  {
    title: 'Other Skills',
    icon: 'fa-layer-group',
    items: [
      'Online Marketing',
      'Online Content Creation',
      'Video Production',
      'Video Editing',
      'YouTube'
    ]
  }
];

const certifications = [
  // MDM & Data Governance
  { name: 'Technical Consultant Project Ready Certification', issuer: 'Reltio', date: 'Oct 2026 – Oct 2028', domain: 'MDM & Data Governance', url: 'https://www.credly.com/badges/2c2fa88a-eff8-4bd4-97a3-ef02aa2ecb05/public_url' },
  { name: 'Technical Consultant Intermediate Certification', issuer: 'Reltio', date: 'May 2026 – May 2028', domain: 'MDM & Data Governance', url: 'https://www.credly.com/badges/3c9552d0-23be-49cf-bb89-e45b3139b834/public_url' },
  { name: 'Reltio Integration Hub', issuer: 'Reltio', date: 'May 2026 – May 2028', domain: 'MDM & Data Governance', url: 'https://www.credly.com/badges/7d7a363f-2c8d-47ef-a568-3c2f920de0e6/public_url' },
  { name: 'Reltio Basics', issuer: 'Reltio', date: 'Sep 2025 – Sep 2027', domain: 'MDM & Data Governance', url: 'https://www.credly.com/badges/3c243202-c778-4ce0-9a7b-16cb1f38b813/public_url' },

  // Cloud, SQL & Data Engineering
  { name: 'Hands-On Essentials: Data Lake', issuer: 'Snowflake', date: 'Nov 2026', id: '200462765', domain: 'Cloud, SQL & Data Eng', url: 'https://achieve.snowflake.com/0004f520-098a-47e3-8738-95b578e3a1ae#acc.7kYpmlLb' },
  { name: 'Hands-On Essentials: Building Data Applications', issuer: 'Snowflake', date: 'Nov 2026', id: '199776176', domain: 'Cloud, SQL & Data Eng', url: 'https://achieve.snowflake.com/502251d2-58a5-4844-b73c-ee5c608bac86#acc.LYI8GCah' },
  { name: 'Hands-On Essentials: Collaboration & Marketplace', issuer: 'Snowflake', date: 'Nov 2026', id: '199326942', domain: 'Cloud, SQL & Data Eng', url: 'https://achieve.snowflake.com/95cc84af-54de-4bdf-abb3-e2b93af885f6#acc.ibXLQrAu' },
  { name: 'Hands-On Essentials: Data Warehousing', issuer: 'Snowflake', date: 'Oct 2026', id: '197728907', domain: 'Cloud, SQL & Data Eng', url: 'https://achieve.snowflake.com/599375c0-c1d7-4eeb-ab1a-456110364588' },
  { name: 'SQL (Advanced) Assessment', issuer: 'HackerRank', date: 'Oct 2026', id: '901527087BED', domain: 'Cloud, SQL & Data Eng', url: 'https://www.hackerrank.com/certificates/901527087bed' },
  { name: 'SQL (Basic) Assessment', issuer: 'HackerRank', date: 'Oct 2026', id: '4A7A80017895', domain: 'Cloud, SQL & Data Eng', url: 'https://www.hackerrank.com/certificates/4a7a80017895' },
  { name: 'Data Base Management System', issuer: 'NPTEL', date: 'Oct 2023', domain: 'Cloud, SQL & Data Eng', url: 'https://drive.google.com/file/d/14BaClvehDG7RM_dwS4Cj5ZAOR4wI0rXB/view?usp=sharing' },
  { name: 'Databases and SQL for Data Science with Python', issuer: 'Coursera', date: 'May 2023', domain: 'Cloud, SQL & Data Eng', url: 'https://coursera.org/share/c9dd1bd4628b85b8bcf1fb4bff4b0181' },
  { name: 'Introduction to Structured Query Language (SQL)', issuer: 'Coursera', date: 'Jan 2023', domain: 'Cloud, SQL & Data Eng', url: 'https://coursera.org/share/2cfd97fb4c4a8d44763f75b95728d72d' },

  // AI, GenAI & ML
  { name: 'Introduction to Agent Skills', issuer: 'Anthropic', date: 'Oct 2026', domain: 'AI, GenAI & ML', url: 'https://verify.skilljar.com/c/kuxej2vjoomp' },
  { name: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', date: 'Mar 2026', id: 'aooqwqyzmico', domain: 'AI, GenAI & ML', url: 'https://verify.skilljar.com/c/aooqwqyzmico' },
  { name: 'Claude 101', issuer: 'Anthropic', date: 'Mar 2026', id: 'qf497jfs7zrm', domain: 'AI, GenAI & ML', url: 'https://verify.skilljar.com/c/qf497jfs7zrm' },
  { name: 'Introduction to Generative AI Studio', issuer: 'Coursera', date: 'Dec 2023', domain: 'AI, GenAI & ML', url: 'https://coursera.org/share/49e9898f12a1e4ad53b42de7fd36a041' },
  { name: 'Introduction to Image Generation', issuer: 'Coursera', date: 'Dec 2023', domain: 'AI, GenAI & ML', url: 'https://coursera.org/share/d731c12bc7eea1ff55a47bd52c786712' },
  { name: 'Introduction to Generative AI', issuer: 'Coursera', date: 'Oct 2023', domain: 'AI, GenAI & ML', url: 'https://coursera.org/share/dfd50af26abaf20b85776c67ac91a19b' },
  { name: 'Machine Learning with Python', issuer: 'Coursera', date: 'Mar 2023', domain: 'AI, GenAI & ML', url: 'https://coursera.org/share/6b11bc6ffa1d9500be7b8d30281d646f' },
  { name: 'Machine Learning for All', issuer: 'Coursera', date: 'Jan 2023', domain: 'AI, GenAI & ML', url: 'https://coursera.org/share/22e0820fdd21c23f6e447c500721e64e' },

  // Data Science & Analytics
  { name: 'How To Visualize Your Data Using Microsoft PowerPoint', issuer: 'Coursera', date: 'Sep 2024', domain: 'Data Science & Analytics', url: 'https://www.coursera.org/account/accomplishments/verify/T14CSKJ8VW5T?utm_source%3Dandroid%26utm_medium%3Dcertificate%26utm_content%3Dcert_image%26utm_campaign%3Dsharing_cta%26utm_product%3Dcourse' },
  { name: 'Data Science Professional Certification', issuer: 'IBM', date: 'Aug 2023', domain: 'Data Science & Analytics', url: 'https://coursera.org/share/7ea258cfe567cc720ba6fe71418a9e43' },
  { name: 'Applied Data Science Capstone', issuer: 'Coursera', date: 'Aug 2023', domain: 'Data Science & Analytics', url: 'https://coursera.org/share/1d3068dc5d7082d571fae12477c21372' },
  { name: 'Data Visualization with Python', issuer: 'Coursera', date: 'Aug 2023', domain: 'Data Science & Analytics', url: 'https://coursera.org/share/59f0c5811a097e79e270d836caf06e3b' },
  { name: 'Data Analysis with Python', issuer: 'Coursera', date: 'May 2023', domain: 'Data Science & Analytics', url: 'https://coursera.org/share/7b2e3d5ad71c8518084404257a614558' },
  { name: 'Data Science with Python', issuer: 'Simplilearn', date: 'May 2023', id: '4333419', domain: 'Data Science & Analytics', url: 'https://simpli.app.link/yzP3CAfLVzb' },
  { name: 'Introduction to Data Science', issuer: 'Cisco Networking Academy', date: 'May 2023', domain: 'Data Science & Analytics', url: 'https://www.credly.com/badges/2d1ac328-e645-488b-bbf6-e69ccbad46df/whatsapp' },
  { name: 'Data Science Methodology', issuer: 'Coursera', date: 'Mar 2023', domain: 'Data Science & Analytics', url: 'https://coursera.org/share/1a6f85060c875eb912aed11869658434' },
  { name: 'Tools for Data Science', issuer: 'Coursera', date: 'Mar 2023', domain: 'Data Science & Analytics', url: 'https://coursera.org/share/629dadb495894e71febcdfdecddd904a' },
  { name: 'What is Data Science?', issuer: 'Coursera', date: 'Mar 2023', domain: 'Data Science & Analytics', url: 'https://coursera.org/share/b3a10001c41d152a901fdec46a842f2f' },
  { name: 'Masterclass on Data Science', issuer: 'Coding Ninjas', date: 'Feb 2023', domain: 'Data Science & Analytics', url: 'https://drive.google.com/file/d/1A8jV7AX6C00_Ugl57uUqLgB4D6EF4KiI/view' },
  { name: 'Introduction to Data Analytics', issuer: 'Simplilearn', date: 'Feb 2023', id: '4140477', domain: 'Data Science & Analytics', url: 'https://simpli.app.link/l55HD71e7wb' },

  // Programming & Development
  { name: 'Programming in Java', issuer: 'NPTEL', date: 'May 2024', domain: 'Programming & Dev', url: 'https://drive.google.com/file/d/1MsK-s6kfN_rpfcJ9VDOD0WqVQdC8Fk4w/view?usp=drivesdk' },
  { name: 'National Workshop on AngularJS and MongoDB', issuer: 'SRMIST Ramapuram', date: 'Jun 2023', domain: 'Programming & Dev', url: 'https://drive.google.com/file/d/1l4cYNXE48ZSAH52MdEfeYj3K6QkBDhsz/view?usp=drivesdk' },
  { name: 'Python Essentials - 2', issuer: 'Cisco Networking Academy', date: 'May 2023', domain: 'Programming & Dev', url: 'https://www.credly.com/badges/581438ea-6865-42d5-9150-8f19527c2c85/whatsapp' },
  { name: 'Python Essentials - 1', issuer: 'Cisco Networking Academy', date: 'May 2023', domain: 'Programming & Dev', url: 'https://www.credly.com/badges/cfebef41-14ff-477f-9ab3-2f7a1d6d1478/whatsapp' },
  { name: 'The Joy of Computing using Python', issuer: 'NPTEL', date: 'May 2023', domain: 'Programming & Dev', url: 'https://drive.google.com/file/d/14nOMIbQpJmsHRQZec-2ms8SyFLxuA3h6/view?usp=share_link' },
  { name: 'Kickstarter on Python Programming', issuer: 'SRMIST Ramapuram', date: 'Apr 2023', domain: 'Programming & Dev', url: 'https://drive.google.com/file/d/1E-tZ_RFXwG1qB29ULbk4h7oVBL6leVVG/view?usp=drivesdk' },
  { name: 'Python Project for Data Science', issuer: 'Coursera', date: 'Mar 2023', domain: 'Programming & Dev', url: 'https://coursera.org/share/7cebe5b9d54347fd12f2b7ad0a265960' },
  { name: 'Python for Data Science and AI & Development', issuer: 'Coursera', date: 'Feb 2023', domain: 'Programming & Dev', url: 'https://coursera.org/share/165903ac61d97fa092ac68967b984c41' },

  // Other Certificates
  { name: 'The Non-Technical Skills of Effective Data Scientists', issuer: 'LinkedIn', date: 'Mar 2023', id: 'Afk_cyM__7KWe0IoeUBAOXSqNMQ2', domain: 'Other Certificates', url: 'https://www.linkedin.com/learning/certificates/3e0bc511e116116d7860f719b91a8f2f54eb69a0043d85f0a0e1a9940c6fe87c' },
  { name: 'WhatsApp Business Platform for Developers', issuer: 'Coursera', date: 'Feb 2023', domain: 'Other Certificates', url: 'https://coursera.org/share/4790b5ec625f239f8798565a0171e5a4' },
  { name: 'What is the Metaverse?', issuer: 'Coursera', date: 'Feb 2023', domain: 'Other Certificates', url: 'https://coursera.org/share/0cc23a8726a4626d0ea893beb19df134' },
  { name: 'Google Analytics Certification', issuer: 'Google Skillshop', date: 'Feb 2023 – Feb 2024', id: '141110445', domain: 'Other Certificates', url: 'https://skillshop.credential.net/95e8ff84-ff6d-42e6-be28-ff56f604cf5f' },
  { name: 'Introduction to IoT', issuer: 'Simplilearn', date: 'Feb 2023', id: '4143219', domain: 'Other Certificates', url: 'https://simpli.app.link/iZrGGSQb9wb' },
  { name: 'The Fundamentals of Digital Marketing', issuer: 'Google Digital Garage', date: 'Feb 2023', id: '86J KSE 4HF', domain: 'Other Certificates', url: 'https://learndigital.withgoogle.com/link/1qsdpcedm9s' }
];

const honors = [
  { title: 'Dynamic Team Player - Q1 2026', date: 'May 2026', desc: 'Recognized for strong ownership in managing ECIF support, handling high-volume periods, maintaining operational stability, and leading critical client calls.' },
  { title: 'Silver Medal on Research Day 2024', date: 'Mar 2024', desc: 'Awarded by SRM IST for the AI Trinity research work showcasing advanced artificial intelligence techniques and practical applications.' },
  { title: 'Second Prize on Project Day 2024', date: 'Feb 2024', desc: 'Won for the AI Hub project demonstrating innovative applications of Data Science and NLP to solve real-world problems.' }
];

const education = [
  { degree: 'Master of Computer Applications (MCA) in Generative AI', school: 'SRM IST Chennai', period: 'Jan 2026 – Dec 2027' },
  { degree: 'Bachelor of Computer Applications (BCA) in Data Science', school: 'SRM University', period: 'Aug 2022 – May 2025' }
];

const publications = [
  { title: 'Mastering Python: A Comprehensive Guide to Programming', date: 'Feb 2023', url: 'https://www.amazon.in/dp/B0BVBCWT3T?ref_=cm_sw_r_apann_dp_H0Y369TGRMDFC1WR0ND7' },
  { title: "Defying Defeat: Harnessing Your Inner Strength to Overcome Life's Challenges", date: 'Feb 2023', url: 'https://www.amazon.in/dp/B0BW4RQKFD?ref_=cm_sw_r_mwn_dp_7N0668NCEXDTWM4TAHAR' },
  { title: 'The Metaverse: Exploring a New Reality', date: 'Feb 2023', url: 'https://www.amazon.in/dp/B0BWSD4217?ref_=cm_sw_r_mwn_dp_DC7P42EPNP7N7VMWW3QB' },
  { title: 'Breaking Down Blockchain: A Comprehensive Guide', date: 'Mar 2023', url: 'https://amzn.eu/d/2sEyWp5' }
];

// ---------- Render Functions ----------
document.getElementById('experienceList').innerHTML = experience.map(e => `
  <div class="timeline-item">
    <span class="timeline-dot"></span>
    <div class="card card-hover">
      <div class="timeline-head">
        <h3 class="timeline-role">${e.role}</h3>
        <span class="pill-accent">${e.period}</span>
      </div>
      <div class="timeline-meta">${e.company}${e.location ? ` · ${e.location}` : ''}</div>
      <ul class="timeline-points">
        ${e.points.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>
  </div>
`).join('');

const projectCategories = ['All', ...new Set(projects.map(p => p.category))];
let activeProjectCat = 'All';

function renderProjects() {
  document.getElementById('projectTabs').innerHTML = projectCategories.map(cat => `
    <button onclick="setProjectCat('${cat}')" class="tab-btn ${activeProjectCat === cat ? 'active' : ''}">${cat}</button>
  `).join('');
  const filtered = activeProjectCat === 'All' ? projects : projects.filter(p => p.category === activeProjectCat);
  document.getElementById('projectGrid').innerHTML = filtered.map(p => `
    <div class="card card-hover project-card">
      <div>
        <div class="project-top">
          <span class="pill-accent">${p.badge}</span>
          <span style="font-size:0.75rem;color:var(--text-muted);">${p.period}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
      </div>
      <div class="project-footer">
        <span style="color:var(--text-muted);">${p.category}</span>
        ${p.url ? `<a href="${p.url}" target="_blank" rel="noopener" class="link-accent">View <i class="fa-solid fa-arrow-up-right-from-square" style="margin-left:0.25rem;font-size:0.68rem;"></i></a>` : ''}
      </div>
    </div>
  `).join('');
}
window.setProjectCat = (cat) => { activeProjectCat = cat; renderProjects(); };
renderProjects();

document.getElementById('skillsGrid').innerHTML = skillGroups.map(g => `
  <div class="card skill-card">
    <h3 class="skill-head">
      <span class="icon-box"><i class="fa-solid ${g.icon}"></i></span>
      ${g.title}
    </h3>
    <div class="chip-list">
      ${g.items.map(i => `<span class="chip">${i}</span>`).join('')}
    </div>
  </div>
`).join('');

const certDomains = ['All', 'MDM & Data Governance', 'Cloud, SQL & Data Eng', 'AI, GenAI & ML', 'Data Science & Analytics', 'Programming & Dev', 'Other Certificates'];
let activeCertDomain = 'All';

function renderCerts() {
  const counts = { All: certifications.length };
  certifications.forEach(c => { counts[c.domain] = (counts[c.domain] || 0) + 1; });

  document.getElementById('certTabs').innerHTML = certDomains.map(d => `
    <button onclick="setCertDomain('${d}')" class="tab-btn ${activeCertDomain === d ? 'active' : ''}">
      ${d} <span style="opacity:0.75;">(${counts[d] || 0})</span>
    </button>
  `).join('');

  const q = document.getElementById('certSearch').value.trim().toLowerCase();
  const filtered = certifications.filter(c => {
    const matchDomain = activeCertDomain === 'All' || c.domain === activeCertDomain;
    const matchQuery = !q || `${c.name} ${c.issuer} ${c.domain} ${c.id || ''}`.toLowerCase().includes(q);
    return matchDomain && matchQuery;
  });

  document.getElementById('certEmpty').classList.toggle('hidden', filtered.length > 0);
  document.getElementById('certGrid').innerHTML = filtered.map(c => `
    <a href="${c.url}" target="_blank" rel="noopener" class="card card-hover cert-card">
      <div>
        <div class="cert-top">
          <span class="cert-badge">${c.domain}</span>
          <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.7rem;color:var(--text-muted);"></i>
        </div>
        <h3 class="cert-name">${c.name}</h3>
      </div>
      <div class="cert-footer">
        <span class="truncate">${c.issuer}${c.id ? ` · ${c.id}` : ''}</span>
        <span style="flex-shrink:0;">${c.date}</span>
      </div>
    </a>
  `).join('');
}
window.setCertDomain = (d) => { activeCertDomain = d; renderCerts(); };
document.getElementById('certSearch').addEventListener('input', renderCerts);
renderCerts();

document.getElementById('honorsList').innerHTML = honors.map(h => `
  <div class="card">
    <div class="timeline-head">
      <h3 style="font-weight:600;font-size:0.875rem;"><i class="fa-solid fa-award" style="color:#fbbf24;margin-right:0.5rem;"></i>${h.title}</h3>
      <span class="font-mono" style="font-size:0.75rem;color:var(--text-muted);">${h.date}</span>
    </div>
    <p style="font-size:0.875rem;color:var(--text-muted);margin-top:0.5rem;">${h.desc}</p>
  </div>
`).join('');

document.getElementById('educationList').innerHTML = education.map(ed => `
  <div class="card edu-card">
    <div>
      <h3 style="font-weight:600;font-size:0.875rem;">${ed.degree}</h3>
      <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.25rem;">${ed.school}</div>
    </div>
    <span class="font-mono" style="font-size:0.75rem;color:var(--accent-text);flex-shrink:0;">${ed.period}</span>
  </div>
`).join('');

document.getElementById('publicationsGrid').innerHTML = publications.map(pub => `
  <a href="${pub.url}" target="_blank" rel="noopener" class="card card-hover cert-card">
    <div>
      <div style="font-size:0.75rem;color:var(--accent-text);margin-bottom:0.5rem;"><i class="fa-solid fa-book-open" style="margin-right:0.375rem;"></i>${pub.date}</div>
      <h3 class="cert-name" style="margin-top:0;">${pub.title}</h3>
    </div>
    <div style="margin-top:1rem;font-size:0.75rem;color:var(--text-muted);">View on Amazon <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.65rem;margin-left:0.25rem;"></i></div>
  </a>
`).join('');

// ---------- Interactions ----------
const html = document.documentElement;
if (localStorage.getItem('theme') === 'light') html.classList.remove('dark');
document.getElementById('themeToggle').addEventListener('click', () => {
  html.classList.toggle('dark');
  localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
});

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('hidden');
});

document.querySelectorAll('#mobileMenu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.add('hidden');
  });
});

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}
window.copyText = (txt, msg) => {
  navigator.clipboard.writeText(txt).then(() => showToast(msg));
};

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();
  const mailto = `mailto:benashael@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})

${message}`)}`;
  window.location.href = mailto;
  showToast('Opening your email client...');
});

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progressBar').style.width = `${height > 0 ? (scrolled / height) * 100 : 0}%`;
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

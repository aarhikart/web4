/* ==========================================================================
   Prisma AI — Job Detail & Application Modal Controller
   Standalone Vanilla JS (ES6+) — Dedicated to Job Detail & Careers Workflow
   Real Role Data synced with https://www.prisma.ai/career
   Supports Dynamic Role Switching, Modal Interaction, File Validation & Share
   ========================================================================== */

(function () {
  'use strict';

  // --- REAL PRISMA AI JOB OPENINGS DATABASE (https://www.prisma.ai/career) ---
  const PRISMA_JOBS = {
    'sr-devops-engineer': {
      id: 'sr-devops-engineer',
      code: 'PRISMA-CAREER-01',
      title: 'Sr. DevOps Engineer',
      department: 'Engineering & MLOps Infrastructure',
      badge: 'Engineering & DevOps',
      location: 'Andheri East, Mumbai, Maharashtra, India',
      shortLocation: 'Andheri East, Mumbai',
      type: 'Full-Time, Permanent',
      workMode: 'On-site (Work from Office)',
      experience: '4 - 9 Years',
      expOption: '4-9',
      sourceUrl: 'https://www.prisma.ai/career/sr-devops-engineer',
      heroSubtitle: 'Steer scalability and stability in the machine learning development life cycle, orchestrate Kubernetes clusters, and automate CI/CD pipelines for Prisma AI.',
      overview: [
        'Prisma AI is seeking a <strong>Sr. DevOps Engineer</strong> at our Andheri East, Mumbai office to provide deep expertise in steering scalability and stability improvements early in the machine learning development life cycle.',
        'You will architect solutions for ML-specific needs including deployment, systems architecture, and automation to ensure reliability and simplify workflows for Deep Learning Engineers.',
        'In addition, you will build, test, and maintain container orchestration infrastructure using Docker and Kubernetes, manage CI/CD pipelines across multiple applications, and host RESTful/Flask APIs in Linux, Ubuntu, and Windows environments.'
      ],
      responsibilities: [
        '<strong>Machine Learning &amp; MLOps Scalability:</strong> Provide deep expertise to steer scalability and stability improvements early in the machine learning development life cycle and architect solutions for ML deployment, systems architecture, and automation.',
        '<strong>Infrastructure &amp; Container Orchestration:</strong> Build, test, and maintain infrastructure and tools using Docker and Kubernetes to orchestrate systems and support speedy software development and releases.',
        '<strong>CI/CD Pipelines:</strong> Set up and manage continuous integration and continuous deployment (CI/CD) pipelines for multiple applications.',
        '<strong>Data &amp; Model Management:</strong> Manage complex datasets, track model experimentation, enable model automation, and build scalable machine learning pipelines.',
        '<strong>API &amp; Service Hosting:</strong> Host RESTful and Python Flask APIs using Nginx, Apache with Gunicorn services, or IIS servers in Linux, Ubuntu, and Windows environments.',
        '<strong>Collaboration &amp; Mentorship:</strong> Evangelize DevOps best practices across data science and engineering teams, troubleshoot server and systems-level issues alongside deep learning engineers, and mentor ML engineers on basic DevOps functions.'
      ],
      qualifications: [
        '4 to 9 years of relevant experience in DevOps, cloud/server infrastructure, or ML deployment workflows.',
        'Strong hands-on experience with Docker and Kubernetes (K8s).',
        'Proficiency in hosting Python Flask / RESTful APIs with Nginx, Apache with Gunicorn, or IIS.',
        'Database programming skills using SQL flavors such as MySQL or PostgreSQL.',
        'Sound knowledge of Git for source code management.',
        'Strong familiarity with Linux, Ubuntu, and Windows operating system environments.'
      ],
      niceToHave: [
        'Basic knowledge of MLOps, machine learning workflows, and data science libraries such as Pandas, scikit-learn, PyTorch, OpenCV, and ONNX Runtime.'
      ],
      skills: ['Docker', 'Kubernetes', 'CI/CD', 'Python', 'Flask APIs', 'Nginx', 'Gunicorn', 'Apache', 'Linux / Ubuntu', 'MySQL', 'PostgreSQL', 'Git', 'MLOps']
    },

    'dot-net-developer': {
      id: 'dot-net-developer',
      code: 'PRISMA-CAREER-02',
      title: 'Dot Net Developer',
      department: 'Enterprise Software Engineering',
      badge: 'Software Engineering',
      location: 'Mumbai, Maharashtra, India',
      shortLocation: 'Mumbai, India',
      type: 'Full-Time, Permanent',
      workMode: 'On-site (Work from Office)',
      experience: '2 - 4 Years',
      expOption: '2-5',
      sourceUrl: 'https://www.prisma.ai/career/dot-net-developer',
      heroSubtitle: 'Write clean, scalable .NET code and build Windows, Web, and API applications using .NET Core, ASP.NET MVC, C#, and SQL Server in Mumbai.',
      overview: [
        'Prisma AI is looking for a <strong>Dot Net Developer</strong> in Mumbai to design, build, and maintain enterprise Windows and Web applications.',
        'You will write clean, scalable code using .NET languages, create software prototypes, develop client displays and user interfaces, and collaborate closely with software engineering teams on technical specifications and architecture.'
      ],
      responsibilities: [
        'Write clean, scalable code using .NET programming languages.',
        'Develop technical interfaces, specifications, and application architecture.',
        'Use and adapt existing web applications to support evolving product requirements.',
        'Create and test software prototypes.',
        'Develop client displays and user interfaces.',
        'Assist software personnel in handling project-related work and other technical requirements.',
        'Coordinate and collaborate with other software professionals and developers.'
      ],
      qualifications: [
        'Bachelor\'s degree in Computer Science, Information Technology, or a related field (or equivalent work experience).',
        '2 to 4 years of hands-on software development experience in .NET.',
        'Strong expertise in Windows &amp; Web Applications, ASP.NET MVC, .NET Core, and C#.',
        'Proficiency in HTML5, CSS3, JavaScript, jQuery, Bootstrap, Web API, Web Services, WPF, and WCF.',
        'Strong database skills in SQL Server (2014 and above), MySQL, and PostgreSQL.'
      ],
      niceToHave: [
        'Experience with Docker containerization and cloud development.'
      ],
      skills: ['C#', '.NET Core', 'ASP.NET MVC', 'Web API', 'WCF / WPF', 'HTML5 / CSS3', 'JavaScript', 'jQuery', 'Bootstrap', 'SQL Server', 'MySQL', 'PostgreSQL', 'Docker']
    },

    'machine-learning-developer': {
      id: 'machine-learning-developer',
      code: 'PRISMA-CAREER-03',
      title: 'Machine Learning Developer',
      department: 'AI Research & Computer Vision',
      badge: 'AI & Computer Vision',
      location: 'Mumbai, Maharashtra, India',
      shortLocation: 'Mumbai, India',
      type: 'Full-Time, Permanent',
      workMode: 'On-site (Work from Office)',
      experience: '2 - 4 Years',
      expOption: '2-5',
      sourceUrl: 'https://www.prisma.ai/career/machine-learning-developer',
      heroSubtitle: 'Transform data science prototypes into scalable production machine learning and computer vision systems powering Prisma AI’s Gryphos platform.',
      overview: [
        'Join Prisma AI in Mumbai as a <strong>Machine Learning Developer</strong> to design and deploy machine learning and deep learning models for real-world computer vision and visual intelligence applications.',
        'You will study and transform data science prototypes into scalable production architecture, research and implement ML/DL algorithms, and collaborate with engineering and DevOps teams for production integration.'
      ],
      responsibilities: [
        '<strong>Study &amp; Transform Prototypes:</strong> Take data science prototypes and transform them into scalable architecture.',
        '<strong>System Design:</strong> Design end-to-end machine learning systems and applications according to business and technical requirements.',
        '<strong>Algorithm Implementation:</strong> Research and implement appropriate machine learning and deep learning algorithms, tools, and frameworks.',
        '<strong>Data Management:</strong> Select appropriate datasets and data representation methods for model training.',
        '<strong>Experimentation &amp; Testing:</strong> Run machine learning tests, execute experiments, and perform statistical analysis to fine-tune model performance based on test results.',
        '<strong>Model Maintenance &amp; Integration:</strong> Train, retrain, and optimize systems when necessary, extend existing ML libraries and frameworks, and collaborate with engineering and DevOps teams to deploy solutions into production.'
      ],
      qualifications: [
        '2 to 4 years of industry experience in Machine Learning, Deep Learning, and Computer Vision.',
        'Strong proficiency in Python along with a solid foundation in Data Structures &amp; Algorithms.',
        'Hands-on experience with deep learning frameworks including PyTorch and TensorFlow.',
        'Experience with Computer Vision and OpenCV (strongly preferred).'
      ],
      niceToHave: [
        'Familiarity with containerization using Docker and cloud platforms such as AWS or Microsoft Azure.'
      ],
      skills: ['Python', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'OpenCV', 'PyTorch', 'TensorFlow', 'Docker', 'AWS / Azure']
    },

    'executive-assistant-(ea)': {
      id: 'executive-assistant-(ea)',
      code: 'PRISMA-CAREER-04',
      title: 'Executive Assistant (EA)',
      department: 'Executive Office & Administration',
      badge: 'Executive Support',
      location: 'Mumbai, Maharashtra, India',
      shortLocation: 'Mumbai, India',
      type: 'Full-Time, Permanent',
      workMode: 'On-site (Work from Office)',
      experience: '2 - 6 Years',
      expOption: '2-5',
      sourceUrl: 'https://www.prisma.ai/career/executive-assistant-(ea)',
      heroSubtitle: 'Support the CMD/CEO with calendar management, executive communications, travel logistics, corporate reporting, and office operations in Mumbai.',
      overview: [
        'Prisma AI is seeking an organized, proactive <strong>Executive Assistant (EA)</strong> to support the CMD/CEO in Mumbai.',
        'You will act as a key coordination point between executive leadership, internal teams, clients, and external stakeholders while managing engagement schedules, travel logistics, executive documentation, and office operations.'
      ],
      responsibilities: [
        '<strong>Calendar &amp; Schedule Management:</strong> Manage the CMD/CEO\'s engagement calendar, schedule meetings, set up appointments, and ensure timely reminders for priority tasks.',
        '<strong>Communication &amp; Coordination:</strong> Act as the primary point of contact between executives, internal employees, clients, and external stakeholders/partners, managing information flow accurately and professionally.',
        '<strong>Travel &amp; Logistics:</strong> Coordinate and make comprehensive travel and accommodation arrangements in conjunction with internal travel desks or providers.',
        '<strong>Reporting &amp; Documentation:</strong> Track daily/periodic expenses, take meeting minutes, and prepare structured weekly, monthly, or quarterly reports.',
        '<strong>Correspondence &amp; Formatting:</strong> Format information for internal and external communication, including drafting memos, emails, presentations, and reports.',
        '<strong>Office &amp; Administrative Operations:</strong> Screen and direct phone calls, organize and maintain office filing systems, oversee clerical staff performance, and monitor office supply inventory.'
      ],
      qualifications: [
        'Graduate degree (MBA or relevant advanced coursework preferred).',
        '2 to 6 years of professional experience working as an Executive Assistant or in a secretarial/administrative support role.',
        'Exceptional time management and multi-tasking capabilities, with analytical thinking and meticulous attention to detail.',
        'Strong verbal and written communication skills along with stakeholder management skills.',
        'Proficiency in office automation tools, calendar software, and corporate reporting.'
      ],
      niceToHave: [
        'Prior experience supporting executive leadership in a fast-paced technology organization.'
      ],
      skills: ['Calendar Management', 'Stakeholder Coordination', 'Executive Correspondence', 'Travel & Logistics', 'Expense & MIS Reporting', 'Meeting Minutes', 'Office Operations']
    },

    'video-editor': {
      id: 'video-editor',
      code: 'PRISMA-CAREER-05',
      title: 'Video Editor',
      department: 'Brand, Media & Creative',
      badge: 'Creative & Video Production',
      location: 'Mumbai, Maharashtra, India',
      shortLocation: 'Mumbai, India',
      type: 'Full-Time, Permanent',
      workMode: 'On-site (Work from Office)',
      experience: '2 - 4 Years',
      expOption: '2-5',
      sourceUrl: 'https://www.prisma.ai/career/video-editor',
      heroSubtitle: 'Edit HD videos using Adobe Premiere Pro and AI-based video editing tools, crafting visual stories optimized for web and social media platforms.',
      overview: [
        'Prisma AI is looking for a <strong>Video Editor</strong> in Mumbai to edit high-definition videos using Adobe Premiere Pro alongside AI-based video editing applications.',
        'You will handle post-production enhancements, leverage AI-driven editing tools, optimize video assets for web and social media, and maintain organized project libraries.'
      ],
      responsibilities: [
        '<strong>Video Editing &amp; Production:</strong> Edit high-definition (HD) videos using professional software such as Adobe Premiere Pro alongside AI-based video editing applications.',
        '<strong>Post-Production Enhancement:</strong> Implement color correction, sound design, visual transitions, and special effects.',
        '<strong>AI Tool Integration:</strong> Leverage AI-driven video editing features (e.g., auto-color correction, scene recognition) to streamline and optimize the production process.',
        '<strong>Collaboration &amp; Delivery:</strong> Work closely with team members to meet target project goals, brand guidelines, and tight deadlines.',
        '<strong>Platform Optimization:</strong> Format and optimize video assets specifically for web and social media platforms.',
        '<strong>Asset Management:</strong> Maintain clean, structured, and well-organized video files and project libraries.'
      ],
      qualifications: [
        '2 to 4 years of professional video editing experience.',
        'Strong, demonstrable experience using Adobe Premiere Pro and the Adobe Creative Cloud ecosystem.',
        'Hands-on experience or familiarity with modern AI-based video editing tools and automation features.',
        'Solid understanding of digital video formats, codecs, and standard HD/multimedia specifications.',
        'Strong creative thinking, storytelling capabilities, and clear communication skills.'
      ],
      niceToHave: [
        'Prior experience with motion graphics and Adobe After Effects.'
      ],
      skills: ['Adobe Premiere Pro', 'Adobe Creative Cloud', 'AI Video Editing Tools', 'Color Correction', 'Sound Design', 'Adobe After Effects', 'HD Video Formats & Codecs']
    },

    'senior-it-support': {
      id: 'senior-it-support',
      code: 'PRISMA-CAREER-06',
      title: 'Senior IT Support',
      department: 'IT Infrastructure & Support',
      badge: 'IT Operations & Support',
      location: 'Andheri East, Mumbai, Maharashtra, India',
      shortLocation: 'Andheri East, Mumbai',
      type: 'Full-Time, Permanent',
      workMode: 'On-site (Mon–Fri, 09:30 AM – 06:30 PM)',
      experience: '5+ Years',
      expOption: '4-9',
      sourceUrl: 'https://www.prisma.ai/career/senior-it-support',
      heroSubtitle: 'Deliver L1/L2 IT support, administer Active Directory and Group Policies, maintain LAN/WAN/VPN networks, and oversee Windows/Linux servers in Andheri East, Mumbai.',
      overview: [
        'Prisma AI is hiring a <strong>Senior IT Support</strong> engineer at our Andheri East, Mumbai office (Monday to Friday, 09:30 AM to 06:30 PM with flexible start times up to 10:30 AM).',
        'You will own end-user IT support within defined SLAs, manage Active Directory user accounts and GPOs, troubleshoot LAN/WAN/Wi-Fi/VPN infrastructure, and administer Windows and Linux servers.'
      ],
      responsibilities: [
        '<strong>End-User IT Support:</strong> Provide L1/L2 technical support for desktops, laptops, printers, scanners, and peripherals; troubleshoot Windows OS, Microsoft Office, corporate email, VPN, and connectivity issues within defined SLAs; escalate complex issues to secondary teams.',
        '<strong>Active Directory &amp; User Management:</strong> Create, modify, disable, and manage user accounts in Active Directory (AD); handle password resets, account lockouts, group memberships, access permissions, GPOs, DNS, DHCP, LDAP, domain-joining, and secure onboarding/offboarding.',
        '<strong>Network &amp; Infrastructure Support:</strong> Troubleshoot LAN, WAN, Wi-Fi, VPN, and internet connectivity; support switches, routers, firewalls, access points, and cabling; configure IPs, DNS, VLANs, and network shares; monitor outages and coordinate with ISPs/vendors.',
        '<strong>Server &amp; System Administration:</strong> Provide administration and troubleshooting for Windows and Linux servers; monitor performance, disk space, event logs, and availability; manage centralized storage, file shares, folder permissions, patching, deployments, and asset lifecycle.'
      ],
      qualifications: [
        '5+ years of relevant experience in corporate IT support, Active Directory administration, and infrastructure operations.',
        'Strong hands-on experience troubleshooting Windows operating systems, Microsoft Office, corporate email, and VPN connectivity.',
        'Deep knowledge of Active Directory (AD), Group Policy Objects (GPO), DNS, DHCP, and LDAP.',
        'Proven experience supporting LAN/WAN networking, switches, routers, firewalls, access points, and VLAN configurations.',
        'Experience administering and maintaining Windows and Linux servers, centralized storage, and routine patching.'
      ],
      niceToHave: [
        'IT networking or security certifications and experience managing enterprise IT asset lifecycles.'
      ],
      skills: ['Active Directory', 'GPO / DNS / DHCP / LDAP', 'Windows & Linux Servers', 'LAN / WAN / Wi-Fi / VPN', 'Firewalls & Switches', 'Microsoft Office & Email', 'L1/L2 SLA Support']
    }
  };

  // Support backward-compatible slug alias without duplicating entries in dropdowns
  const ROLE_ALIASES = {
    'executive-assistant': 'executive-assistant-(ea)'
  };

  function resolveRoleKey(rawKey) {
    if (!rawKey) return 'sr-devops-engineer';
    const normalized = rawKey.toLowerCase();
    const mapped = ROLE_ALIASES[normalized] || normalized;
    return PRISMA_JOBS[mapped] ? mapped : 'sr-devops-engineer';
  }

  // --- STATE ---
  let currentRoleId = 'sr-devops-engineer';
  let uploadedFile = null;

  // --- GET ACTIVE ROLE FROM URL ---
  function getRoleFromURL() {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get('role');
    if (roleParam) {
      return resolveRoleKey(roleParam);
    }
    const pathname = window.location.pathname.toLowerCase();
    for (const key of Object.keys(PRISMA_JOBS)) {
      if (pathname.includes(key)) {
        return key;
      }
    }
    return 'sr-devops-engineer';
  }

  // --- RENDER JOB DETAIL CONTENT ---
  function renderJobDetails(roleId) {
    const resolvedId = resolveRoleKey(roleId);
    const job = PRISMA_JOBS[resolvedId];
    currentRoleId = job.id;

    // Update document title & metadata
    document.title = `${job.title} | Careers at Prisma AI`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', `${job.title} at Prisma AI (${job.location}). ${job.heroSubtitle}`);
    }

    // Breadcrumb
    const breadcrumbCurrent = document.getElementById('jdBreadcrumbCurrent');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = job.title;

    // Hero Section
    const heroBadge = document.getElementById('jdHeroBadge');
    if (heroBadge) heroBadge.textContent = job.badge;

    const heroTitle = document.getElementById('jdHeroTitle');
    if (heroTitle) {
      heroTitle.innerHTML = `${job.title} <em>Opening</em>`;
    }

    const heroMetaLocation = document.getElementById('jdMetaLocation');
    if (heroMetaLocation) heroMetaLocation.textContent = job.location;

    const heroMetaType = document.getElementById('jdMetaType');
    if (heroMetaType) heroMetaType.textContent = job.type;

    const heroMetaExp = document.getElementById('jdMetaExperience');
    if (heroMetaExp) heroMetaExp.textContent = job.experience;

    const heroMetaDept = document.getElementById('jdMetaDepartment');
    if (heroMetaDept) heroMetaDept.textContent = job.department;

    // Overview Prose
    const overviewContainer = document.getElementById('jdOverviewContent');
    if (overviewContainer && job.overview) {
      overviewContainer.innerHTML = job.overview.map(p => `<p>${p}</p>`).join('');
    }

    // Responsibilities List
    const respList = document.getElementById('jdResponsibilitiesList');
    if (respList && job.responsibilities) {
      respList.innerHTML = job.responsibilities.map(item => `
        <li>
          <span class="jd-check-icon"><i class="bi bi-check-lg"></i></span>
          <div>${item}</div>
        </li>
      `).join('');
    }

    // Qualifications List
    const qualList = document.getElementById('jdQualificationsList');
    if (qualList && job.qualifications) {
      qualList.innerHTML = job.qualifications.map(item => `
        <li>
          <span class="jd-check-icon"><i class="bi bi-check2-circle"></i></span>
          <div>${item}</div>
        </li>
      `).join('');
    }

    // Nice to Have
    const niceCard = document.getElementById('jdNiceToHaveCard');
    const niceList = document.getElementById('jdNiceToHaveList');
    if (niceCard && niceList) {
      if (job.niceToHave && job.niceToHave.length > 0) {
        niceCard.style.display = 'block';
        niceList.innerHTML = job.niceToHave.map(item => `
          <li>
            <span class="jd-check-icon"><i class="bi bi-stars"></i></span>
            <div>${item}</div>
          </li>
        `).join('');
      } else {
        niceCard.style.display = 'none';
      }
    }

    // Tech Stack / Skills Chips
    const techGrid = document.getElementById('jdTechGrid');
    if (techGrid && job.skills) {
      techGrid.innerHTML = job.skills.map(skill => `
        <span class="jd-tech-pill"><i class="bi bi-code-slash"></i> ${skill}</span>
      `).join('');
    }

    // Sidebar Specs Table
    const sideRole = document.getElementById('jdSideRole');
    if (sideRole) sideRole.textContent = job.title;

    const sideDept = document.getElementById('jdSideDept');
    if (sideDept) sideDept.textContent = job.department;

    const sideLoc = document.getElementById('jdSideLoc');
    if (sideLoc) sideLoc.textContent = job.shortLocation || job.location;

    const sideType = document.getElementById('jdSideType');
    if (sideType) sideType.textContent = job.type;

    const sideExp = document.getElementById('jdSideExp');
    if (sideExp) sideExp.textContent = job.experience;

    const sideWorkMode = document.getElementById('jdSideWorkMode');
    if (sideWorkMode) sideWorkMode.textContent = job.workMode;

    // Sidebar HR mailto link
    const sideHrLink = document.getElementById('jdSideHrEmail');
    if (sideHrLink) {
      const subject = encodeURIComponent(`Application - ${job.title}`);
      sideHrLink.href = `mailto:hr@prisma.ai?subject=${subject}`;
    }

    // Related Jobs list in sidebar (filter out current job)
    const relatedContainer = document.getElementById('jdRelatedJobsList');
    if (relatedContainer) {
      const otherKeys = Object.keys(PRISMA_JOBS).filter(key => key !== currentRoleId);
      relatedContainer.innerHTML = otherKeys.map(key => {
        const item = PRISMA_JOBS[key];
        return `
          <a class="jd-related-item" href="job-detail.html?role=${encodeURIComponent(item.id)}">
            <h5>${item.title}</h5>
            <span>${item.shortLocation} &bull; ${item.experience}</span>
          </a>
        `;
      }).join('');
    }

    // Update Role select dropdown & experience dropdown in Apply Modal
    populateRoleDropdown(currentRoleId);
    syncModalForRole(currentRoleId);
  }

  // --- POPULATE ROLE DROPDOWN IN MODAL ---
  function populateRoleDropdown(selectedId) {
    const roleSelect = document.getElementById('applyJobRole');
    if (!roleSelect) return;

    roleSelect.innerHTML = Object.keys(PRISMA_JOBS).map(key => {
      const job = PRISMA_JOBS[key];
      const isSelected = key === selectedId ? 'selected' : '';
      return `<option value="${job.id}" ${isSelected}>${job.title} (${job.shortLocation})</option>`;
    }).join('');
  }

  // --- SYNC MODAL SUBTITLE & RECOMMENDED EXPERIENCE ---
  function syncModalForRole(roleId) {
    const job = PRISMA_JOBS[resolveRoleKey(roleId)];
    if (!job) return;

    const roleSubtitle = document.getElementById('jdModalRoleSubtitle');
    if (roleSubtitle) {
      roleSubtitle.textContent = `Applying for: ${job.title} — ${job.location}`;
    }

    const expSelect = document.getElementById('applyExp');
    if (expSelect && job.expOption) {
      expSelect.value = job.expOption;
    }
  }

  // --- MODAL CONTROLLER ---
  function openApplyModal(roleId) {
    const modal = document.getElementById('jobApplyModal');
    if (!modal) return;

    const targetRole = resolveRoleKey(roleId || currentRoleId);
    const roleSelect = document.getElementById('applyJobRole');
    if (roleSelect) roleSelect.value = targetRole;
    syncModalForRole(targetRole);

    // Reset views
    const formView = document.getElementById('jdModalFormView');
    const successView = document.getElementById('jdModalSuccessView');
    if (formView) formView.style.display = 'block';
    if (successView) {
      successView.classList.remove('active');
      successView.style.display = 'none';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      const firstNameInput = document.getElementById('applyFirstName');
      if (firstNameInput) firstNameInput.focus();
    }, 150);
  }

  function closeApplyModal() {
    const modal = document.getElementById('jobApplyModal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // --- RESUME UPLOADER HANDLER ---
  function setupFileUploader() {
    const dropzone = document.getElementById('jdDropzone');
    const fileInput = document.getElementById('applyResume');
    const selectedPill = document.getElementById('jdFileSelected');
    const fileNameEl = document.getElementById('jdFileName');
    const fileSizeEl = document.getElementById('jdFileSize');
    const fileRemoveBtn = document.getElementById('jdFileRemove');

    if (!dropzone || !fileInput) return;

    function handleFile(file) {
      if (!file) return;

      const validExtensions = ['.pdf', '.doc', '.docx'];
      const fileExt = '.' + file.name.split('.').pop().toLowerCase();
      if (!validExtensions.includes(fileExt)) {
        showToast('Please upload a PDF or Word document (.pdf, .doc, .docx).', 'error');
        fileInput.value = '';
        return;
      }

      const maxSize = 10 * 1024 * 1024;
      if (file.size > maxSize) {
        showToast('File size exceeds 10MB limit. Please upload a smaller file.', 'error');
        fileInput.value = '';
        return;
      }

      uploadedFile = file;

      if (fileNameEl) fileNameEl.textContent = file.name;
      if (fileSizeEl) {
        const sizeKb = (file.size / 1024).toFixed(1);
        fileSizeEl.textContent = sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
      }
      if (selectedPill) selectedPill.classList.add('active');
      dropzone.style.display = 'none';

      showToast(`Attached resume: ${file.name}`, 'info');
    }

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
      }
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('dragover');
      });
    });

    dropzone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt.files && dt.files[0]) {
        handleFile(dt.files[0]);
      }
    });

    if (fileRemoveBtn) {
      fileRemoveBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadedFile = null;
        fileInput.value = '';
        if (selectedPill) selectedPill.classList.remove('active');
        dropzone.style.display = 'block';
      });
    }
  }

  // --- FORM SUBMISSION CONTROLLER ---
  function setupApplicationForm() {
    const form = document.getElementById('jobApplyForm');
    const submitBtn = document.getElementById('applySubmitBtn');
    if (!form || !submitBtn) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const firstName = document.getElementById('applyFirstName')?.value.trim();
      const lastName = document.getElementById('applyLastName')?.value.trim();
      const email = document.getElementById('applyEmail')?.value.trim();
      const phone = document.getElementById('applyPhone')?.value.trim();
      const roleSelect = document.getElementById('applyJobRole');
      const selectedRoleKey = resolveRoleKey(roleSelect ? roleSelect.value : currentRoleId);
      const job = PRISMA_JOBS[selectedRoleKey];

      if (!firstName) {
        showToast('Please enter your first name.', 'error');
        document.getElementById('applyFirstName')?.focus();
        return;
      }
      if (!lastName) {
        showToast('Please enter your last name.', 'error');
        document.getElementById('applyLastName')?.focus();
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        document.getElementById('applyEmail')?.focus();
        return;
      }
      if (!phone || phone.length < 8) {
        showToast('Please enter a valid phone number.', 'error');
        document.getElementById('applyPhone')?.focus();
        return;
      }
      if (!uploadedFile) {
        showToast('Please upload your resume to complete application.', 'error');
        return;
      }

      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        const appId = 'PRISMA-' + Math.floor(100000 + Math.random() * 900000);

        const successCandidate = document.getElementById('jdSuccessCandidate');
        if (successCandidate) successCandidate.textContent = `${firstName} ${lastName}`;

        const successRole = document.getElementById('jdSuccessRole');
        if (successRole) successRole.textContent = job.title;

        const successEmail = document.getElementById('jdSuccessEmail');
        if (successEmail) successEmail.textContent = email;

        const successAppId = document.getElementById('jdSuccessAppId');
        if (successAppId) successAppId.textContent = appId;

        const fallbackMail = document.getElementById('jdFallbackMailLink');
        if (fallbackMail) {
          const subject = encodeURIComponent(`Application: ${job.title} - ${firstName} ${lastName} [${appId}]`);
          const body = encodeURIComponent(
            `Dear Prisma AI Talent Team,\n\n` +
            `I have submitted my application for the position of ${job.title} (Reference: ${appId}).\n\n` +
            `Candidate Details:\n` +
            `- Name: ${firstName} ${lastName}\n` +
            `- Email: ${email}\n` +
            `- Phone: ${phone}\n` +
            `- Role: ${job.title}\n\n` +
            `Please find my resume attached.\n\n` +
            `Best regards,\n${firstName} ${lastName}`
          );
          fallbackMail.href = `mailto:hr@prisma.ai?subject=${subject}&body=${body}`;
        }

        const formView = document.getElementById('jdModalFormView');
        const successView = document.getElementById('jdModalSuccessView');
        if (formView) formView.style.display = 'none';
        if (successView) {
          successView.style.display = 'block';
          successView.classList.add('active');
        }

        showToast('Application submitted successfully!', 'success');
      }, 900);
    });
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message, type = 'info') {
    let container = document.getElementById('jdToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'jdToastContainer';
      container.className = 'jd-toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'jd-toast';

    let icon = '<i class="bi bi-info-circle-fill"></i>';
    if (type === 'success') icon = '<i class="bi bi-check-circle-fill" style="color: #10b981;"></i>';
    if (type === 'error') icon = '<i class="bi bi-exclamation-triangle-fill" style="color: #ef4444;"></i>';

    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3800);
  }

  // --- SOCIAL SHARING & CLIPBOARD ---
  function setupShareActions() {
    const copyBtn = document.getElementById('jdShareCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            showToast('Job opening link copied to clipboard!', 'success');
          }).catch(() => {
            promptCopyFallback(url);
          });
        } else {
          promptCopyFallback(url);
        }
      });
    }

    const linkedInBtn = document.getElementById('jdShareLinkedInBtn');
    if (linkedInBtn) {
      linkedInBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'width=600,height=500');
      });
    }

    const twitterBtn = document.getElementById('jdShareTwitterBtn');
    if (twitterBtn) {
      twitterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`Career opening at @prisma_ai: ${document.title}`);
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank', 'width=600,height=500');
      });
    }

    const whatsappBtn = document.getElementById('jdShareWhatsAppBtn');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`Check out this role at Prisma AI: ${document.title}\n${url}`);
        window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
      });
    }
  }

  function promptCopyFallback(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast('Job opening link copied to clipboard!', 'success');
    } catch (err) {
      window.prompt('Copy job URL:', text);
    }
    document.body.removeChild(tempInput);
  }

  // --- INITIALIZATION ---
  function init() {
    const roleId = getRoleFromURL();
    renderJobDetails(roleId);

    setupFileUploader();
    setupApplicationForm();
    setupShareActions();

    document.querySelectorAll('[data-action="open-apply-modal"]').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const role = this.getAttribute('data-role') || currentRoleId;
        openApplyModal(role);
      });
    });

    document.querySelectorAll('[data-action="close-apply-modal"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        closeApplyModal();
      });
    });

    const modalOverlay = document.getElementById('jobApplyModal');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
          closeApplyModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeApplyModal();
      }
    });

    const roleSelect = document.getElementById('applyJobRole');
    if (roleSelect) {
      roleSelect.addEventListener('change', function () {
        syncModalForRole(this.value);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.PrismaJobDetail = {
    openModal: openApplyModal,
    closeModal: closeApplyModal,
    renderRole: renderJobDetails,
    getJobs: () => PRISMA_JOBS
  };

})();

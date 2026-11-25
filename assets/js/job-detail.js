/* ==========================================================================
   Prisma AI — Job Detail & Application Modal Controller
   Standalone Vanilla JS (ES6+) — Dedicated to Job Detail & Careers Workflow
   Supports Dynamic Role Switching, Modal Interaction, File Validation & Share
   ========================================================================== */

(function () {
  'use strict';

  // --- COMPREHENSIVE JOB OPENINGS DATABASE ---
  const PRISMA_JOBS = {
    'sr-devops-engineer': {
      id: 'sr-devops-engineer',
      code: 'PRISMA-ENG-DEVOPS-02',
      title: 'Sr. DevOps Engineer',
      department: 'Core Platform & AI Infrastructure',
      badge: 'Engineering & Infrastructure',
      location: 'Andheri East, Mumbai, Maharashtra, India',
      type: 'Full-Time, Permanent',
      experience: '6 - 9 Years',
      posted: 'Active Opening (Nov 2026)',
      salary: 'Competitive & Performance Bonuses',
      heroSubtitle: 'Architect, automate and scale resilient cloud and on-premises infrastructure powering enterprise-grade visual AI and high-throughput computer vision deployments across 6 continents.',
      overview: [
        'Prisma AI is seeking an exceptional <strong>Senior DevOps Engineer</strong> to own and scale the foundational infrastructure powering our world-class visual AI and cognitive neural platforms.',
        'In this pivotal role, you will collaborate with our Deep Learning, Computer Vision, and Enterprise Software Engineering teams to design, deploy, and optimize scalable, highly available systems for mission-critical applications including airport biometrics, smart highway surveillance, banking authentication, and secure access vaults.',
        'You will lead container orchestration across Kubernetes clusters, establish automated zero-downtime CI/CD workflows, manage high-throughput MLOps pipelines (GPU model serving and inference acceleration), and enforce strict DevSecOps standards.'
      ],
      responsibilities: [
        '<strong>CI/CD & Pipeline Automation:</strong> Design, build, and optimize end-to-end CI/CD pipelines (GitLab CI, GitHub Actions, Jenkins) for multiple microservices, ensuring automated testing, linting, packaging, and zero-downtime production releases.',
        '<strong>Container Orchestration:</strong> Orchestrate, deploy, and scale production container workloads using Docker and Kubernetes (EKS / on-premises clusters), managing Helm charts, ingress controllers, and autoscaling policies.',
        '<strong>MLOps & Model Serving Infrastructure:</strong> Partner with deep learning engineers to architect high-throughput model serving infrastructure (NVIDIA Triton, TensorRT, TorchServe) with dynamic GPU resource allocation and experiment tracking.',
        '<strong>Web & API Server Administration:</strong> Deploy, tune, and manage reverse proxies and WSGI/ASGI gateways (Nginx, Apache, Gunicorn, Uvicorn) for low-latency RESTful APIs and gRPC microservices.',
        '<strong>Linux Systems & Performance Profiling:</strong> Deep troubleshooting of server, networking, and storage bottlenecks across production Linux environments (Ubuntu, CentOS, Debian).',
        '<strong>Infrastructure as Code (IaC):</strong> Maintain automated cloud and edge provisioning using Terraform and Ansible across AWS and hybrid on-premises server environments.',
        '<strong>Observability & Site Reliability (SRE):</strong> Implement unified telemetry, monitoring, and proactive alerting using Prometheus, Grafana, and the ELK/EFK stack to guarantee 99.99% system availability.',
        '<strong>Database & Cache Reliability:</strong> Maintain database replication, backups, security patching, and query optimization across PostgreSQL, MySQL, and Redis caches.',
        '<strong>Security & DevSecOps:</strong> Implement secrets management (HashiCorp Vault), SSL/TLS lifecycle automation, vulnerability scanning, and IAM least-privilege policies.',
        '<strong>Technical Leadership:</strong> Evangelize DevOps best practices across engineering squads and mentor junior team members.'
      ],
      qualifications: [
        'Bachelor\'s or Master\'s degree in Computer Science, Information Technology, Engineering, or equivalent practical experience.',
        '6 to 9 years of hands-on experience in DevOps, Cloud Engineering, Site Reliability Engineering (SRE), or Systems Administration.',
        'Deep command of Linux operating systems, shell/Bash scripting, and system internals.',
        'Advanced hands-on expertise with Docker containerization and Kubernetes cluster administration.',
        'Strong proficiency with Amazon Web Services (AWS) ecosystem: EC2, EKS, VPC, S3, IAM, CloudFront, Route 53, and CloudWatch.',
        'Solid background managing web servers and WSGI services (Nginx, Gunicorn, Apache) for Python/Flask/FastAPI applications.',
        'Proven expertise administering relational databases (MySQL, PostgreSQL) and basic query optimization.',
        'Proficiency in Git version control and modern branching strategies (Gitflow, trunk-based development).'
      ],
      niceToHave: [
        'Hands-on exposure to MLOps frameworks (Kubeflow, MLflow, or Triton Inference Server) and GPU cluster scheduling.',
        'Industry certifications such as CKA (Certified Kubernetes Administrator) or AWS Certified DevOps Engineer - Professional.',
        'Experience with Infrastructure as Code using Terraform or Ansible.'
      ],
      skills: ['Docker', 'Kubernetes', 'AWS', 'Linux / Bash', 'CI/CD Pipelines', 'Python', 'Nginx', 'Gunicorn', 'PostgreSQL', 'Prometheus & Grafana', 'Terraform', 'MLOps Basics']
    },

    'technology-architect': {
      id: 'technology-architect',
      code: 'PRISMA-ENG-ARCH-01',
      title: 'Technology Architect',
      department: 'Engineering & Software Architecture',
      badge: 'Core Architecture',
      location: 'Mumbai, Maharashtra, India',
      type: 'Full-Time, Permanent',
      experience: '8 - 12 Years',
      posted: 'Active Opening',
      salary: 'Top Tier & Leadership Incentives',
      heroSubtitle: 'Lead the overarching technical vision, system design, and high-concurrency architecture for Prisma AI\'s proprietary visual intelligence algorithms and global enterprise platforms.',
      overview: [
        'Prisma AI is looking for a visionary <strong>Technology Architect</strong> to lead the architectural blueprints for next-generation visual artificial intelligence platforms.',
        'You will bridge core AI research algorithms with robust, fault-tolerant enterprise software, ensuring seamless scalability for real-time video processing across thousands of concurrent enterprise streams.',
        'You will guide technical leads, define cross-platform API standards, and ensure high availability, data security, and unmatched processing speeds.'
      ],
      responsibilities: [
        '<strong>System Architecture:</strong> Define multi-tier, distributed software architecture capable of processing real-time video feeds with sub-second latency.',
        '<strong>Technology Roadmap:</strong> Select modern frameworks, databases, and message brokers (Kafka, RabbitMQ, Redis) for high-scale enterprise deployments.',
        '<strong>API & Protocol Standards:</strong> Architect secure RESTful, gRPC, and WebSocket interfaces connecting edge AI cameras to central computing clusters.',
        '<strong>Architecture Governance:</strong> Perform architectural reviews, guide database design, and enforce enterprise security standards.'
      ],
      qualifications: [
        '8+ years of experience in distributed systems design, cloud-native architecture, and high-load backend engineering.',
        'Deep expertise in Python, C++, Go, or .NET Core in distributed environments.',
        'Expertise with message brokers (Apache Kafka, RabbitMQ) and distributed caching (Redis).',
        'Proven history of designing high-availability systems deployed across cloud and on-premises environments.'
      ],
      niceToHave: [
        'Experience with real-time video streaming protocols (RTSP, WebRTC, HLS).',
        'Enterprise architecture certifications (TOGAF, AWS Solutions Architect Professional).'
      ],
      skills: ['Distributed Systems', 'Cloud Architecture', 'Python / C++', 'Microservices', 'Kafka', 'Kubernetes', 'High Concurrency', 'Redis', 'Security Architecture']
    },

    'machine-learning-developer': {
      id: 'machine-learning-developer',
      code: 'PRISMA-AI-ML-04',
      title: 'Machine Learning Developer',
      department: 'AI Research & Computer Vision',
      badge: 'AI & Data Science',
      location: 'Mumbai, Maharashtra, India',
      type: 'Full-Time, Permanent',
      experience: '2 - 5 Years',
      posted: 'Active Opening',
      salary: 'Competitive & Research Grants',
      heroSubtitle: 'Design, train, and optimize state-of-the-art computer vision models for face biometric verification, object classification, behavior analysis, and spatial tracking.',
      overview: [
        'Join Prisma AI\'s world-renowned AI lab to advance proprietary computer vision models that power smart airports, safe highways, and biometric banking.',
        'You will train neural networks, perform hyperparameter optimization, quantize models for edge devices, and deploy models into production inference pipelines.'
      ],
      responsibilities: [
        '<strong>Model Training & Experimentation:</strong> Train, evaluate, and fine-tune convolutional neural networks (CNNs) and transformer models for visual recognition.',
        '<strong>Computer Vision Algorithms:</strong> Implement advanced OpenCV routines, image pre-processing, data augmentation, and segmentation pipelines.',
        '<strong>Edge Optimization:</strong> Quantize and optimize models using TensorRT, ONNX, and OpenVINO for real-time edge inference on GPUs and NPUs.'
      ],
      qualifications: [
        '2 to 5 years of practical experience with computer vision and deep learning.',
        'Proficiency in Python and deep learning frameworks (PyTorch, TensorFlow, OpenCV).',
        'Solid foundation in linear algebra, statistics, and neural network architectures (YOLO, ResNet, ViT).'
      ],
      niceToHave: [
        'Publications or patents in computer vision conferences (CVPR, ICCV, ECCV).',
        'Experience optimizing deep learning models for NVIDIA Jetson and edge hardware.'
      ],
      skills: ['Computer Vision', 'PyTorch', 'TensorFlow', 'OpenCV', 'Deep Learning', 'TensorRT', 'Python', 'Object Detection', 'Face Recognition']
    },

    'dot-net-developer': {
      id: 'dot-net-developer',
      code: 'PRISMA-ENG-DOTNET-03',
      title: 'Dot Net Developer',
      department: 'Enterprise Application Engineering',
      badge: 'Software Engineering',
      location: 'Mumbai, Maharashtra, India',
      type: 'Full-Time, Permanent',
      experience: '2 - 5 Years',
      posted: 'Active Opening',
      salary: 'Competitive Salary + Yearly Bonus',
      heroSubtitle: 'Develop robust, high-performance enterprise applications, RESTful microservices, and management dashboards integrating with visual AI inference engines.',
      overview: [
        'We are looking for a skilled <strong>Dot Net Developer</strong> to build and maintain high-performance enterprise backend applications and portal dashboards.',
        'You will build secure REST APIs, integrate AI microservices with client ERP and biometric systems, and ensure seamless performance across enterprise deployments.'
      ],
      responsibilities: [
        '<strong>Application Development:</strong> Build scalable backend applications and microservices using C# and .NET Core / ASP.NET Web API.',
        '<strong>Database Design:</strong> Write efficient SQL queries, stored procedures, and optimize database schemas using Entity Framework and SQL Server/PostgreSQL.',
        '<strong>System Integration:</strong> Connect external client databases, access hardware, and webhooks with Prisma AI\'s core biometric verification engines.'
      ],
      qualifications: [
        '2 to 5 years of professional software engineering experience using C# and .NET Core.',
        'Hands-on experience with ASP.NET Core Web API, MVC, and Entity Framework.',
        'Strong knowledge of SQL Server, PostgreSQL, and RESTful API architecture.'
      ],
      niceToHave: [
        'Experience with Docker containerization and AWS cloud deployments.',
        'Knowledge of frontend frameworks (Angular, React, or modern JavaScript).'
      ],
      skills: ['C#', '.NET Core', 'ASP.NET Web API', 'Entity Framework', 'SQL Server', 'REST APIs', 'PostgreSQL', 'Microservices', 'Git']
    },

    'senior-it-support': {
      id: 'senior-it-support',
      code: 'PRISMA-OPS-IT-05',
      title: 'Senior IT Support',
      department: 'IT Operations & Infrastructure Support',
      badge: 'Operations & IT',
      location: 'Mumbai, Maharashtra, India',
      type: 'Full-Time, Permanent',
      experience: '4 - 7 Years',
      posted: 'Active Opening',
      salary: 'Competitive & Shift Allowances',
      heroSubtitle: 'Manage enterprise hardware, network infrastructure, Active Directory, server rooms, and technical support across Prisma AI\'s global offices and client sites.',
      overview: [
        'Prisma AI is hiring a <strong>Senior IT Support Specialist</strong> to maintain internal infrastructure, secure endpoints, manage firewalls, and support 100+ high-performing team members.'
      ],
      responsibilities: [
        'Manage and troubleshoot office networking (switches, routers, enterprise Wi-Fi, VPNs, Fortinet/Cisco firewalls).',
        'Administer Active Directory, Microsoft 365, Google Workspace, and endpoint management software.',
        'Provide Level 2/3 desktop and server support for Windows, Linux, and macOS workstations.'
      ],
      qualifications: [
        '4 to 7 years in corporate IT support or systems administration.',
        'Strong knowledge of LAN/WAN, DNS, DHCP, VPNs, and firewall administration.',
        'Certifications such as CCNA, MCSA, or CompTIA Security+ are strongly preferred.'
      ],
      niceToHave: [
        'Experience managing Linux server configurations and hardware virtualization.'
      ],
      skills: ['Network Administration', 'Active Directory', 'Firewalls / VPN', 'Windows / Linux', 'L2/L3 Support', 'Office 365', 'Endpoint Security']
    },

    'executive-assistant': {
      id: 'executive-assistant',
      code: 'PRISMA-EXEC-EA-06',
      title: 'Executive Assistant (EA)',
      department: 'Executive Leadership Operations',
      badge: 'Executive & Admin',
      location: 'Mumbai, Maharashtra, India',
      type: 'Full-Time, Permanent',
      experience: '3 - 6 Years',
      posted: 'Active Opening',
      salary: 'Competitive Compensation',
      heroSubtitle: 'Provide comprehensive executive, strategic, and administrative leadership support directly to the Founder & Executive Board at Prisma AI.',
      overview: [
        'Provide seamless operational and administrative partnership to executive leaders. You will coordinate high-level stakeholder meetings, international travel logistics, and strategic follow-ups.'
      ],
      responsibilities: [
        'Manage executive calendars, prioritize critical appointments, and organize international logistics.',
        'Prepare board decks, executive briefs, meeting minutes, and follow-ups with department heads.',
        'Maintain strict confidentiality regarding proprietary strategic initiatives.'
      ],
      qualifications: [
        '3 to 6 years of experience as an Executive Assistant supporting C-suite leadership.',
        'Impeccable verbal and written English communication skills.',
        'Advanced proficiency with Microsoft Office Suite, Google Workspace, and project tools.'
      ],
      niceToHave: [
        'Previous experience within a high-growth tech or artificial intelligence enterprise.'
      ],
      skills: ['Executive Coordination', 'Calendar Management', 'Board Relations', 'Travel Planning', 'Confidentiality', 'Written Communication']
    },

    'video-editor': {
      id: 'video-editor',
      code: 'PRISMA-MKT-VE-07',
      title: 'Video Editor & Motion Designer',
      department: 'Brand, Marketing & Media',
      badge: 'Creative & Media',
      location: 'Mumbai, Maharashtra, India',
      type: 'Full-Time, Permanent',
      experience: '2 - 5 Years',
      posted: 'Active Opening',
      salary: 'Competitive & Creative Tools Allowance',
      heroSubtitle: 'Create compelling product visual stories, motion graphics, keynote presentations, and marketing films showcasing Prisma AI\'s futuristic visual intelligence.',
      overview: [
        'Bring visual artificial intelligence to life! You will craft high-impact motion graphics, product demo reels, customer case study videos, and social content explaining complex AI innovations.'
      ],
      responsibilities: [
        'Edit and assemble video footage for product walkthroughs, corporate films, and event showcases.',
        'Design 2D/3D motion graphics, kinetic typography, and visual effects demonstrating computer vision in action.',
        'Manage audio mixing, sound effects, color grading, and multi-format exports for social and web.'
      ],
      qualifications: [
        '2 to 5 years of professional video editing and motion graphics experience with an outstanding portfolio.',
        'Mastery of Adobe Premiere Pro, After Effects, Photoshop, and Illustrator.',
        'Strong visual storytelling skills and acute attention to pacing and audio.'
      ],
      niceToHave: [
        '3D motion design experience with Blender or Cinema 4D.'
      ],
      skills: ['Adobe Premiere Pro', 'After Effects', 'Motion Graphics', 'Sound Design', 'Color Grading', 'Visual Storytelling', 'Product Demos']
    }
  };

  // --- STATE ---
  let currentRoleId = 'sr-devops-engineer';
  let uploadedFile = null;

  // --- GET ACTIVE ROLE FROM URL ---
  function getRoleFromURL() {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get('role');
    if (roleParam && PRISMA_JOBS[roleParam]) {
      return roleParam;
    }
    // Check if filename indicates a role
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
    const job = PRISMA_JOBS[roleId] || PRISMA_JOBS['sr-devops-engineer'];
    currentRoleId = job.id;

    // Update document title & metadata
    document.title = `${job.title} | Careers at Prisma AI`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', `Join Prisma AI as a ${job.title} in ${job.location}. ${job.heroSubtitle}`);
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

    // Tech Stack Chips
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
    if (sideLoc) sideLoc.textContent = job.location.split(',')[0] + ', India';

    const sideType = document.getElementById('jdSideType');
    if (sideType) sideType.textContent = job.type.split(',')[0];

    const sideExp = document.getElementById('jdSideExp');
    if (sideExp) sideExp.textContent = job.experience;

    const sideSalary = document.getElementById('jdSideSalary');
    if (sideSalary) sideSalary.textContent = job.salary;

    // Sidebar HR mailto link
    const sideHrLink = document.getElementById('jdSideHrEmail');
    if (sideHrLink) {
      const subject = encodeURIComponent(`Application - ${job.title} [${job.code}]`);
      sideHrLink.href = `mailto:hr@prisma.ai?subject=${subject}`;
    }

    // Related Jobs list in sidebar (filter out current job)
    const relatedContainer = document.getElementById('jdRelatedJobsList');
    if (relatedContainer) {
      const otherKeys = Object.keys(PRISMA_JOBS).filter(key => key !== currentRoleId).slice(0, 4);
      relatedContainer.innerHTML = otherKeys.map(key => {
        const item = PRISMA_JOBS[key];
        return `
          <a class="jd-related-item" href="job-detail.html?role=${item.id}">
            <h5>${item.title}</h5>
            <span>${item.department} &bull; ${item.experience}</span>
          </a>
        `;
      }).join('');
    }

    // Update Role select dropdown options in Apply Modal
    populateRoleDropdown(currentRoleId);
  }

  // --- POPULATE ROLE DROPDOWN IN MODAL ---
  function populateRoleDropdown(selectedId) {
    const roleSelect = document.getElementById('applyJobRole');
    if (!roleSelect) return;

    roleSelect.innerHTML = Object.keys(PRISMA_JOBS).map(key => {
      const job = PRISMA_JOBS[key];
      const isSelected = key === selectedId ? 'selected' : '';
      return `<option value="${job.id}" ${isSelected}>${job.title} (${job.department})</option>`;
    }).join('');
  }

  // --- MODAL CONTROLLER ---
  function openApplyModal(roleId) {
    const modal = document.getElementById('jobApplyModal');
    if (!modal) return;

    if (roleId && PRISMA_JOBS[roleId]) {
      const roleSelect = document.getElementById('applyJobRole');
      if (roleSelect) roleSelect.value = roleId;
    }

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

    // Focus on first name input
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

      // Validate format
      const validExtensions = ['.pdf', '.doc', '.docx'];
      const fileExt = '.' + file.name.split('.').pop().toLowerCase();
      if (!validExtensions.includes(fileExt)) {
        showToast('Please upload a PDF or Word document (.pdf, .doc, .docx).', 'error');
        fileInput.value = '';
        return;
      }

      // Validate size (max 10MB)
      const maxSize = 10 * 1024 * 1024;
      if (file.size > maxSize) {
        showToast('File size exceeds 10MB limit. Please upload a smaller file.', 'error');
        fileInput.value = '';
        return;
      }

      uploadedFile = file;

      // Show selected file pill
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

    // Drag & Drop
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

    // Remove file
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
      const selectedRoleKey = roleSelect ? roleSelect.value : currentRoleId;
      const job = PRISMA_JOBS[selectedRoleKey] || PRISMA_JOBS[currentRoleId];

      // Validation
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

      // Enter loading state
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      // Simulate network request
      setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        // Generate Application ID
        const appId = 'PRISMA-' + Math.floor(100000 + Math.random() * 900000);

        // Populate Success Screen
        const successCandidate = document.getElementById('jdSuccessCandidate');
        if (successCandidate) successCandidate.textContent = `${firstName} ${lastName}`;

        const successRole = document.getElementById('jdSuccessRole');
        if (successRole) successRole.textContent = job.title;

        const successEmail = document.getElementById('jdSuccessEmail');
        if (successEmail) successEmail.textContent = email;

        const successAppId = document.getElementById('jdSuccessAppId');
        if (successAppId) successAppId.textContent = appId;

        // Setup fallback mailto link
        const fallbackMail = document.getElementById('jdFallbackMailLink');
        if (fallbackMail) {
          const subject = encodeURIComponent(`Application: ${job.title} - ${firstName} ${lastName} [${appId}]`);
          const body = encodeURIComponent(
            `Dear Prisma AI Talent Team,\n\n` +
            `I have submitted my application for the position of ${job.title} (Application ID: ${appId}).\n\n` +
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

        // Switch to Success View
        const formView = document.getElementById('jdModalFormView');
        const successView = document.getElementById('jdModalSuccessView');
        if (formView) formView.style.display = 'none';
        if (successView) {
          successView.style.display = 'block';
          successView.classList.add('active');
        }

        showToast('Application submitted successfully!', 'success');
      }, 1200);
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
        const title = encodeURIComponent(document.title);
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'width=600,height=500');
      });
    }

    const twitterBtn = document.getElementById('jdShareTwitterBtn');
    if (twitterBtn) {
      twitterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`Exciting career opportunity at @prisma_ai: ${document.title}`);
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

    // Setup global listeners
    setupFileUploader();
    setupApplicationForm();
    setupShareActions();

    // Modal Trigger Buttons
    document.querySelectorAll('[data-action="open-apply-modal"]').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const role = this.getAttribute('data-role') || currentRoleId;
        openApplyModal(role);
      });
    });

    // Close Modal Buttons
    document.querySelectorAll('[data-action="close-apply-modal"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        closeApplyModal();
      });
    });

    // Click outside modal container to close
    const modalOverlay = document.getElementById('jobApplyModal');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
          closeApplyModal();
        }
      });
    }

    // ESC key closes modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeApplyModal();
      }
    });

    // Listen to role changes in the dropdown to sync preview if user changes role in modal
    const roleSelect = document.getElementById('applyJobRole');
    if (roleSelect) {
      roleSelect.addEventListener('change', function () {
        const newRole = this.value;
        const job = PRISMA_JOBS[newRole];
        if (job) {
          const roleSubtitle = document.getElementById('jdModalRoleSubtitle');
          if (roleSubtitle) roleSubtitle.textContent = `Applying for: ${job.title} — ${job.department}`;
        }
      });
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Export for external hooks if necessary
  window.PrismaJobDetail = {
    openModal: openApplyModal,
    closeModal: closeApplyModal,
    renderRole: renderJobDetails,
    getJobs: () => PRISMA_JOBS
  };

})();

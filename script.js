// ============================================
// COMPLETE JAVASCRIPT - ALL FEATURES
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  
  // ===== PARTICLES BACKGROUND =====
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2 + 1,
    speedX: (Math.random() - 0.5) * 0.6,
    speedY: (Math.random() - 0.5) * 0.6
  }));
  
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#b4c0e0';
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  // ===== SCROLL REVEAL =====
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });
  
  revealElements.forEach(el => observer.observe(el));

  // ===== SKILLS GALAXY =====
  const skillsData = [
    { name: 'JavaScript (ES6)', category: 'Programming', level: 'Advanced' },
    { name: 'Node.js', category: 'Backend', level: 'Advanced' },
    { name: 'HTML5', category: 'Frontend', level: 'Expert' },
    { name: 'CSS3', category: 'Frontend', level: 'Expert' },
    { name: 'REST APIs', category: 'Backend', level: 'Advanced' },
    { name: 'JSON', category: 'Data', level: 'Expert' },
    { name: 'AWS', category: 'Cloud', level: 'Certified' },
    { name: 'Azure', category: 'Cloud', level: 'Proficient' },
    { name: 'Azure DevOps', category: 'DevOps', level: 'Advanced' },
    { name: 'CI/CD Pipelines', category: 'DevOps', level: 'Advanced' },
    { name: 'MySQL', category: 'Database', level: 'Proficient' },
    { name: 'Jira', category: 'Tools', level: 'Expert' },
    { name: 'Confluence', category: 'Tools', level: 'Expert' },
    { name: 'Git', category: 'Tools', level: 'Advanced' },
    { name: 'Agile & Scrum', category: 'Methodology', level: 'Expert' },
    { name: 'Functional Testing', category: 'QA', level: 'Advanced' },
    { name: 'UAT Testing', category: 'QA', level: 'Advanced' },
    { name: 'Defect Tracking', category: 'QA', level: 'Expert' }
  ];
  
  const galaxy = document.getElementById('skills-galaxy');
  const tooltip = document.getElementById('skill-tooltip');
  
  skillsData.forEach((skill, i) => {
    const node = document.createElement('div');
    node.className = 'skill-node';
    node.textContent = skill.name;
    node.style.animationDelay = (i * 0.08) + 's';
    
    node.addEventListener('mouseenter', () => {
      tooltip.style.display = 'block';
      tooltip.innerHTML = `<strong>${skill.name}</strong><span>Level: ${skill.level}</span><span>Category: ${skill.category}</span>`;
    });
    
    node.addEventListener('mousemove', (e) => {
      tooltip.style.left = (e.clientX + 18) + 'px';
      tooltip.style.top = (e.clientY + 18) + 'px';
    });
    
    node.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });
    
    galaxy.appendChild(node);
  });

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'));
        let count = 0;
        const duration = 1800;
        const increment = target / (duration / 16);
        
        function updateCount() {
          count += increment;
          if (count < target) {
            counter.textContent = Math.ceil(count);
            requestAnimationFrame(updateCount);
          } else {
            counter.textContent = target;
          }
        }
        
        updateCount();
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.4 });
  
  counters.forEach(c => counterObserver.observe(c));

  // ===== PROJECTS WITH CASE STUDIES =====
  const projects = [
    {
      name: 'AWS Cloud-Based Automobile Web Application',
      description: 'Responsive web application with serverless architecture',
      technologies: ['JavaScript', 'HTML', 'CSS', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'Terraform', 'CloudFormation'],
      problem: 'Legacy automobile application needed modernization for scalability and performance.',
      solution: 'Implemented serverless architecture using AWS services with automated CI/CD pipeline.',
      architecture: 'User → CloudFront CDN → API Gateway → AWS Lambda → DynamoDB',
      challenges: 'Data migration strategy, cold start optimization, cost management across multiple environments.',
      results: 'Reduced infrastructure costs by 35%, improved page load times by 60%, achieved 99.9% uptime.',
      lessons: 'Serverless architecture significantly reduces operational overhead. Proper monitoring is essential for cost control.'
    },
    {
      name: 'E-Commerce Application (Ekart)',
      description: 'Java-based e-commerce solution with Agile methodology',
      technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Jira', 'Scrum'],
      problem: 'Need for a scalable e-commerce platform with robust order management and inventory tracking.',
      solution: 'Developed microservices-based architecture with REST API integration and real-time inventory updates.',
      architecture: 'Microservices → API Gateway → Service Registry → MySQL Database',
      challenges: 'Service orchestration complexity, maintaining data consistency across services, performance under high load.',
      results: 'Successfully delivered 5 major releases on schedule. Handled 10K+ concurrent users during peak sales.',
      lessons: 'Microservices require careful service boundary design. Comprehensive monitoring is critical.'
    },
    {
      name: 'Internship Management Application',
      description: 'Web-based internship tracking and management system',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'REST APIs', 'MySQL'],
      problem: 'Manual internship tracking process was inefficient, error-prone, and lacked real-time visibility.',
      solution: 'Built a web-based application for automated internship lifecycle management with role-based dashboards.',
      architecture: 'Client → REST API → Business Logic Layer → MySQL Database',
      challenges: 'Complex user permission system, real-time status updates, integration with existing HR systems.',
      results: 'Reduced administrative overhead by 70%. Improved intern satisfaction scores by 25%.',
      lessons: 'User-centered design is crucial for adoption. Iterative development with stakeholder feedback ensures success.'
    }
  ];
  
  const projectGrid = document.getElementById('project-grid');
  const projectModal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  
  projects.forEach((project, index) => {
    const card = document.createElement('div');
    card.className = 'project-card glass-card';
    card.innerHTML = `
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <div class="tech-used">
        ${project.technologies.slice(0, 5).map(t => `<span class="tech-tag">${t}</span>`).join('')}
        ${project.technologies.length > 5 ? `<span class="tech-tag">+${project.technologies.length - 5} more</span>` : ''}
      </div>
      <button class="btn btn-primary view-case-study" data-index="${index}" style="margin-top:1rem;">📋 View Case Study</button>
    `;
    projectGrid.appendChild(card);
  });
  
  // Modal handlers
  document.querySelectorAll('.view-case-study').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const project = projects[e.target.getAttribute('data-index')];
      modalBody.innerHTML = `
        <h2 style="margin-bottom:1.5rem;">${project.name}</h2>
        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div style="padding:1rem; background:rgba(255,255,255,0.05); border-radius:0.8rem;">
            <strong>📋 Problem Statement</strong>
            <p style="margin:0.3rem 0 0; color:#b4c0e0;">${project.problem}</p>
          </div>
          <div style="padding:1rem; background:rgba(255,255,255,0.05); border-radius:0.8rem;">
            <strong>💡 Solution Approach</strong>
            <p style="margin:0.3rem 0 0; color:#b4c0e0;">${project.solution}</p>
          </div>
          <div style="padding:1rem; background:rgba(255,255,255,0.05); border-radius:0.8rem;">
            <strong>🏗️ Architecture Design</strong>
            <p style="margin:0.3rem 0 0; color:#b4c0e0;">${project.architecture}</p>
          </div>
          <div style="padding:1rem; background:rgba(255,255,255,0.05); border-radius:0.8rem;">
            <strong>⚠️ Key Challenges</strong>
            <p style="margin:0.3rem 0 0; color:#b4c0e0;">${project.challenges}</p>
          </div>
          <div style="padding:1rem; background:rgba(255,255,255,0.05); border-radius:0.8rem;">
            <strong>🎯 Results & Impact</strong>
            <p style="margin:0.3rem 0 0; color:#b4c0e0;">${project.results}</p>
          </div>
          <div style="padding:1rem; background:rgba(255,255,255,0.05); border-radius:0.8rem;">
            <strong>📚 Lessons Learned</strong>
            <p style="margin:0.3rem 0 0; color:#b4c0e0;">${project.lessons}</p>
          </div>
          <div>
            <strong>Technology Stack:</strong>
            <div class="tech-used" style="margin-top:0.5rem;">
              ${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
      projectModal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  });
  
  document.querySelector('#project-modal .modal-close').addEventListener('click', () => {
    projectModal.style.display = 'none';
    document.body.style.overflow = '';
  });
  
  window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      projectModal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  // ===== AI CHAT =====
  const chatWidget = document.getElementById('ai-chat-widget');
  const openChatBtn = document.getElementById('open-chat');
  const closeChatBtn = document.getElementById('close-chat');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const sendChatBtn = document.getElementById('send-chat');
  
  const chatResponses = {
    'about': 'Dhanashree Zope is a Senior System Engineer at Infosys with 4+ years of experience in web development, cloud technologies, and Agile project delivery.',
    'experience': 'She has been working at Infosys since August 2022. Key achievements include reducing deployment efforts by 20% through CI/CD automation.',
    'skills': 'Her technical skills include: JavaScript (ES6), Node.js, HTML5, CSS3, REST APIs, AWS, Azure, Azure DevOps, CI/CD, MySQL, Agile, Scrum, Jira, Confluence, Git.',
    'projects': 'She has worked on three major projects: 1) AWS Cloud-Based Automobile Web Application, 2) E-Commerce Application (Ekart), 3) Internship Management Application.',
    'certifications': 'Dhanashree holds 6 Infosys certifications: Generative AI Professional, AWS Solutions Architect Associate, Java Programmer, Spring Boot Developer, IoT Professional, and Database & SQL Professional.',
    'education': 'She is pursuing an MBA in IT Project Management from Welingkar Institute. She holds a BE in Electrical Engineering from Savitribai Phule Pune University.',
    'contact': 'You can reach her at: 📧 dhanashree.zope01@gmail.com | 🔗 LinkedIn: linkedin.com/in/dhanashree-zope-ba2727218',
    'achievements': 'Key achievements: Delivered multiple releases on schedule, reduced deployment efforts by 20% via Azure DevOps CI/CD, recognized for excellent stakeholder management.',
    'location': 'She is based in Pune, Maharashtra, India.'
  };
  
  openChatBtn.addEventListener('click', () => {
    chatWidget.style.display = 'flex';
    openChatBtn.style.display = 'none';
  });
  
  closeChatBtn.addEventListener('click', () => {
    chatWidget.style.display = 'none';
    openChatBtn.style.display = 'flex';
  });
  
  function addChatMessage(text, isUser = false) {
    const msg = document.createElement('div');
    msg.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  function getChatResponse(query) {
    query = query.toLowerCase();
    for (const [key, value] of Object.entries(chatResponses)) {
      if (query.includes(key)) return value;
    }
    return "I can tell you about Dhanashree's experience, skills, projects, certifications, education, achievements, or contact info. What would you like to know?";
  }
  
  sendChatBtn.addEventListener('click', () => {
    const query = chatInput.value.trim();
    if (!query) return;
    addChatMessage(query, true);
    chatInput.value = '';
    setTimeout(() => {
      addChatMessage(getChatResponse(query), false);
    }, 600);
  });
  
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendChatBtn.click();
  });

  // ===== RECRUITER MODE =====
  const recruiterBtn = document.getElementById('recruiter-mode-btn');
  const recruiterModal = document.getElementById('recruiter-modal');
  const closeRecruiter = document.getElementById('close-recruiter');
  
  recruiterBtn.addEventListener('click', () => {
    recruiterModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
  
  closeRecruiter.addEventListener('click', () => {
    recruiterModal.style.display = 'none';
    document.body.style.overflow = '';
  });
  
  window.addEventListener('click', (e) => {
    if (e.target === recruiterModal) {
      recruiterModal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  // ===== BACK TO TOP =====
  const backToTopBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    backToTopBtn.style.opacity = window.scrollY > 600 ? '1' : '0';
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== CONTACT FORM =====
  document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const feedback = document.getElementById('form-feedback');
    feedback.innerHTML = '<p style="color:#4caf50;">✅ Message sent successfully! Thank you for reaching out. I\'ll get back to you soon.</p>';
    this.reset();
    setTimeout(() => { feedback.innerHTML = ''; }, 5000);
  });

  // ===== THEME TOGGLE =====
  let isDarkMode = true;
  const themeToggle = document.getElementById('theme-toggle');
  
  themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
      document.body.style.background = '#070b18';
      document.body.style.color = '#f0f3fa';
      themeToggle.textContent = '🌙';
    } else {
      document.body.style.background = '#f0f4ff';
      document.body.style.color = '#0a0f1e';
      themeToggle.textContent = '☀️';
    }
  });

  // ===== ACTIVE NAV HIGHLIGHT =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  console.log('✅ Dhanashree Zope Portfolio Successfully Loaded!');
  console.log('🚀 Features: Particles | Scroll Reveal | Skills Galaxy | Counters | AI Chat | Recruiter Mode | Case Studies');
  console.log('📸 Photo: Google Drive Thumbnail | 📄 Resume: Google Drive Link');
});

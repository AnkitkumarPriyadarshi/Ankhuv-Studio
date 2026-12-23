/* ============================================
   ANKHUV STUDIO — FINAL JS
   Backend: http://localhost:7777
   3D: Orbital Tech Core (Emerald/Gold/Obsidian)
   Popups: .open + .active both supported
   ============================================ */

const API = 'http://localhost:7777';

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. LOADER
     ========================================== */
  const loader = document.getElementById('loader');
  const hideLoader = () => {
    if (loader && !loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
      setTimeout(() => { loader.style.display = 'none'; }, 700);
    }
  };
  window.addEventListener('load', () => setTimeout(hideLoader, 1200));
  setTimeout(hideLoader, 3500);

  /* ==========================================
     2. CUSTOM CURSOR
     ========================================== */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    document.querySelectorAll('a, button, .service-card, .tilt, .tech-item, .quick-reply, .p-value-card, .p-why-card, .p-achievement, .p-skills-grid span, .blog-card, .case-study-card, .package-card, .extra-card, input, select, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '54px';
        cursorRing.style.height = '54px';
        cursorRing.style.borderColor = 'rgba(251, 191, 36, 0.9)';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '34px';
        cursorRing.style.height = '34px';
        cursorRing.style.borderColor = 'rgba(251, 191, 36, 0.5)';
      });
    });
  }

  /* ==========================================
     3. SCROLL PROGRESS + NAVBAR
     ========================================== */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = progress + '%';
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 40);
    updateActiveNavLink();
    updateBackToTop();
  }, { passive: true });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === '#' + current) link.classList.add('active');
    });
  }
  window.addEventListener('load', updateActiveNavLink);

  /* ==========================================
     4. MOBILE DRAWER
     ========================================== */
  const hamburger = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');

  const openDrawer = () => {
    if (mobileDrawer) mobileDrawer.classList.add('active');
    if (drawerOverlay) drawerOverlay.classList.add('active');
    if (hamburger) hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    if (mobileDrawer) mobileDrawer.classList.remove('active');
    if (drawerOverlay) drawerOverlay.classList.remove('active');
    if (hamburger) hamburger.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
  document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  /* ==========================================
     5. 3D TILT
     ========================================== */
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(14px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ==========================================
     6. PARTICLES BACKGROUND
     ========================================== */
  const canvas = document.getElementById('particleCanvas');
  if (canvas && window.THREE) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1200;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) posArray[i] = (Math.random() - 0.5) * 16;
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.018,
      color: 0x10b981,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    camera.position.z = 3;

    let mouseX3D = 0, mouseY3D = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX3D = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY3D = (e.clientY / window.innerHeight - 0.5) * 0.5;
    });

    const animateParticles = () => {
      requestAnimationFrame(animateParticles);
      particlesMesh.rotation.y += 0.0005;
      particlesMesh.rotation.x += 0.0002;
      particlesMesh.rotation.y += (mouseX3D - particlesMesh.rotation.y) * 0.0002;
      particlesMesh.rotation.x += (mouseY3D - particlesMesh.rotation.x) * 0.0002;
      renderer.render(scene, camera);
    };
    animateParticles();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  /* ==========================================
     6B. NEW 3D HERO MODEL — ORBITAL TECH CORE
     Emerald / Gold / Obsidian theme
     ========================================== */
  const hero3dContainer = document.getElementById('hero3dModel');
  if (hero3dContainer && window.THREE) {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, hero3dContainer.clientWidth / hero3dContainer.clientHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(hero3dContainer.clientWidth, hero3dContainer.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      hero3dContainer.appendChild(renderer.domElement);

      const ambient = new THREE.AmbientLight(0xffffff, 0.45);
      scene.add(ambient);
      const keyLight = new THREE.PointLight(0x10b981, 4, 30);
      keyLight.position.set(4, 4, 5);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight(0xfbbf24, 2.5, 25);
      rimLight.position.set(-4, -3, -3);
      scene.add(rimLight);
      const coolLight = new THREE.PointLight(0x5eead4, 1.2, 20);
      coolLight.position.set(0, 3, -4);
      scene.add(coolLight);

      const group = new THREE.Group();

      /* 1. Glowing Core */
      const coreGeo = new THREE.IcosahedronGeometry(0.85, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 0.9,
        metalness: 0.4,
        roughness: 0.25,
        flatShading: true
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      /* 2. Wireframe outer shell */
      const shellGeo = new THREE.IcosahedronGeometry(1.85, 1);
      const shellMat = new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        wireframe: true,
        transparent: true,
        opacity: 0.12
      });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      group.add(shell);

      /* 3. Orbital Rings */
      const ringConfigs = [
        { radius: 2.35, tube: 0.012, color: 0x10b981, opacity: 0.55, rotX: Math.PI / 2, rotY: 0 },
        { radius: 2.75, tube: 0.010, color: 0xfbbf24, opacity: 0.35, rotX: Math.PI / 2.4, rotY: Math.PI / 4 },
        { radius: 3.15, tube: 0.008, color: 0x5eead4, opacity: 0.30, rotX: Math.PI / 3, rotY: -Math.PI / 4 }
      ];
      const rings = ringConfigs.map(cfg => {
        const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
        const mat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: cfg.opacity });
        const ring = new THREE.Mesh(geo, mat);
        ring.rotation.x = cfg.rotX;
        ring.rotation.y = cfg.rotY;
        group.add(ring);
        return ring;
      });

      /* 4. Orbiting Nodes */
      const nodes = [];
      const nodeColors = [0x10b981, 0xfbbf24, 0x5eead4, 0x34d399];
      for (let i = 0; i < 8; i++) {
        const nodeGeo = new THREE.SphereGeometry(0.08, 16, 16);
        const nodeMat = new THREE.MeshStandardMaterial({
          color: nodeColors[i % nodeColors.length],
          emissive: nodeColors[i % nodeColors.length],
          emissiveIntensity: 1.6
        });
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.userData = {
          radius: 2.35 + (i % 3) * 0.4,
          speed: 0.4 + Math.random() * 0.5,
          angle: (i / 8) * Math.PI * 2,
          tilt: (Math.random() - 0.5) * 0.6
        };
        group.add(node);
        nodes.push(node);
      }

      /* 5. Floating Particles */
      const pGeo = new THREE.BufferGeometry();
      const pCount = 180;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const r = 2.8 + Math.random() * 2.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pPos[i * 3 + 2] = r * Math.cos(phi);
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.045,
        color: 0x34d399,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
      });
      const particles = new THREE.Points(pGeo, pMat);
      group.add(particles);

      /* 6. Pulse Ring */
      const pulseGeo = new THREE.TorusGeometry(2.0, 0.006, 8, 80);
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.7 });
      const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
      pulseRing.rotation.x = Math.PI / 2;
      group.add(pulseRing);

      scene.add(group);
      camera.position.z = 7.5;

      let targetRX = 0, targetRY = 0;
      hero3dContainer.addEventListener('mousemove', (e) => {
        const rect = hero3dContainer.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        targetRY = x * 0.7;
        targetRX = y * 0.7;
      });
      hero3dContainer.addEventListener('mouseleave', () => {
        targetRX = 0; targetRY = 0;
      });

      let t = 0;
      const animate3D = () => {
        requestAnimationFrame(animate3D);
        t += 0.01;

        core.rotation.x += 0.006;
        core.rotation.y += 0.009;
        const corePulse = 1 + Math.sin(t * 2.5) * 0.06;
        core.scale.set(corePulse, corePulse, corePulse);

        shell.rotation.x -= 0.002;
        shell.rotation.y -= 0.003;

        rings[0].rotation.z += 0.006;
        rings[1].rotation.z -= 0.004;
        rings[2].rotation.z += 0.003;

        nodes.forEach((node) => {
          const d = node.userData;
          d.angle += 0.008 * d.speed;
          node.position.x = Math.cos(d.angle) * d.radius;
          node.position.z = Math.sin(d.angle) * d.radius;
          node.position.y = Math.sin(d.angle * 2) * d.tilt;
        });

        particles.rotation.y += 0.0015;
        particles.rotation.x += 0.0008;

        const pulseScale = 1 + Math.sin(t * 3) * 0.18;
        pulseRing.scale.set(pulseScale, pulseScale, 1);
        pulseMat.opacity = 0.3 + Math.sin(t * 3) * 0.35;

        group.rotation.y += (targetRY - group.rotation.y) * 0.05;
        group.rotation.x += (targetRX - group.rotation.x) * 0.05;
        group.position.y = Math.sin(t * 0.8) * 0.12;

        renderer.render(scene, camera);
      };
      animate3D();

      window.addEventListener('resize', () => {
        if (!hero3dContainer) return;
        camera.aspect = hero3dContainer.clientWidth / hero3dContainer.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(hero3dContainer.clientWidth, hero3dContainer.clientHeight);
      });

      console.log('%c🎨 3D Orbital Tech Core Loaded', 'color:#10b981;font-size:12px;font-weight:bold;');
    } catch (err) {
      console.error('3D model error:', err);
      hero3dContainer.classList.add('failed');
    }
  } else if (hero3dContainer) {
    hero3dContainer.classList.add('failed');
  }

  /* ==========================================
     7. COUNTER ANIMATION
     ========================================== */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 1500;
        const startTime = performance.now();
        const suffix = target === 98 ? '%' : '+';
        const update = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + (progress === 1 ? suffix : '');
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ==========================================
     8. FAQ
     ========================================== */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open') || item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('open');
          i.classList.remove('active');
        });
        if (!isOpen) {
          item.classList.add('open');
          item.classList.add('active');
        }
      });
    }
  });

  /* ==========================================
     9. PRICING CALCULATOR
     ========================================== */
  const summaryList = document.getElementById('summaryList');
  const totalPriceEl = document.getElementById('totalPrice');
  const orderBtn = document.getElementById('orderBtn');
  const orderModal = document.getElementById('orderModal');
  const closeModalBtn = document.getElementById('closeModal');
  const orderSummaryEl = document.getElementById('orderSummary');
  const orderPriceEl = document.getElementById('orderPrice');

  let currentSelection = {
    pages: { label: '1 Page', price: 5000 },
    type: { label: 'Static / Business', price: 0 },
    addons: [],
    speed: { label: 'Normal', price: 0 }
  };

  const formatINR = (n) => '₹' + n.toLocaleString('en-IN');

  function updateCalculator() {
    if (!summaryList && !totalPriceEl) return;
    const pagesRadio = document.querySelector('input[name="pages"]:checked');
    const typeRadio = document.querySelector('input[name="type"]:checked');
    const speedRadio = document.querySelector('input[name="speed"]:checked');
    const addonChecks = document.querySelectorAll('.check-card input:checked');
    let total = 0;
    const rows = [];

    if (pagesRadio) {
      const label = pagesRadio.closest('.radio-card').querySelector('strong').textContent;
      const price = parseInt(pagesRadio.dataset.price, 10) || 0;
      total += price; rows.push({ label, price });
      currentSelection.pages = { label, price };
    }
    if (typeRadio) {
      const label = typeRadio.closest('.radio-card').querySelector('strong').textContent;
      const price = parseInt(typeRadio.dataset.price, 10) || 0;
      total += price;
      if (price > 0) rows.push({ label, price });
      currentSelection.type = { label, price };
    }
    currentSelection.addons = [];
    addonChecks.forEach(chk => {
      const label = chk.value;
      const price = parseInt(chk.dataset.price, 10) || 0;
      total += price;
      rows.push({ label, price });
      currentSelection.addons.push({ label, price });
    });
    if (speedRadio) {
      const label = speedRadio.closest('.radio-card').querySelector('strong').textContent;
      const price = parseInt(speedRadio.dataset.price, 10) || 0;
      total += price;
      if (price > 0) rows.push({ label: label + ' Delivery', price });
      currentSelection.speed = { label, price };
    }

    if (summaryList) {
      summaryList.innerHTML = rows.length
        ? rows.map(r => `<div class="summary-row"><span>${r.label}</span><span>${formatINR(r.price)}</span></div>`).join('')
        : `<div class="summary-row"><span>Base Package</span><span>₹0</span></div>`;
    }
    if (totalPriceEl) totalPriceEl.textContent = formatINR(total);

    if (orderSummaryEl) {
      const parts = [currentSelection.pages.label, currentSelection.type.label];
      if (currentSelection.addons.length) parts.push(currentSelection.addons.map(a => a.label).join(', '));
      if (currentSelection.speed.price > 0) parts.push(currentSelection.speed.label + ' Speed');
      orderSummaryEl.textContent = parts.join(' · ');
    }
    if (orderPriceEl) orderPriceEl.textContent = formatINR(total);
    return total;
  }

  document.querySelectorAll('.calc-options input').forEach(inp => {
    inp.addEventListener('change', updateCalculator);
  });
  updateCalculator();

  /* ---------- POPUP HELPERS (open + active both) ---------- */
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      updateCalculator();
      openModal(orderModal);
    });
  }
  if (closeModalBtn) closeModalBtn.addEventListener('click', () => closeModal(orderModal));
  if (orderModal) {
    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) closeModal(orderModal);
    });
  }

  /* ---------- PACKAGE CARDS → ORDER MODAL ---------- */
  document.querySelectorAll('.package-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.package-card');
      const pkg = card?.dataset.package || 'Custom Package';
      const price = Number(card?.dataset.price || 0);
      if (orderSummaryEl) orderSummaryEl.textContent = pkg;
      if (orderPriceEl) orderPriceEl.textContent = formatINR(price);
      openModal(orderModal);
    });
  });

  /* ---------- ORDER FORM → SQL BACKEND ---------- */
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('orderName').value.trim();
      const email = document.getElementById('orderEmail').value.trim();
      const phone = document.getElementById('orderPhone').value.trim();
      if (!name || !email || !phone) {
        showToast('Error!', 'Please fill all required fields.');
        return;
      }
      const amount = Number((orderPriceEl.textContent || '0').replace(/[^\d]/g, '')) || 0;
      const packageName = orderSummaryEl.textContent;

      try {
        const res = await fetch(`${API}/api/booking`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, packageName, amount })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Booking failed');
        closeModal(orderModal);
        orderForm.reset();
        showToast('Booking Confirmed! 🚀', 'Ankit will contact you within 24 hours.');
      } catch (err) {
        showToast('Error!', err.message);
      }
    });
  }

  /* ==========================================
     10. SERVICE MODAL
     ========================================== */
  const serviceData = {
    website: { icon: '💻', title: 'Website Development', subtitle: 'Lightning-fast, responsive websites built with modern frameworks.', includes: ['Custom responsive design', 'SEO-optimized structure', 'Speed optimization (90+ score)', 'Cross-browser compatibility', 'Contact forms & integrations', '30 days free bug-fix support'], tech: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Vercel'], timeline: '3-7 business days', price: '₹5,000' },
    mobile: { icon: '📱', title: 'Mobile App Development', subtitle: 'Native & cross-platform apps with smooth 60fps animations.', includes: ['iOS & Android cross-platform app', 'Smooth 60fps animations', 'Offline support & push notifications', 'App store submission', 'Backend API integration', '30 days free support'], tech: ['Flutter', 'React Native', 'Firebase', 'Node.js', 'REST APIs'], timeline: '2-4 weeks', price: '₹35,000' },
    design: { icon: '🎨', title: 'UI/UX Design', subtitle: 'Award-winning interfaces that users love.', includes: ['Complete Figma design files', 'Interactive clickable prototype', 'Desktop, tablet & mobile views', 'Design system & style guide', '2 rounds of revisions', 'User research insights'], tech: ['Figma', 'Adobe XD', 'Framer', 'Prototyping', 'Motion Design'], timeline: '2-3 business days', price: '₹12,000' },
    software: { icon: '⚙️', title: 'Custom Software', subtitle: 'ERP, CRM & automation tools built exactly for your workflow.', includes: ['Custom ERP/CRM development', 'Workflow automation', 'Role-based access control', 'Dashboard & analytics', 'Third-party integrations', 'Documentation & training'], tech: ['Python', 'Java', 'React', 'PostgreSQL', 'Docker', 'AWS'], timeline: '3-8 weeks', price: '₹75,000' },
    security: { icon: '🔒', title: 'Cybersecurity', subtitle: 'Enterprise-grade security audits & monitoring.', includes: ['Full security audit', 'Penetration testing', 'SSL/TLS setup', 'Firewall configuration', '24/7 monitoring setup', 'Security report & fixes'], tech: ['SSL', 'Firewall', 'WAF', 'OAuth', 'JWT', 'Security Audits'], timeline: '3-7 business days', price: '₹25,000' },
    seo: { icon: '📊', title: 'SEO & Marketing', subtitle: 'Rank #1 on Google with data-driven SEO strategies.', includes: ['Keyword research & strategy', 'On-page SEO optimization', 'Content marketing plan', 'Google Analytics setup', 'Monthly performance reports', 'Backlink building'], tech: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs'], timeline: 'Ongoing (monthly plans)', price: '₹8,000/month' },
    cloud: { icon: '☁️', title: 'Cloud Solutions', subtitle: 'Scalable cloud infrastructure, migration & DevOps.', includes: ['Cloud infrastructure setup', 'Migration to AWS/Azure/GCP', 'CI/CD pipeline setup', 'Docker containerization', 'Auto-scaling configuration', 'Monitoring & alerts'], tech: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'DevOps'], timeline: '1-2 weeks', price: '₹30,000' },
    ai: { icon: '🤖', title: 'AI & Automation', subtitle: 'AI chatbots, automation workflows & intelligent systems.', includes: ['Custom AI chatbot development', 'Workflow automation', 'Machine learning models', 'OpenAI API integration', 'Data pipeline setup', 'Training & documentation'], tech: ['OpenAI', 'Python', 'LangChain', 'TensorFlow', 'Bots'], timeline: '1-3 weeks', price: '₹45,000' },
    maintenance: { icon: '🛠️', title: 'Maintenance & Support', subtitle: 'Ongoing support, updates & monitoring.', includes: ['Regular updates & patches', 'Security monitoring', 'Backup management', 'Performance optimization', 'Bug fixes & support', 'Monthly reports'], tech: ['Updates', 'Backups', 'Monitoring', '24/7 Support'], timeline: 'Monthly plans', price: '₹1,500/month' }
  };

  const serviceModal = document.getElementById('serviceModal');
  const closeServiceModal = document.getElementById('closeServiceModal');
  const serviceModalIcon = document.getElementById('serviceModalIcon');
  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceModalSubtitle = document.getElementById('serviceModalSubtitle');
  const serviceModalIncludes = document.getElementById('serviceModalIncludes');
  const serviceModalTech = document.getElementById('serviceModalTech');
  const serviceModalTimeline = document.getElementById('serviceModalTimeline');
  const serviceModalPrice = document.getElementById('serviceModalPrice');
  const serviceModalCTA = document.getElementById('serviceModalCTA');

  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.service;
      const data = serviceData[key];
      if (!data) return;
      serviceModalIcon.textContent = data.icon;
      serviceModalTitle.textContent = data.title;
      serviceModalSubtitle.textContent = data.subtitle;
      serviceModalIncludes.innerHTML = data.includes.map(i => `<li>${i}</li>`).join('');
      serviceModalTech.innerHTML = data.tech.map(t => `<span>${t}</span>`).join('');
      serviceModalTimeline.textContent = data.timeline;
      serviceModalPrice.textContent = data.price;
      serviceModal.dataset.serviceKey = key;
      openModal(serviceModal);
    });
  });

  if (closeServiceModal) closeServiceModal.addEventListener('click', () => closeModal(serviceModal));
  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) closeModal(serviceModal);
    });
  }
  if (serviceModalCTA) {
    serviceModalCTA.addEventListener('click', () => {
      const key = serviceModal.dataset.serviceKey;
      closeModal(serviceModal);
      const contactSection = document.getElementById('contact');
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      const serviceSelect = document.getElementById('service');
      if (key && serviceSelect) {
        const map = {
          website: 'Website Development', mobile: 'Mobile App Development',
          design: 'UI/UX Design', software: 'Custom Software',
          security: 'Cybersecurity', seo: 'SEO & Marketing',
          cloud: 'Cloud Solutions', ai: 'AI & Automation',
          maintenance: 'Maintenance & Support'
        };
        serviceSelect.value = map[key] || '';
      }
    });
  }

  /* ==========================================
     11. CONTACT FORM → SQL BACKEND
     ========================================== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        company: document.getElementById('company').value.trim(),
        service: document.getElementById('service').value,
        projectType: document.getElementById('projectType').value,
        budget: document.getElementById('budget').value,
        timeline: document.getElementById('timeline').value,
        message: document.getElementById('message').value.trim()
      };
      if (!payload.name || !payload.email || !payload.phone || !payload.service || !payload.projectType || !payload.budget || !payload.timeline || !payload.message) {
        showToast('Error!', 'Please fill all required fields.');
        return;
      }
      try {
        const res = await fetch(`${API}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to send');
        contactForm.reset();
        showToast('Message Sent! ✅', 'Ankit will respond within 24 hours.');
      } catch (err) {
        showToast('Error!', err.message);
      }
    });
  }

  /* ==========================================
     12. NEWSLETTER → SQL BACKEND
     ========================================== */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value.trim();
      if (!email) { showToast('Error!', 'Please enter your email.'); return; }
      try {
        const res = await fetch(`${API}/api/newsletter`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        if (!res.ok) throw new Error('Failed to subscribe');
        newsletterForm.reset();
        showToast('Subscribed! 🎉', 'Welcome to the Ankhuv community!');
      } catch (err) {
        showToast('Error!', err.message);
      }
    });
  }

  /* ==========================================
     13. TOAST
     ========================================== */
  const toast = document.getElementById('toast');
  const toastTitle = document.getElementById('toastTitle');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimeout = null;

  function showToast(title, msg) {
    if (!toast) { console.log(`[Toast] ${title}: ${msg}`); return; }
    toastTitle.textContent = title;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 4000);
  }
  window.showToast = showToast;

  /* ==========================================
     14. CHATBOT → SQL BACKEND
     ========================================== */
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatBadge = document.getElementById('chatBadge');
  const quickReplies = document.querySelectorAll('.quick-reply');

  const chatSessionId = 'guest_' + Date.now();

  function saveChat(sender, message) {
    fetch(`${API}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: chatSessionId, sender, message })
    }).catch(() => {});
  }

  const botResponses = {
    services: "We offer 9 premium services: 💻 Website Development, 📱 Mobile Apps, 🎨 UI/UX Design, ⚙️ Custom Software, 🔒 Cybersecurity, 📊 SEO & Marketing, ☁️ Cloud Solutions, 🤖 AI & Automation, and 🛠️ Maintenance. Which one interests you?",
    pricing: "Pricing starts from ₹5,000 for a 1-page website. Use our 📊 Price Calculator above to get an instant estimate!",
    timeline: "⏱️ Basic websites: 3-5 days. E-commerce/web apps: 2-4 weeks. Mobile apps: 2-4 weeks.",
    founder: "Ankhuv Studio was founded by Ankit Kumar, a MERN Stack Developer with 3+ years of experience. 👨‍💻",
    contact: "📧 Ankhuvstudio@gmail.com\n📞 +91 89220 91907\n💬 WhatsApp: +91 85458 27942\n📍 India\n\nOr fill the contact form — Ankit responds within 24 hours!",
    default: "I'm not sure about that one. 🤔 Try asking about services, pricing, timeline, founder, or contact info."
  };

  function getBotResponse(msg) {
    const m = msg.toLowerCase();
    if (m.includes('service') || m.includes('offer') || m.includes('what do you')) return botResponses.services;
    if (m.includes('price') || m.includes('cost') || m.includes('charge') || m.includes('pricing') || m.includes('budget')) return botResponses.pricing;
    if (m.includes('time') || m.includes('long') || m.includes('delivery') || m.includes('timeline') || m.includes('duration')) return botResponses.timeline;
    if (m.includes('founder') || m.includes('who') || m.includes('owner') || m.includes('ankit') || m.includes('about')) return botResponses.founder;
    if (m.includes('contact') || m.includes('email') || m.includes('phone') || m.includes('call') || m.includes('reach') || m.includes('whatsapp')) return botResponses.contact;
    if (m.includes('hi') || m.includes('hello') || m.includes('hey')) return "👋 Hello! How can I help you today?";
    if (m.includes('thank')) return "You're welcome! 😊";
    return botResponses.default;
  }

  function addChatMessage(text, sender = 'bot') {
    if (!chatMessages) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${sender}-message`;
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;
    msgDiv.appendChild(bubble);
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    saveChat(sender, text);
  }

  function handleChatSend(text) {
    if (!text.trim()) return;
    addChatMessage(text, 'user');
    setTimeout(() => addChatMessage(getBotResponse(text), 'bot'), 600);
  }

  if (chatToggle) {
    chatToggle.addEventListener('click', () => {
      if (chatWindow) chatWindow.classList.toggle('open');
      chatToggle.classList.toggle('active');
      if (chatBadge) chatBadge.style.display = 'none';
    });
  }
  if (chatClose) {
    chatClose.addEventListener('click', () => {
      if (chatWindow) chatWindow.classList.remove('open');
      if (chatToggle) chatToggle.classList.remove('active');
    });
  }
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = '';
      handleChatSend(text);
    });
  }
  quickReplies.forEach(btn => {
    btn.addEventListener('click', () => handleChatSend(btn.dataset.msg));
  });

  /* ==========================================
     15. BACK TO TOP
     ========================================== */
  const backToTop = document.getElementById('backToTop');
  function updateBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('show');
      backToTop.classList.remove('visible');
    }
  }
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================
     16. COOKIE CONSENT
     ========================================== */
  const cookieConsent = document.getElementById('cookieConsent');
  const cookieAccept = document.getElementById('cookieAccept');
  const cookieDecline = document.getElementById('cookieDecline');

  if (cookieConsent && !localStorage.getItem('ankhuv_cookie_consent')) {
    setTimeout(() => cookieConsent.classList.add('show'), 2000);
  }
  if (cookieAccept) {
    cookieAccept.addEventListener('click', () => {
      localStorage.setItem('ankhuv_cookie_consent', 'accepted');
      if (cookieConsent) cookieConsent.classList.remove('show');
    });
  }
  if (cookieDecline) {
    cookieDecline.addEventListener('click', () => {
      localStorage.setItem('ankhuv_cookie_consent', 'declined');
      if (cookieConsent) cookieConsent.classList.remove('show');
    });
  }

  /* ==========================================
     17. ADMIN LOGIN → SQL BACKEND
     ========================================== */
  const adminTrigger = document.getElementById('adminTrigger');
  const adminLoginOverlay = document.getElementById('adminLoginOverlay');
  const adminLoginClose = document.getElementById('adminLoginClose');
  const adminLoginForm = document.getElementById('adminLoginForm');
  const adminUsername = document.getElementById('adminUsername');
  const adminPassword = document.getElementById('adminPassword');
  const adminErrorMessage = document.getElementById('adminErrorMessage');
  const adminBackBtn = document.getElementById('adminBackBtn');
  const adminTogglePassword = document.getElementById('adminTogglePassword');
  const adminRemember = document.getElementById('adminRemember');
  const adminDashboardOverlay = document.getElementById('adminDashboardOverlay');
  const adminLogoutBtn = document.getElementById('adminLogoutBtn');

  function openAdminLogin() {
    if (!adminLoginOverlay) return;
    adminLoginOverlay.classList.add('active');
    adminLoginOverlay.classList.add('show');
    if (adminErrorMessage) adminErrorMessage.textContent = '';
    const remembered = localStorage.getItem('ankhuv_admin_remember');
    if (remembered && adminUsername) adminUsername.value = remembered;
    setTimeout(() => { if (adminUsername) adminUsername.focus(); }, 300);
  }
  function closeAdminLogin() {
    if (adminLoginOverlay) {
      adminLoginOverlay.classList.remove('active');
      adminLoginOverlay.classList.remove('show');
    }
  }

  if (adminTrigger) adminTrigger.addEventListener('click', () => {
    if (sessionStorage.getItem('ankhuv_admin_logged_in') === 'true') openAdminDashboard();
    else openAdminLogin();
  });
  if (adminLoginClose) adminLoginClose.addEventListener('click', closeAdminLogin);
  if (adminBackBtn) adminBackBtn.addEventListener('click', closeAdminLogin);
  if (adminLoginOverlay) {
    adminLoginOverlay.addEventListener('click', (e) => {
      if (e.target === adminLoginOverlay) closeAdminLogin();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      if (adminLoginOverlay && (adminLoginOverlay.classList.contains('active') || adminLoginOverlay.classList.contains('show'))) closeAdminLogin();
      else if (sessionStorage.getItem('ankhuv_admin_logged_in') === 'true') openAdminDashboard();
      else openAdminLogin();
    }
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open, .modal.active').forEach(m => closeModal(m));
      if (adminLoginOverlay && (adminLoginOverlay.classList.contains('active') || adminLoginOverlay.classList.contains('show'))) closeAdminLogin();
    }
  });

  if (adminTogglePassword) {
    adminTogglePassword.addEventListener('click', () => {
      if (!adminPassword) return;
      const type = adminPassword.type === 'password' ? 'text' : 'password';
      adminPassword.type = type;
      adminTogglePassword.textContent = type === 'password' ? '👁️' : '🙈';
    });
  }

  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const u = adminUsername.value.trim();
      const p = adminPassword.value;
      try {
        const res = await fetch(`${API}/api/admin/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: u, password: p })
        });
        const data = await res.json();
        if (!res.ok) {
          if (adminErrorMessage) adminErrorMessage.textContent = '❌ ' + (data.error || 'Invalid credentials');
          adminPassword.value = '';
          return;
        }
        if (adminRemember && adminRemember.checked) localStorage.setItem('ankhuv_admin_remember', u);
        else localStorage.removeItem('ankhuv_admin_remember');
        localStorage.setItem('ankhuv_admin_token', data.token);
        sessionStorage.setItem('ankhuv_admin_logged_in', 'true');
        closeAdminLogin();
        openAdminDashboard();
        showToast('Welcome Admin! 👋', 'Logged in successfully.');
      } catch (err) {
        if (adminErrorMessage) adminErrorMessage.textContent = '❌ Server error. Check backend.';
      }
    });
  }

  /* ==========================================
     18. ADMIN DASHBOARD → SQL BACKEND
     ========================================== */
  function openAdminDashboard() {
    if (!adminDashboardOverlay) return;
    adminDashboardOverlay.classList.add('active');
    adminDashboardOverlay.classList.add('show');
    document.body.classList.add('admin-active');
    document.body.style.overflow = 'hidden';
    loadAdminData();
  }
  function closeAdminDashboard() {
    if (adminDashboardOverlay) {
      adminDashboardOverlay.classList.remove('active');
      adminDashboardOverlay.classList.remove('show');
    }
    document.body.classList.remove('admin-active');
    document.body.style.overflow = '';
  }

  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      localStorage.removeItem('ankhuv_admin_token');
      sessionStorage.removeItem('ankhuv_admin_logged_in');
      closeAdminDashboard();
      showToast('Logged Out', 'See you soon! 👋');
    });
  }

  const adminMenuItems = document.querySelectorAll('.admin-menu-item[data-page]');
  const adminViews = document.querySelectorAll('.admin-view');
  const adminPageTitle = document.getElementById('adminPageTitle');
  const pageTitles = { dashboard: 'Dashboard', contacts: 'Contacts', orders: 'Orders', chats: 'Chats', analytics: 'Analytics', settings: 'Settings' };

  function switchAdminPage(page) {
    adminMenuItems.forEach(item => item.classList.toggle('active', item.dataset.page === page));
    adminViews.forEach(view => view.classList.toggle('active', view.id === 'adminView-' + page));
    if (adminPageTitle) adminPageTitle.textContent = pageTitles[page] || 'Dashboard';
  }

  adminMenuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      switchAdminPage(item.dataset.page);
    });
  });

  document.querySelectorAll('.admin-card-link[data-page], .notif-footer a[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchAdminPage(link.dataset.page);
    });
  });

  const adminBell = document.getElementById('adminBell');
  const adminBellWrap = document.querySelector('.admin-bell-wrap');
  if (adminBell && adminBellWrap) {
    adminBell.addEventListener('click', (e) => {
      e.stopPropagation();
      adminBellWrap.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!adminBellWrap.contains(e.target)) adminBellWrap.classList.remove('open');
    });
  }
  const notifClear = document.querySelector('.notif-clear');
  if (notifClear) {
    notifClear.addEventListener('click', () => {
      const list = document.querySelector('.notif-list');
      if (list) list.innerHTML = '<div style="padding:24px;text-align:center;color:#4a6472;font-size:0.8rem;">No new notifications</div>';
      const count = document.querySelector('.admin-bell-count');
      if (count) count.style.display = 'none';
    });
  }

  async function adminFetch(path) {
    const token = localStorage.getItem('ankhuv_admin_token');
    const res = await fetch(`${API}${path}`, { headers: { Authorization: `Bearer ${token}` } });
    if (res.status === 401) {
      localStorage.removeItem('ankhuv_admin_token');
      sessionStorage.removeItem('ankhuv_admin_logged_in');
      closeAdminDashboard();
      openAdminLogin();
      return null;
    }
    return res.json();
  }

  async function loadAdminData() {
    try {
      const stats = await adminFetch('/api/admin/stats');
      if (stats) {
        const nums = document.querySelectorAll('.admin-stat-num');
        if (nums[0]) nums[0].textContent = stats.contacts;
        if (nums[1]) nums[1].textContent = stats.bookings;
        if (nums[2]) nums[2].textContent = '₹' + Number(stats.revenue).toLocaleString('en-IN');
        if (nums[3]) nums[3].textContent = stats.newsletter;
      }
      const contacts = await adminFetch('/api/admin/contacts');
      if (contacts) { renderRecentContacts(contacts); renderContactsList(contacts); }
      const bookings = await adminFetch('/api/admin/bookings');
      if (bookings) { renderRecentOrders(bookings); renderOrdersList(bookings); }
      const chats = await adminFetch('/api/admin/chats');
      if (chats) renderChatsList(chats);
    } catch (err) {
      console.error('loadAdminData:', err);
    }
  }

  const initials = (name) => (name || '?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  let allContacts = [], allBookings = [];

  function renderRecentContacts(contacts) {
    const el = document.getElementById('adminRecentContacts');
    if (!el) return;
    allContacts = contacts;
    el.innerHTML = contacts.slice(0, 4).map(c => `
      <div class="admin-list-item">
        <div class="admin-list-avatar">${initials(c.name)}</div>
        <div class="admin-list-body"><strong>${c.name}</strong><span>${c.service || 'General'}</span></div>
        <div class="admin-list-meta">${new Date(c.created_at).toLocaleDateString()}</div>
      </div>
    `).join('') || '<p style="color:#4a6472;font-size:0.8rem;">No contacts yet.</p>';
  }

  function renderRecentOrders(bookings) {
    const el = document.getElementById('adminRecentOrders');
    if (!el) return;
    allBookings = bookings;
    el.innerHTML = bookings.slice(0, 4).map(b => `
      <div class="admin-list-item">
        <div class="admin-list-avatar">${initials(b.name)}</div>
        <div class="admin-list-body"><strong>${b.name}</strong><span>₹${Number(b.amount).toLocaleString('en-IN')}</span></div>
        <div class="admin-list-meta">${b.status}</div>
      </div>
    `).join('') || '<p style="color:#4a6472;font-size:0.8rem;">No orders yet.</p>';
  }

  function renderContactsList(contacts, filter = 'all', search = '') {
    const el = document.getElementById('adminContactsList');
    if (!el) return;
    let list = contacts || allContacts;
    if (filter !== 'all') list = list.filter(c => c.status === filter);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(c =>
        (c.name || '').toLowerCase().includes(s) ||
        (c.email || '').toLowerCase().includes(s) ||
        (c.service || '').toLowerCase().includes(s)
      );
    }
    el.innerHTML = list.map(c => `
      <div class="admin-item-card">
        <div class="admin-item-head">
          <strong>${c.name}</strong>
          <span class="admin-item-status ${c.status}">${c.status}</span>
        </div>
        <div class="admin-item-body">
          📧 ${c.email} &nbsp;|&nbsp; 📞 ${c.phone}<br>
          🛠️ ${c.service || '-'} · ${c.project_type || '-'} · ${c.budget || '-'}<br>
          ⏱️ ${c.timeline || '-'}<br>
          💬 ${c.message || '-'}<br>
          <span style="color:#4a6472;font-size:0.7rem;">${new Date(c.created_at).toLocaleString()}</span>
        </div>
      </div>
    `).join('') || '<p style="color:#4a6472;font-size:0.8rem;padding:20px;">No contacts found.</p>';
  }

  function renderOrdersList(bookings, filter = 'all', search = '') {
    const el = document.getElementById('adminOrdersList');
    if (!el) return;
    let list = bookings || allBookings;
    if (filter !== 'all') list = list.filter(b => b.status === filter);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(b =>
        (b.name || '').toLowerCase().includes(s) ||
        (b.email || '').toLowerCase().includes(s) ||
        (b.package_name || '').toLowerCase().includes(s)
      );
    }
    el.innerHTML = list.map(b => `
      <div class="admin-item-card">
        <div class="admin-item-head">
          <strong>${b.name} — ₹${Number(b.amount).toLocaleString('en-IN')}</strong>
          <span class="admin-item-status ${b.status}">${b.status}</span>
        </div>
        <div class="admin-item-body">
          📧 ${b.email} &nbsp;|&nbsp; 📞 ${b.phone}<br>
          📦 ${b.package_name || '-'}<br>
          <span style="color:#4a6472;font-size:0.7rem;">${new Date(b.created_at).toLocaleString()}</span>
        </div>
      </div>
    `).join('') || '<p style="color:#4a6472;font-size:0.8rem;padding:20px;">No orders found.</p>';
  }

  function renderChatsList(chats) {
    const el = document.getElementById('adminChatsList');
    if (!el) return;
    el.innerHTML = chats.map(c => `
      <div class="admin-list-item">
        <div class="admin-list-avatar">${initials(c.sender || 'U')}</div>
        <div class="admin-list-body"><strong>${c.sender || 'User'}</strong><span>${c.message || ''}</span></div>
        <div class="admin-list-meta">${new Date(c.created_at).toLocaleTimeString()}</div>
      </div>
    `).join('') || '<p style="color:#4a6472;font-size:0.8rem;">No chats yet.</p>';
  }

  document.querySelectorAll('#adminView-contacts .admin-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#adminView-contacts .admin-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const search = document.getElementById('adminContactSearch')?.value || '';
      renderContactsList(allContacts, btn.dataset.status, search);
    });
  });

  document.querySelectorAll('#adminView-orders .admin-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#adminView-orders .admin-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const search = document.getElementById('adminOrderSearch')?.value || '';
      renderOrdersList(allBookings, btn.dataset.status, search);
    });
  });

  const adminContactSearch = document.getElementById('adminContactSearch');
  if (adminContactSearch) {
    adminContactSearch.addEventListener('input', () => {
      const activeFilter = document.querySelector('#adminView-contacts .admin-filter.active')?.dataset.status || 'all';
      renderContactsList(allContacts, activeFilter, adminContactSearch.value);
    });
  }
  const adminOrderSearch = document.getElementById('adminOrderSearch');
  if (adminOrderSearch) {
    adminOrderSearch.addEventListener('input', () => {
      const activeFilter = document.querySelector('#adminView-orders .admin-filter.active')?.dataset.status || 'all';
      renderOrdersList(allBookings, activeFilter, adminOrderSearch.value);
    });
  }

  const settingsForm = document.querySelector('.admin-settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Saved! 💾', 'Profile settings updated successfully.');
    });
  }

  /* ==========================================
     19. SMOOTH SCROLL
     ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ==========================================
     20. REVEAL ON SCROLL
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal, .section-header, .service-card, .process-card, .portfolio-item, .testimonial-card, .faq-item, .trust-badge-item, .about-mini-card, .tech-item, .blog-card, .case-study-card, .package-card, .extra-card, .p-value-card, .p-why-card, .p-journey-item');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealElements.forEach(el => {
      if (!el.classList.contains('reveal')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)';
      }
      revealObserver.observe(el);
    });
  }

  /* ==========================================
     21. INIT
     ========================================== */
  updateActiveNavLink();
  updateBackToTop();
  console.log('%c🚀 Ankhuv Studio Loaded — Backend Connected', 'color:#10b981;font-size:16px;font-weight:bold;');
  console.log('%cBackend: ' + API, 'color:#34d399;font-size:12px;');
  console.log('%cAdmin: admin / ankhuv2025', 'color:#fbbf24;font-size:12px;');
});
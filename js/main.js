/* ============================================
   Smart Garbage Sorting Robot - i18n & Interactions
   ============================================ */

// ==================== LANGUAGE DATA ====================
const i18n = {
  zh: {
    nav_home: '首页',
    nav_features: '功能介绍',
    nav_about: '关于我们',
    nav_contact: '联系我们',
    hero_title: '智能垃圾分类',
    hero_title_highlight: '存储机器人',
    hero_desc: '融合语音交互、颜色识别与物联网技术，实现垃圾自动分类存储。支持中英文界面、云端监控，让环保更智慧。',
    hero_btn_learn: '了解更多',
    hero_btn_contact: '联系我们',
    stat_accuracy: '识别准确率',
    stat_modes: '工作模式',
    stat_distance: '安全距离',
    stat_iot: 'IoT 实时监控',
    features_title: '核心功能',
    features_subtitle: '六大核心能力，打造全自动智能垃圾分类解决方案',
    feat_voice_title: '语音交互引导',
    feat_voice_desc: '通过机器人内置音响系统，语音提示用户如何正确投放垃圾，支持中英文双语引导。',
    feat_color_title: '颜色识别分类',
    feat_color_desc: '搭载高精度颜色传感器，根据垃圾颜色判断类别，自动分类存储到对应容器。',
    feat_lcd_title: 'LCD 屏幕显示',
    feat_lcd_desc: '配备高清 LCD 显示屏，实时显示工作状态、进度和操作指引，让交互更直观。',
    feat_led_title: 'LED 状态指示',
    feat_led_desc: '多色 LED 指示灯反馈当前系统状态，绿色正常、黄色提示、红色告警一目了然。',
    feat_iot_title: '物联网远程监控',
    feat_iot_desc: '基于 L610 通信模块，支持手机端实时查看垃圾桶状态，存储空间不足时自动上报物业中心。',
    feat_safety_title: '安全距离检测',
    feat_safety_desc: '内置人体感应传感器，确保用户在场且与机器人保持至少 10 cm 安全距离后启动工作。',
    how_title: '工作流程',
    how_subtitle: '全自动运行，无需人工干预，四步完成垃圾智能分类',
    how_step1_title: '用户靠近',
    how_step1_desc: '传感器检测用户在场，确认安全距离 ≥ 10 cm',
    how_step2_title: '颜色识别',
    how_step2_desc: '摄像头捕捉垃圾颜色，AI 算法自动分类',
    how_step3_title: '分类存储',
    how_step3_desc: '舵机驱动仓门开启，垃圾投入对应容器',
    how_step4_title: '云端上报',
    how_step4_desc: 'IoT 模块实时同步状态，存储满时告警',
    modes_title: '工作模式',
    modes_subtitle: '支持两种工作模式，满足不同场景需求',
    mode_op_title: '操作模式',
    mode_op_item1: '全自动垃圾分类存储',
    mode_op_item2: '语音交互引导用户操作',
    mode_op_item3: 'LCD 屏幕实时显示工作进度',
    mode_op_item4: 'LED 指示灯反馈系统状态',
    mode_op_item5: 'IoT 模块上报数据到云端',
    mode_op_item6: '通过上位机设置初始参数',
    mode_mt_title: '维护模式',
    mode_mt_item1: '系统自检与传感器校准',
    mode_mt_item2: '固件升级与参数调整',
    mode_mt_item3: 'Android 上位机远程配置',
    mode_mt_item4: '垃圾容器手动清空',
    mode_mt_item5: '运行日志导出与分析',
    mode_mt_item6: '异常状态诊断与恢复',
    specs_title: '技术规格',
    specs_subtitle: '详细技术参数一览',
    spec_mcu: '主控芯片',
    spec_sensor: '颜色传感器',
    spec_display: '显示屏',
    spec_comm: '通信模块',
    spec_power: '供电方式',
    spec_distance: '检测距离',
    spec_app: '上位机系统',
    spec_led: 'LED 指示灯',
    spec_voice: '语音模块',
    video_title: '演示视频',
    video_subtitle: '观看机器人实际工作演示',
    video_hint: '点击播放演示视频（可替换为实际视频文件）',
    gallery_title: '产品图集',
    gallery_subtitle: '多角度展示机器人设计与结构',
    cta_title: '让垃圾分类更智能',
    cta_desc: '智能垃圾分类存储机器人，以科技之力推动环保事业',
    cta_btn: '立即咨询',
    footer_desc: '智能垃圾分类存储机器人 —— 融合 AI 视觉、语音交互与物联网技术，为智慧城市提供全自动垃圾分类解决方案。',
    footer_links: '快速链接',
    footer_contact: '联系方式',
    footer_email: '邮箱：contact@smartbin-tech.com',
    footer_phone: '电话：+86 138-0000-0000',
    footer_address: '地址：广东省深圳市南山区科技园',
    footer_copy: '© 2025 SmartBin Tech. All rights reserved.',
    about_title: '关于我们',
    about_subtitle: '了解团队与项目背后的故事',
    about_name: '张明远',
    about_role: '项目负责人 / 嵌入式系统工程师',
    about_bio: '深圳大学电子信息工程专业大四学生，专注于嵌入式系统与物联网应用开发。本项目为毕业设计作品，旨在通过技术手段解决垃圾分类难题。',
    info_label_major: '专业',
    info_value_major: '电子信息工程',
    info_label_school: '学校',
    info_value_school: '深圳大学',
    info_label_grade: '年级',
    info_value_grade: '2022 级本科',
    info_label_email: '邮箱',
    info_value_email: 'mingyuan.zhang@example.com',
    info_label_location: '所在地',
    info_value_location: '广东省深圳市',
    info_label_advisor: '指导教师',
    info_value_advisor: '李志强 副教授',
    skill_embedded: '嵌入式开发',
    skill_iot: '物联网',
    skill_pcb: 'PCB 设计',
    skill_python: 'Python',
    skill_c: 'C/C++',
    skill_computer_vision: '计算机视觉',
    skill_android: 'Android',
    skill_3d: '3D 打印',
    contact_title: '联系我们',
    contact_subtitle: '有任何问题或合作意向，欢迎与我们取得联系',
    contact_info_title: '联系方式',
    contact_address_label: '地址',
    contact_address_value: '广东省深圳市南山区南海大道 3688 号深圳大学',
    contact_email_label: '邮箱',
    contact_email_value: 'mingyuan.zhang@example.com',
    contact_phone_label: '电话',
    contact_phone_value: '+86 138-0000-0000',
    contact_form_title: '发送消息',
    form_name: '姓名',
    form_email: '邮箱',
    form_subject: '主题',
    form_message: '留言内容',
    form_submit: '提交留言',
    form_name_placeholder: '请输入您的姓名',
    form_email_placeholder: '请输入您的邮箱',
    form_subject_placeholder: '请输入主题',
    form_message_placeholder: '请输入您想咨询的内容...',
    form_success: '留言已发送，我们会尽快回复！',
    features_banner_title: '功能介绍',
    features_banner_subtitle: '深入了解智能垃圾分类存储机器人的全部功能特性',
    about_banner_title: '关于我们',
    about_banner_subtitle: '了解团队背景与项目信息',
    contact_banner_title: '联系我们',
    contact_banner_subtitle: '期待您的咨询与合作',
    bc_home: '首页',
    bc_features: '功能介绍',
    bc_about: '关于我们',
    bc_contact: '联系我们',
    not_found_title: '页面未找到',
    not_found_desc: '您访问的页面不存在',
    not_found_btn: '返回首页',
  },
  en: {
    nav_home: 'Home',
    nav_features: 'Features',
    nav_about: 'About',
    nav_contact: 'Contact',
    hero_title: 'Smart Garbage Sorting',
    hero_title_highlight: 'Storage Robot',
    hero_desc: 'Integrating voice interaction, color recognition and IoT technology for automatic garbage sorting. Bilingual interface and cloud monitoring for smarter environmental protection.',
    hero_btn_learn: 'Learn More',
    hero_btn_contact: 'Contact Us',
    stat_accuracy: 'Recognition Accuracy',
    stat_modes: 'Working Modes',
    stat_distance: 'Safe Distance',
    stat_iot: 'IoT Monitoring',
    features_title: 'Core Features',
    features_subtitle: 'Six core capabilities delivering a fully automatic intelligent garbage sorting solution',
    feat_voice_title: 'Voice Guidance',
    feat_voice_desc: 'Built-in speaker system provides voice prompts to guide users on proper garbage disposal, supporting bilingual guidance in Chinese and English.',
    feat_color_title: 'Color Recognition',
    feat_color_desc: 'High-precision color sensor identifies garbage type by color and automatically sorts into the corresponding storage container.',
    feat_lcd_title: 'LCD Display',
    feat_lcd_desc: 'High-definition LCD screen shows real-time status, progress and operation instructions for intuitive human-robot interaction.',
    feat_led_title: 'LED Indicators',
    feat_led_desc: 'Multi-color LED indicators show system status at a glance — green for normal, yellow for alert, red for warning.',
    feat_iot_title: 'IoT Remote Monitoring',
    feat_iot_desc: 'L610 communication module enables real-time status viewing on mobile devices and automatic alerts to property center when storage is full.',
    feat_safety_title: 'Safety Distance Detection',
    feat_safety_desc: 'Built-in proximity sensor ensures the user is present and maintains at least 10 cm distance before operation begins.',
    how_title: 'How It Works',
    how_subtitle: 'Fully automatic operation with no human intervention — four steps to intelligent sorting',
    how_step1_title: 'User Approaches',
    how_step1_desc: 'Sensor detects user presence and confirms safe distance ≥ 10 cm',
    how_step2_title: 'Color Recognition',
    how_step2_desc: 'Camera captures garbage color and AI algorithm classifies automatically',
    how_step3_title: 'Sorted Storage',
    how_step3_desc: 'Servo-driven compartment door opens and garbage enters the correct container',
    how_step4_title: 'Cloud Reporting',
    how_step4_desc: 'IoT module syncs status in real time and alerts when storage is full',
    modes_title: 'Working Modes',
    modes_subtitle: 'Two working modes to meet different scenario requirements',
    mode_op_title: 'Operation Mode',
    mode_op_item1: 'Fully automatic garbage sorting and storage',
    mode_op_item2: 'Voice interaction guiding user operations',
    mode_op_item3: 'LCD screen displays real-time progress',
    mode_op_item4: 'LED indicators show system status',
    mode_op_item5: 'IoT module uploads data to cloud',
    mode_op_item6: 'Initial parameters set via host computer',
    mode_mt_title: 'Maintenance Mode',
    mode_mt_item1: 'System self-check and sensor calibration',
    mode_mt_item2: 'Firmware upgrade and parameter adjustment',
    mode_mt_item3: 'Android host computer remote configuration',
    mode_mt_item4: 'Manual container emptying',
    mode_mt_item5: 'Operation log export and analysis',
    mode_mt_item6: 'Abnormal state diagnosis and recovery',
    specs_title: 'Technical Specifications',
    specs_subtitle: 'Detailed technical parameters',
    spec_mcu: 'Main Controller',
    spec_sensor: 'Color Sensor',
    spec_display: 'Display',
    spec_comm: 'Communication Module',
    spec_power: 'Power Supply',
    spec_distance: 'Detection Distance',
    spec_app: 'Host System',
    spec_led: 'LED Indicators',
    spec_voice: 'Voice Module',
    video_title: 'Demo Video',
    video_subtitle: 'Watch the robot in action',
    video_hint: 'Click to play demo video (replace with actual video file)',
    gallery_title: 'Product Gallery',
    gallery_subtitle: 'Multi-angle showcase of robot design and structure',
    cta_title: 'Smarter Waste Sorting',
    cta_desc: 'Intelligent garbage sorting robot — empowering environmental protection with technology',
    cta_btn: 'Contact Now',
    footer_desc: 'Smart Garbage Sorting & Storage Robot — integrating AI vision, voice interaction, and IoT technology to deliver a fully automatic sorting solution for smart cities.',
    footer_links: 'Quick Links',
    footer_contact: 'Contact Info',
    footer_email: 'Email: contact@smartbin-tech.com',
    footer_phone: 'Phone: +86 138-0000-0000',
    footer_address: 'Address: Science Park, Nanshan, Shenzhen, China',
    footer_copy: '© 2025 SmartBin Tech. All rights reserved.',
    about_title: 'About Us',
    about_subtitle: 'Learn about the team and the story behind the project',
    about_name: 'Zhang Mingyuan',
    about_role: 'Project Lead / Embedded Systems Engineer',
    about_bio: 'Senior undergraduate student in Electronic Information Engineering at Shenzhen University, focused on embedded systems and IoT application development. This project is a graduation design work aimed at solving garbage sorting challenges through technology.',
    info_label_major: 'Major',
    info_value_major: 'Electronic Information Engineering',
    info_label_school: 'University',
    info_value_school: 'Shenzhen University',
    info_label_grade: 'Year',
    info_value_grade: 'Class of 2022, Undergraduate',
    info_label_email: 'Email',
    info_value_email: 'mingyuan.zhang@example.com',
    info_label_location: 'Location',
    info_value_location: 'Shenzhen, Guangdong, China',
    info_label_advisor: 'Advisor',
    info_value_advisor: 'Prof. Li Zhiqiang',
    skill_embedded: 'Embedded Systems',
    skill_iot: 'IoT',
    skill_pcb: 'PCB Design',
    skill_python: 'Python',
    skill_c: 'C/C++',
    skill_computer_vision: 'Computer Vision',
    skill_android: 'Android',
    skill_3d: '3D Printing',
    contact_title: 'Contact Us',
    contact_subtitle: 'Have questions or partnership inquiries? Feel free to reach out',
    contact_info_title: 'Contact Information',
    contact_address_label: 'Address',
    contact_address_value: '3688 Nanhai Ave, Nanshan District, Shenzhen University, Shenzhen, China',
    contact_email_label: 'Email',
    contact_email_value: 'mingyuan.zhang@example.com',
    contact_phone_label: 'Phone',
    contact_phone_value: '+86 138-0000-0000',
    contact_form_title: 'Send a Message',
    form_name: 'Name',
    form_email: 'Email',
    form_subject: 'Subject',
    form_message: 'Message',
    form_submit: 'Send Message',
    form_name_placeholder: 'Enter your name',
    form_email_placeholder: 'Enter your email',
    form_subject_placeholder: 'Enter subject',
    form_message_placeholder: 'Enter your message...',
    form_success: 'Message sent! We will get back to you soon.',
    features_banner_title: 'Features',
    features_banner_subtitle: 'Explore all the features of the Smart Garbage Sorting & Storage Robot',
    about_banner_title: 'About Us',
    about_banner_subtitle: 'Learn about the team background and project information',
    contact_banner_title: 'Contact Us',
    contact_banner_subtitle: 'We look forward to your inquiries and collaboration',
    bc_home: 'Home',
    bc_features: 'Features',
    bc_about: 'About',
    bc_contact: 'Contact',
    not_found_title: 'Page Not Found',
    not_found_desc: 'The page you requested does not exist',
    not_found_btn: 'Back to Home',
  }
};

// ==================== I18N ====================
let currentLang = localStorage.getItem('lang') || 'zh';

function t(key) {
  return i18n[currentLang][key] || i18n['zh'][key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.innerHTML = t(key);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });

  const page = document.body.getAttribute('data-page');
  if (page) {
    const titles = {
      home: { zh: '智能垃圾分类存储机器人 - 首页', en: 'Smart Garbage Sorting Robot - Home' },
      features: { zh: '功能介绍 - 智能垃圾分类存储机器人', en: 'Features - Smart Garbage Sorting Robot' },
      about: { zh: '关于我们 - 智能垃圾分类存储机器人', en: 'About Us - Smart Garbage Sorting Robot' },
      contact: { zh: '联系我们 - 智能垃圾分类存储机器人', en: 'Contact Us - Smart Garbage Sorting Robot' },
    };
    if (titles[page]) document.title = titles[page][currentLang];
  }
}

function switchLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
  applyTranslations();
}

function setActiveNav() {
  const page = document.body.getAttribute('data-page');
  document.querySelectorAll('nav a').forEach(link => {
    const linkPage = link.getAttribute('data-nav');
    link.classList.toggle('active', linkPage === page);
  });
}

function toggleMobileMenu() {
  document.querySelector('nav').classList.toggle('open');
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function handleContactForm(e) {
  e.preventDefault();
  showToast(currentLang === 'zh' ? i18n.zh.form_success : i18n.en.form_success);
  e.target.reset();
}

// ==================== SCROLL PROGRESS BAR ====================
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = progress + '%';
  });
}

// ==================== BACK TO TOP ====================
function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '↑';
  btn.title = 'Back to top';
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
}

// ==================== HEADER SCROLL EFFECT ====================
function initHeaderScroll() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ==================== REVEAL ON SCROLL ====================
function initRevealOnScroll() {
  const revealElements = document.querySelectorAll(
    '.feature-card, .mode-card, .workflow-step, .stat-item, .gallery-item, .contact-item, .about-grid, .specs-table, .video-placeholder, .section-header'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        setTimeout(() => entry.target.classList.add('revealed'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => observer.observe(el));
}

// ==================== COUNT-UP ANIMATION ====================
function initCounterAnimation() {
  const statNumbers = document.querySelectorAll('.stat-number');
  const targets = [];

  statNumbers.forEach(el => {
    const text = el.textContent.trim();
    // Parse number from text like "98%", "2", "10 cm", "24/7"
    const match = text.match(/^([\d.]+)/);
    if (!match) return;

    const prefix = '';
    const suffix = text.slice(match[0].length);
    const targetValue = parseFloat(match[1]);
    targets.push({ el, targetValue, suffix, animated: false });
  });

  if (targets.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      targets.forEach(t => {
        if (t.animated) return;
        t.animated = true;
        animateCounter(t.el, t.targetValue, t.suffix);
      });
    });
  }, { threshold: 0.5 });

  const statsStrip = document.querySelector('.stats-strip');
  if (statsStrip) observer.observe(statsStrip);
}

function animateCounter(el, target, suffix) {
  const duration = 1500;
  const startTime = performance.now();
  const startValue = 0;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = startValue + (target - startValue) * eased;

    if (Number.isInteger(target)) {
      el.textContent = Math.round(current) + suffix;
    } else {
      el.textContent = current.toFixed(1) + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target + suffix;
    }
  }

  requestAnimationFrame(update);
}

// ==================== 3D TILT FOR CARDS ====================
function init3DTilt() {
  const cards = document.querySelectorAll('.feature-card, .mode-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

// ==================== HERO 3D ROBOT CARD TILT ====================
function initHeroRobotTilt() {
  const robotCard = document.querySelector('.robot-card-inner');
  if (!robotCard) return;

  const wrapper = robotCard.parentElement;

  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    robotCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  wrapper.addEventListener('mouseleave', () => {
    robotCard.style.transform = 'rotateX(0) rotateY(0)';
  });
}

// ==================== PARTICLE SYSTEM ====================
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  const maxParticles = 60;
  let animationId;

  function resize() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height; // spread initial positions
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = -10;
      this.size = Math.random() * 2 + 0.8;
      this.speedY = Math.random() * 0.4 + 0.15;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.15;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      if (this.y > canvas.height + 10) { this.reset(); this.y = -10; }
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
    }

    draw(ctx) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,230,160,${this.opacity})`;
      ctx.fill();
    }
  }

  // Initialize particles
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,230,160,${0.06 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(ctx); });
    drawLines();
    animationId = requestAnimationFrame(animate);
  }

  animate();

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    if (animationId) cancelAnimationFrame(animationId);
  });
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
  });

  applyTranslations();
  setActiveNav();

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }

  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('nav').classList.remove('open');
    });
  });

  // Init all interactive features
  initScrollProgress();
  initBackToTop();
  initHeaderScroll();
  initRevealOnScroll();
  initCounterAnimation();
  init3DTilt();
  initHeroRobotTilt();
  initParticles();
});

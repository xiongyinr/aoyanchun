// ==================== INTERNATIONALIZATION ====================
const translations = {
    zh: {
        // Hero
        heroTitle: '把<em>真实需求</em>，<br>翻译成<em>可落地</em>的产品。',
        heroIntro: '奥艳春，中国海洋大学行政管理专业大三学生，正在寻找产品经理实习机会。擅长用户调研、数据分析与 AI 工具快速原型，习惯从真实场景出发定义问题。',
        terminalMini: 'whoami → 奥艳春 · 产品方向 · 用户研究 · 数据分析 · AI 原型',

        // About
        aboutTitle: '<em>Hello!</em> 我是奥艳春<br>关注产品、用户与 AI',
        aboutQ1: 'Q: 先介绍一下你自己吧。',
        aboutA1: 'A: 你好！我是奥艳春，中国海洋大学行政管理专业大三学生，GPA 3.736/4，正在寻找产品经理实习机会。我关注用户研究、公共管理与 AI 工具，喜欢从真实的人和场景出发理解问题。',
        aboutQ2: 'Q: 为什么想做产品经理？',
        aboutA2: 'A: 我喜欢把模糊的问题拆解成可以验证的假设。行政管理训练让我关注人与制度，SRDP 让我学会用问卷和调研接近真实需求，社团与活动经历则让我习惯把想法推进到落地——这正是产品经理每天在做的事。',
        aboutQ3: 'Q: 为什么适合产品岗位？',
        aboutA3: 'A: 用户研究的方法、数据分析的习惯、AI 工具的动手能力，以及把多方资源组织起来推进项目的经验。我擅长理解问题、判断优先级，并推动事情真正发生。',

        // Journey
        journeyTitle: '从<em>理解人</em>到<em>做成事</em>。',
        journeySubtitle: '行政管理给了我理解人与制度的视角，项目与社团经历让我练习把想法推进到落地。我正在把这两件事，变成产品经理的基本功。',
        milestone1Title: '中国海洋大学 · 行政管理',
        milestone1Desc: '2024/09 入学，GPA 3.736/4。社会学、统计学基础与应用、社会调查理论与方法、公共管理质性研究方法等课程，构成用户研究与需求分析的方法论基础；通过 CET-6。',
        milestone2Title: 'SRDP 本科生发展计划 · 研究成员',
        milestone2Desc: '围绕生成式 AI 对大学生学习方式创新的影响，参与研究主题梳理与调研，负责标准化问卷设计与多渠道调研，把研究问题转化为可分析的数据与初步洞察。',
        milestone3Title: 'O-Lab 创享会 · 综合管理部部长',
        milestone3Desc: '负责校级活动从策划、资源协调到现场执行的全流程；组织部门招新与面试，在多方协作中拆解任务、对齐节奏，推动活动有序落地。',
        milestone4Title: '九疑琴社 · 社长',
        milestone4Desc: '统筹社团日常运营、财务规划与课程安排；独立策划招新与路演，协调资源与执行流程，完成从 0 到 1 的活动落地与社群运营。',

        // Opinion
        opinionText: '好的产品<br>始于<em>真实的人</em><br>成于<em>落地</em>',
        opinionCredit: '— HOW I WORK',
        opinionExplanation: '用户研究不是寻找支持自己想法的证据，而是不断修正对问题的理解；产品也不是功能的堆叠，而是把资源、优先级和协作组织成一个可交付的结果。',

        // Projects
        projectsTitle: '实践案例',
        project1Title: 'SRDP · 生成式 AI 与大学生学习',
        project1Desc: '角色：研究成员。负责研究主题梳理、标准化问卷设计与多渠道调研，分析生成式 AI 对大学生学习行为与使用方式的影响，把研究问题转化为可分析的结论。',
        project2Title: 'O-Lab 创享会 · 校级活动统筹',
        project2Desc: '角色：综合管理部部长。负责校级活动从策划、资源协调到现场执行的全流程，并组织部门招新与面试，在多方协作中推动多项活动落地。',
        project3Title: '九疑琴社 · 社团运营与活动策划',
        project3Desc: '角色：社长。统筹社团日常运营、财务规划与课程安排，独立策划招新与路演，协调资源与执行流程，完成从 0 到 1 的活动落地。',

        // Skills
        skillsTitle: '产品能力',
        skill1Title: '用户研究与需求分析',
        skill1Desc: '能设计标准化问卷、组织多渠道调研，把模糊的问题拆成可验证的研究问题，并从信息中提炼初步需求与优先级。',
        skill2Title: '数据意识与分析',
        skill2Desc: '能运用 Python、Excel、SPSS 做数据清洗、统计与分析，用数据校验判断，而不是只凭直觉下结论。',
        skill3Title: 'AI 工具与快速原型',
        skill3Desc: '熟悉 Codex / Claude 等 AI 工具，能用 Vibe Coding 把想法快速做成简单 Demo，在低成本验证中推进产品原型。',
        skill4Title: '项目统筹与落地',
        skill4Desc: '有校级活动从策划、资源协调到现场执行的完整经验，习惯把目标拆成任务、对齐节奏，并对最终结果负责。',
        skill5Title: '跨团队沟通与协作',
        skill5Desc: '在活动、社团与项目里与不同角色对齐目标，组织招新与面试，能在多方诉求中找到可推进的共识。',
        skill6Title: '年轻用户与圈层洞察',
        skill6Desc: '长期使用社交媒体，关注年轻用户的兴趣偏好、热点内容与社区互动；熟悉游戏圈层，能从玩家视角观察产品体验与玩法设计。',

        // Contact
        contactTitle: 'Say Hi',
        contactSubtitle: '正在寻找产品经理实习机会，欢迎交流产品、用户与 AI。',
        contactQuote: '"知是行之始，行是知之成。"',

        // Footer
        footer: '© 2026 奥艳春 · 用研究理解用户，用产品创造价值'
    },
    en: {
        // Hero
        heroTitle: 'Turning <em>real needs</em><br>into <em>shippable</em> products.',
        heroIntro: 'Ao Yanchun is a junior in Public Administration at Ocean University of China, seeking a product management internship. She is skilled in user research, data analysis and rapid AI prototyping, and starts every problem from real people and real contexts.',
        terminalMini: 'whoami → Ao Yanchun · Product · User Research · Data · AI Prototyping',

        // About
        aboutTitle: '<em>Hello!</em> I\'m Ao Yanchun<br>focused on product, users and AI',
        aboutQ1: 'Q: Tell me a little about yourself.',
        aboutA1: 'A: Hello! I\'m Ao Yanchun, a junior in Public Administration at Ocean University of China with a GPA of 3.736/4, seeking a product management internship. I care about user research, public management and AI tools, and enjoy understanding problems through real people and real contexts.',
        aboutQ2: 'Q: Why product management?',
        aboutA2: 'A: I enjoy breaking ambiguous problems into testable assumptions. Public administration trained me to look at people and systems; SRDP taught me to approach real needs through surveys and fieldwork; student projects and communities taught me to move ideas into execution. That is what a product manager does every day.',
        aboutQ3: 'Q: Why are you a good fit for product roles?',
        aboutA3: 'A: A user-research toolkit, a data-driven habit, hands-on AI prototyping skills, and experience organizing people and resources to move projects forward. I am good at understanding problems, judging priorities and making things actually happen.',

        // Journey
        journeyTitle: 'From <em>understanding people</em> to <em>making things happen</em>.',
        journeySubtitle: 'Public administration gave me a lens on people and systems; projects and student communities taught me to turn ideas into execution. I am turning both into the foundations of product management.',
        milestone1Title: 'Ocean University of China · Public Administration',
        milestone1Desc: 'Enrolled in September 2024 with a GPA of 3.736/4. Coursework in sociology, statistics, social survey methods and qualitative research methods builds the methodological foundation for user research and needs analysis; passed CET-6.',
        milestone2Title: 'SRDP Undergraduate Development Program · Researcher',
        milestone2Desc: 'Studied how generative AI influences innovation in university students\' learning. Contributed to topic framing and fieldwork, designed standardized questionnaires and coordinated multi-channel research, turning research questions into analysable data and initial insights.',
        milestone3Title: 'O-Lab Innovation Club · Head of General Management',
        milestone3Desc: 'Owned university-level events end to end, from planning and resource coordination to on-site execution; organized department recruitment and interviews, breaking down tasks and aligning pace across multiple stakeholders.',
        milestone4Title: 'Jiuyi Guqin Society · President',
        milestone4Desc: 'Led daily operations, budgeting and course scheduling; independently planned recruitment and roadshow events, coordinating resources and execution to deliver activities and community operations from scratch.',

        // Opinion
        opinionText: 'Good products<br>start with <em>real people</em><br>and end with <em>delivery</em>.',
        opinionCredit: '— HOW I WORK',
        opinionExplanation: 'User research is not about finding evidence for what you already believe, but about continuously correcting your understanding of the problem. A product is not a pile of features, but resources, priorities and collaboration organized into a deliverable result.',

        // Projects
        projectsTitle: 'Selected Work',
        project1Title: 'SRDP · Generative AI & Student Learning',
        project1Desc: 'Role: researcher. Led topic framing, standardized questionnaire design and multi-channel fieldwork; analysed how generative AI shapes students\' learning behaviour and usage, turning research questions into analysable conclusions.',
        project2Title: 'O-Lab · University Event Operations',
        project2Desc: 'Role: Head of General Management. Owned university-level events from planning and resource coordination to on-site execution, and organized department recruitment and interviews, moving multiple activities forward through cross-team collaboration.',
        project3Title: 'Jiuyi Guqin Society · Operations & Events',
        project3Desc: 'Role: President. Led daily operations, budgeting and course scheduling; independently planned recruitment and roadshows, coordinating resources and execution to deliver activities from scratch.',

        // Skills
        skillsTitle: 'Product Capabilities',
        skill1Title: 'User Research & Needs Analysis',
        skill1Desc: 'Designs standardized questionnaires and organizes multi-channel research, breaking ambiguous problems into testable research questions and turning information into initial needs and priorities.',
        skill2Title: 'Data Literacy & Analysis',
        skill2Desc: 'Uses Python, Excel and SPSS for data cleaning, statistics and analysis, validating judgements with data rather than intuition alone.',
        skill3Title: 'AI Tools & Rapid Prototyping',
        skill3Desc: 'Familiar with Codex / Claude and other AI tools; uses vibe coding to turn ideas into simple demos and advance product prototypes through low-cost validation.',
        skill4Title: 'Project Planning & Delivery',
        skill4Desc: 'End-to-end experience in university events, from planning and resource coordination to on-site execution; breaks goals into tasks, aligns pace and owns the final result.',
        skill5Title: 'Cross-team Communication',
        skill5Desc: 'Aligns goals with different roles across events, communities and projects; organizes recruitment and interviews, and finds workable consensus among competing needs.',
        skill6Title: 'Youth & Community Insight',
        skill6Desc: 'Long-time social-media user with a keen eye for young users\' interests, trends and community interaction; familiar with gaming communities and able to observe product experience and gameplay design from a player\'s perspective.',

        // Contact
        contactTitle: 'Say Hi',
        contactSubtitle: 'Seeking a product management internship. Let\'s talk product, users and AI.',
        contactQuote: '"Knowledge is the beginning of action; action is the completion of knowledge."',

        // Footer
        footer: '© 2026 Ao Yanchun · Understanding users through research, creating value through products'
    }
};

let currentLang = 'zh';

// ==================== LANGUAGE SWITCHING ====================
function switchLanguage(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Save preference
    localStorage.setItem('preferredLang', lang);
}

// Language toggle button
document.addEventListener('DOMContentLoaded', () => {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'zh' ? 'en' : 'zh';
            switchLanguage(newLang);
        });
    }

    // Load saved language preference
    const savedLang = localStorage.getItem('preferredLang') || 'zh';
    if (savedLang !== 'zh') {
        switchLanguage(savedLang);
    }
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 48;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
window.addEventListener('load', () => {
    const animatedElements = document.querySelectorAll('.section-header, .section-title, .hero-label, .hero-title, .hero-intro, .project-card, .skill-card, .gallery-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// ==================== PARALLAX EFFECT ====================
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;

    // Parallax for hero visual
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        const offset = scrolled * 0.3;
        heroVisual.style.transform = `translateY(${offset}px)`;
    }

    // Parallax for background images
    const bgImages = document.querySelectorAll('.journey-bg-image, .opinion-bg, .contact-bg');
    bgImages.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const offset = (window.innerHeight - rect.top) * 0.1;
            img.style.transform = `translateY(${offset}px)`;
        }
    });

    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// ==================== IMAGE HOVER EFFECTS ====================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    const img = card.querySelector('.archive-image');
    if (img) {
        card.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.05)';
            img.style.transition = 'transform 0.6s ease';
        });
        card.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    }
});

const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    const img = item.querySelector('.archive-image');
    if (img) {
        item.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.1)';
            img.style.transition = 'transform 0.5s ease';
        });
        item.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    }
});

// ==================== HEADER SCROLL BEHAVIOR ====================
let lastScroll = 0;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    } else {
        header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ==================== PERFORMANCE: REDUCE MOTION ====================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
    });
}

// ==================== CONSOLE MESSAGE ====================
console.log('%c👋 欢迎来到我的个人档案！', 'font-size: 20px; font-weight: bold; color: #E8664A;');
console.log('%c如果你对代码感兴趣，欢迎查看源码 😊', 'font-size: 14px; color: #6D665A;');
console.log('%cBuilt with taste, code & AI', 'font-size: 12px; color: #C99735; font-style: italic;');

// ==================== LAZY LOADING IMAGES ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== RESIZE HANDLER ====================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalculate any position-dependent elements if needed
        updateParallax();
    }, 250);
});

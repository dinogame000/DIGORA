import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Circle,
  Code2,
  Cpu,
  Facebook,
  Film,
  Gauge,
  Instagram,
  Languages,
  Layers3,
  Lightbulb,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  MoveRight,
  PenTool,
  Send,
  Settings2,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';

type Language = 'en' | 'ar';
type ProjectFilter = 'all' | 'design' | 'branding' | 'web' | 'development' | 'video';
const logoPath = '/شعار_ديغورا_النيون_المستقبلي.png';
type ServiceOptionKey = 'graphic' | 'video' | 'software' | 'support' | 'unsure';

const serviceOptions = [
  { key: 'graphic', en: 'Graphic Design & Visual Identity', ar: 'التصميم والهوية' },
  { key: 'video', en: 'Video Editing & Multimedia', ar: 'المونتاج والوسائط' },
  { key: 'software', en: 'Software & Development', ar: 'البرمجيات والتطوير' },
  { key: 'support', en: 'Technical Support', ar: 'الدعم التقني' },
  { key: 'unsure', en: "I'm Not Sure Yet", ar: 'لست متأكد بعد' },
] as const;

const servicePhoneNumbers: Record<ServiceOptionKey, string> = {
  graphic: '201220933183',
  video: '201220933183',
  software: '201202477813',
  support: '201202477813',
  unsure: '201220933183',
};

const copy = {
  en: {
    nav: { home: 'Home', services: 'Services', about: 'About', work: 'Selected work', contact: 'Contact' },
    hero: {
      eyebrow: 'Independent digital studio · Cairo / Worldwide',
      title: 'We turn ideas into',
      titleAccent: 'digital experiences.',
      body: 'DIGORA blends sharp design, thoughtful technology, and practical support to help ambitious ideas move beautifully forward.',
      primary: 'Explore services',
      secondary: 'Start a project',
      scroll: 'Scroll to explore',
      note: 'DESIGN. CODE. CREATE.',
    },
    services: {
      eyebrow: 'What we do',
      title: 'One studio. Every layer of your digital presence.',
      body: 'From the first sketch to the final launch, we shape identities and digital products that feel clear, useful, and unmistakably yours.',
      action: 'Request a service',
      items: [
        { number: '01', title: 'Graphic design & branding', short: 'Build a visual language people remember.', description: 'Identity systems, campaigns, and interfaces with a clear point of view.', items: ['Logo design', 'Visual identity', 'Social media design', 'UI / UX design', 'Print & advertising'], tone: 'cyan', icon: PenTool },
        { number: '02', title: 'Video editing & multimedia', short: 'Give your story rhythm, energy, and motion.', description: 'Editorial cuts and motion details built for attention across every screen.', items: ['Professional editing', 'Promotional films', 'Social video', 'Motion graphics', 'Visual effects'], tone: 'purple', icon: Film },
        { number: '03', title: 'Software & development', short: 'Turn complex ideas into simple experiences.', description: 'Modern websites and tailored digital tools that are made to perform.', items: ['Website development', 'Software solutions', 'Application development', 'UI development', 'Digital products'], tone: 'blue', icon: Code2 },
        { number: '04', title: 'Technical support', short: 'Keep your tools fast, stable, and ready.', description: 'Friendly hands-on support for the systems your work depends on.', items: ['Windows installation', 'OS setup', 'Software installation', 'Driver setup', 'Troubleshooting'], tone: 'amber', icon: Wrench },
      ],
    },
    about: {
      eyebrow: 'The DIGORA approach',
      title: 'More than just digital services.',
      body: 'We bring creative thinking and technical precision into the same room. The result is work that looks considered, works hard, and makes the next step feel obvious.',
      manifesto: 'Ideas deserve a place to become real.',
      stats: [{ value: '04', label: 'creative disciplines' }, { value: '01', label: 'focused partner' }, { value: '∞', label: 'ways to begin' }],
      action: 'See our capabilities',
    },
    work: {
      eyebrow: 'Selected concepts',
      title: 'A glimpse of what we could make together.',
      body: 'A curated set of demonstration concepts showing the range of our thinking. No invented clients, just work made to spark possibilities.',
      filters: { all: 'All concepts', design: 'Graphic design', branding: 'Branding', web: 'Web design', development: 'Development', video: 'Video editing' },
      demo: 'Demonstration concept',
      view: 'View concept',
    },
    why: {
      eyebrow: 'Why DIGORA',
      title: 'Small studio energy. Serious digital thinking.',
      items: [
        { title: 'Creative thinking', body: 'Fresh visual directions that solve the real problem, not just decorate it.', icon: Lightbulb },
        { title: 'Modern technology', body: 'Thoughtful tools and clean builds that keep your experience quick and adaptable.', icon: Cpu },
        { title: 'Attention to detail', body: 'The small decisions add up to a product that feels calm, intentional, and premium.', icon: Gauge },
        { title: 'Customized solutions', body: 'No copy-paste packages. Your context shapes the right answer.', icon: Layers3 },
        { title: 'Professional quality', body: 'A clear process, reliable communication, and a finish worth showing off.', icon: ShieldCheck },
        { title: 'Reliable support', body: 'Practical help when the tech gets in the way of the work.', icon: Settings2 },
      ],
    },
    contact: {
      eyebrow: 'Let’s make the next move',
      title: 'Have an idea taking shape?',
      body: 'Tell us what you are building. We will turn your brief into a clear next conversation on WhatsApp.',
      formTitle: 'Start a project',
      formBody: 'A few details are enough to open the conversation.',
      name: 'Full name', namePlaceholder: 'Your name', contact: 'Contact information', contactPlaceholder: 'Phone or email', category: 'Service category', categoryPlaceholder: 'Choose a service', project: 'Project title', projectPlaceholder: 'What are we making?', description: 'Tell us about it', descriptionPlaceholder: 'A short description of your idea, goals, or timeline...', budget: 'Budget (optional)', budgetPlaceholder: 'e.g. 10,000 EGP', send: 'Open WhatsApp', sent: 'WhatsApp message prepared', sentBody: 'Your message is ready to send. We look forward to hearing from you.', required: 'Please complete the required fields.', whatsappOne: 'WhatsApp contact 1', whatsappTwo: 'WhatsApp contact 2', email: 'Email placeholder', social: 'Social channels', whatsappChannel: 'WhatsApp Channel', facebookPage: 'Facebook Page', emailValue: '[YOUR EMAIL]', note: 'Available for Egypt and online clients worldwide.'
    },
    footer: { line: 'Design. Code. Create.', rights: 'An independent creative & technology studio.' },
  },
  ar: {
    nav: { home: 'الرئيسية', services: 'الخدمات', about: 'عن ديغورا', work: 'أعمال مختارة', contact: 'تواصل معنا' },
    hero: {
      eyebrow: 'استوديو رقمي مستقل · القاهرة / العالم',
      title: 'نحوّل الأفكار إلى',
      titleAccent: 'تجارب رقمية.',
      body: 'تجمع ديغورا بين التصميم الذكي والتقنية المدروسة والدعم العملي لمساعدة الأفكار الطموحة على التقدم بشكل جميل.',
      primary: 'اكتشف خدماتنا',
      secondary: 'ابدأ مشروعاً',
      scroll: 'استكشف المزيد',
      note: 'صمّم. برمج. ابتكر.',
    },
    services: {
      eyebrow: 'ماذا نقدم',
      title: 'استوديو واحد. لكل طبقة من حضورك الرقمي.',
      body: 'من الفكرة الأولى وحتى الإطلاق النهائي، نبني هويات ومنتجات رقمية واضحة ومفيدة ومعبّرة عنك.',
      action: 'اطلب خدمة',
      items: [
        { number: '01', title: 'التصميم الجرافيكي والهوية', short: 'ابنِ لغة بصرية يتذكرها الناس.', description: 'هويات وحملات وواجهات ذات رؤية واضحة.', items: ['تصميم الشعارات', 'الهوية البصرية', 'تصاميم السوشيال', 'تصميم UI / UX', 'المطبوعات والإعلانات'], tone: 'cyan', icon: PenTool },
        { number: '02', title: 'المونتاج والوسائط المتعددة', short: 'امنح قصتك إيقاعاً وطاقة وحركة.', description: 'مونتاج وتفاصيل حركية مصممة لجذب الانتباه على كل شاشة.', items: ['مونتاج احترافي', 'فيديوهات ترويجية', 'فيديوهات للسوشيال', 'موشن جرافيك', 'مؤثرات بصرية'], tone: 'purple', icon: Film },
        { number: '03', title: 'البرمجيات والتطوير', short: 'حوّل الأفكار المعقدة إلى تجارب بسيطة.', description: 'مواقع حديثة وأدوات رقمية مخصصة مصممة للأداء.', items: ['تطوير المواقع', 'حلول برمجية', 'تطوير التطبيقات', 'تطوير الواجهات', 'منتجات رقمية'], tone: 'blue', icon: Code2 },
        { number: '04', title: 'الدعم التقني', short: 'حافظ على أدواتك سريعة ومستقرة وجاهزة.', description: 'دعم عملي وودود للأنظمة التي يعتمد عليها عملك.', items: ['تثبيت ويندوز', 'إعداد أنظمة التشغيل', 'تثبيت البرامج', 'إعداد التعريفات', 'حل المشكلات'], tone: 'amber', icon: Wrench },
      ],
    },
    about: {
      eyebrow: 'منهج ديغورا',
      title: 'أكثر من مجرد خدمات رقمية.',
      body: 'نجمع التفكير الإبداعي والدقة التقنية في مساحة واحدة. والنتيجة عمل متقن، عملي، ويجعل الخطوة التالية واضحة.',
      manifesto: 'كل فكرة تستحق مساحة لتصبح حقيقة.',
      stats: [{ value: '04', label: 'مجالات إبداعية' }, { value: '01', label: 'شريك متكامل' }, { value: '∞', label: 'طرق للبدء' }],
      action: 'تعرّف على قدراتنا',
    },
    work: {
      eyebrow: 'مفاهيم مختارة',
      title: 'لمحة عمّا يمكن أن نصنعه معاً.',
      body: 'مجموعة من المفاهيم التجريبية التي توضح تنوع أفكارنا. لا عملاء وهميين، فقط أعمال تفتح احتمالات جديدة.',
      filters: { all: 'كل المفاهيم', design: 'تصميم جرافيكي', branding: 'هوية بصرية', web: 'تصميم مواقع', development: 'تطوير', video: 'مونتاج' },
      demo: 'مفهوم تجريبي',
      view: 'شاهد المفهوم',
    },
    why: {
      eyebrow: 'لماذا ديغورا',
      title: 'طاقة استوديو صغير. تفكير رقمي جاد.',
      items: [
        { title: 'تفكير إبداعي', body: 'اتجاهات بصرية جديدة تحل المشكلة الحقيقية، لا تزينها فقط.', icon: Lightbulb },
        { title: 'تقنية حديثة', body: 'أدوات مدروسة وتجارب سريعة ومرنة.', icon: Cpu },
        { title: 'اهتمام بالتفاصيل', body: 'القرارات الصغيرة تصنع منتجاً هادئاً ومدروساً وفاخراً.', icon: Gauge },
        { title: 'حلول مخصصة', body: 'لا باقات مكررة. سياقك هو من يصنع الحل المناسب.', icon: Layers3 },
        { title: 'جودة احترافية', body: 'عملية واضحة وتواصل موثوق ونهاية تستحق العرض.', icon: ShieldCheck },
        { title: 'دعم موثوق', body: 'مساعدة عملية عندما تقف التقنية في طريق العمل.', icon: Settings2 },
      ],
    },
    contact: {
      eyebrow: 'لنبدأ الخطوة التالية',
      title: 'لديك فكرة بدأت تتشكل؟',
      body: 'أخبرنا بما تبنيه، وسنحوّل وصفك إلى محادثة واضحة على واتساب.',
      formTitle: 'ابدأ مشروعاً',
      formBody: 'بضعة تفاصيل تكفي لبدء الحوار.',
      name: 'الاسم بالكامل', namePlaceholder: 'اكتب اسمك', contact: 'بيانات التواصل', contactPlaceholder: 'الهاتف أو البريد الإلكتروني', category: 'نوع الخدمة', categoryPlaceholder: 'اختر الخدمة', project: 'اسم المشروع', projectPlaceholder: 'ماذا سنصنع؟', description: 'حدثنا عن المشروع', descriptionPlaceholder: 'وصف مختصر لفكرتك أو أهدافك أو الموعد المتوقع...', budget: 'الميزانية (اختياري)', budgetPlaceholder: 'مثال: 10,000 جنيه', send: 'فتح واتساب', sent: 'تم تجهيز رسالة واتساب', sentBody: 'رسالتك جاهزة للإرسال. نتطلع للتواصل معك.', required: 'يرجى إكمال الحقول المطلوبة.', whatsappOne: 'واتساب 1', whatsappTwo: 'واتساب 2', email: 'البريد الإلكتروني', social: 'قنوات التواصل', whatsappChannel: 'قناة واتساب', facebookPage: 'صفحة فيسبوك', emailValue: '[YOUR EMAIL]', note: 'متاحون في مصر وللعملاء حول العالم.'
    },
    footer: { line: 'صمّم. برمج. ابتكر.', rights: 'استوديو مستقل للإبداع والتقنية.' },
  },
} as const;

type ProjectVisual = 'identity' | 'restaurant' | 'campaign' | 'tech' | 'motion' | 'website' | 'mobile' | 'dashboard';
type ProjectCard = { id: number; title: string; arTitle: string; category: ProjectFilter; tags: string[]; tone: string; visual: ProjectVisual };

const projectCards: ProjectCard[] = [
  { id: 1, title: 'FORMA / visual identity', arTitle: 'FORMA / هوية بصرية', category: 'branding', tags: ['Branding', 'Identity'], tone: 'violet', visual: 'identity' },
  { id: 2, title: 'MESA / dining culture', arTitle: 'MESA / ثقافة الطعام', category: 'branding', tags: ['Restaurant', 'Print'], tone: 'orange', visual: 'restaurant' },
  { id: 3, title: 'MOVE / social campaign', arTitle: 'MOVE / حملة اجتماعية', category: 'design', tags: ['Campaign', 'Social'], tone: 'pink', visual: 'campaign' },
  { id: 4, title: 'NEXA / technology identity', arTitle: 'NEXA / هوية تقنية', category: 'branding', tags: ['Technology', 'Logo'], tone: 'blue', visual: 'tech' },
  { id: 5, title: 'PULSE / launch film', arTitle: 'PULSE / فيديو إطلاق', category: 'video', tags: ['Video', 'Motion'], tone: 'purple', visual: 'motion' },
  { id: 6, title: 'LUMA / digital experience', arTitle: 'LUMA / تجربة رقمية', category: 'web', tags: ['Web', 'UI / UX'], tone: 'cyan', visual: 'website' },
  { id: 7, title: 'MIRA / mobile companion', arTitle: 'MIRA / تطبيق جوال', category: 'web', tags: ['Mobile', 'Product'], tone: 'green', visual: 'mobile' },
  { id: 8, title: 'ATLAS / product dashboard', arTitle: 'ATLAS / لوحة منتجات', category: 'development', tags: ['Software', 'Dashboard'], tone: 'amber', visual: 'dashboard' },
];

function ProjectArtwork({ visual }: { visual: ProjectVisual }) {
  switch (visual) {
    case 'identity':
      return <div className="project-artwork artwork-identity" aria-hidden="true"><div className="identity-grid" /><div className="identity-disc" /><div className="identity-word">FORMA</div><span className="identity-line">OBJECT / 001</span><span className="identity-corner">F—24</span></div>;
    case 'restaurant':
      return <div className="project-artwork artwork-restaurant" aria-hidden="true"><div className="restaurant-plate"><span>MESA</span></div><div className="restaurant-menu"><span>DINING / CULTURE</span><i /><i /><i /></div><div className="restaurant-leaf leaf-one" /><div className="restaurant-leaf leaf-two" /><span className="restaurant-number">02</span></div>;
    case 'campaign':
      return <div className="project-artwork artwork-campaign" aria-hidden="true"><div className="campaign-sun" /><div className="campaign-copy"><span>MOVE</span><strong>MORE</strong></div><div className="campaign-bar bar-one" /><div className="campaign-bar bar-two" /><div className="campaign-sticker">GO / GO / GO</div><span className="campaign-foot">SOCIAL STUDY — 03</span></div>;
    case 'tech':
      return <div className="project-artwork artwork-tech" aria-hidden="true"><div className="tech-orbit orbit-a" /><div className="tech-orbit orbit-b" /><div className="tech-word">NEXA<span>+</span></div><div className="tech-signal"><i /><i /><i /><i /></div><span className="tech-code">SYSTEM / 04<br />CONNECTED BY DESIGN</span></div>;
    case 'motion':
      return <div className="project-artwork artwork-motion" aria-hidden="true"><div className="motion-frame frame-one" /><div className="motion-frame frame-two" /><div className="motion-play">▶</div><div className="motion-word">PULSE</div><div className="motion-timeline"><span /><span /><span /><span /></div><span className="motion-time">00:24 / 01:12</span></div>;
    case 'website':
      return <div className="project-artwork artwork-website" aria-hidden="true"><div className="browser-bar"><span /><span /><span /><b>LUMA.STUDIO</b></div><div className="website-hero"><small>NEW / DIGITAL MATTER</small><strong>Shape the<br />next signal.</strong><i /></div><div className="website-cards"><span /><span /><span /></div></div>;
    case 'mobile':
      return <div className="project-artwork artwork-mobile" aria-hidden="true"><div className="mobile-phone"><div className="mobile-notch" /><span className="mobile-greeting">GOOD<br /><b>MORNING</b></span><div className="mobile-ring" /><div className="mobile-card"><small>YOUR FOCUS</small><strong>82%</strong><span /></div><div className="mobile-nav"><i /><i /><i /><i /></div></div><span className="mobile-label">MIRA / 07</span></div>;
    case 'dashboard':
      return <div className="project-artwork artwork-dashboard" aria-hidden="true"><div className="dashboard-sidebar"><i /><i /><i /><i /></div><div className="dashboard-header"><span>ATLAS / OVERVIEW</span><b>● LIVE</b></div><div className="dashboard-stats"><span><small>REVENUE</small><strong>$84.2k</strong></span><span><small>GROWTH</small><strong>+24%</strong></span></div><div className="dashboard-chart"><i /><i /><i /><i /><i /><i /><i /></div><span className="dashboard-label">PRODUCT SYSTEM / 08</span></div>;
  }
}

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: `${(index % 7) * 0.7}s`,
  size: `${index % 3 === 0 ? 4 : 2}px`,
}));

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const t = copy[language];

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1300);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.3, 0.6] });
    sections.forEach((section) => observer.observe(section));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    target.style.setProperty('--pointer-x', `${x}`);
    target.style.setProperty('--pointer-y', `${y}`);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const contact = String(form.get('contact') ?? '').trim();
    const categoryKey = String(form.get('category') ?? '') as ServiceOptionKey;
    const selectedService = serviceOptions.find((option) => option.key === categoryKey);
    const project = String(form.get('project') ?? '').trim();
    const description = String(form.get('description') ?? '').trim();
    const budget = String(form.get('budget') ?? '').trim();
    if (!name || !contact || !selectedService || !project || !description) {
      setSubmitted(false);
      return;
    }
    const serviceLabel = `${selectedService.en} (${selectedService.ar})`;
    const message = language === 'ar'
      ? `مرحباً ديغورا، أود مناقشة مشروع جديد.\n\nالاسم: ${name}\nبيانات التواصل: ${contact}\nالخدمة: ${serviceLabel}\nالمشروع: ${project}\nالتفاصيل: ${description}\nالميزانية: ${budget || 'لم تحدد بعد'}`
      : `Hello DIGORA, I would like to discuss a new project.\n\nName: ${name}\nContact: ${contact}\nService: ${serviceLabel}\nProject: ${project}\nDetails: ${description}\nBudget: ${budget || 'Not set yet'}`;
    const whatsappNumber = servicePhoneNumbers[selectedService.key];
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    event.currentTarget.reset();
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'about', label: t.nav.about },
    { id: 'work', label: t.nav.work },
    { id: 'contact', label: t.nav.contact },
  ];
  const filters = Object.entries(t.work.filters) as [ProjectFilter, string][];
  const visibleProjects = filter === 'all' ? projectCards : projectCards.filter((project) => project.category === filter);

  return (
    <div className="site-shell">
      <div className={`loading-screen ${loading ? 'is-loading' : 'is-loaded'}`} aria-hidden={!loading}>
        <div className="loader-mark"><span>D</span></div>
        <div className="loader-word">DIGORA</div>
        <div className="loader-line"><span /></div>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <button className="brand-lockup" onClick={() => scrollTo('home')} aria-label="DIGORA home">
          <span className="brand-icon">D</span>
          <span className="brand-name">DIGORA</span>
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item.id} className={activeSection === item.id ? 'is-active' : ''} onClick={() => scrollTo(item.id)}>{item.label}</button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="language-toggle" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} aria-label="Switch language">
            <Languages size={16} /> <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>
          <button className="header-cta" onClick={() => scrollTo('contact')}><span>{language === 'en' ? 'Start a project' : 'ابدأ مشروعاً'}</span><ArrowUpRight size={16} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="particle-field" aria-hidden="true">{particles.map((particle) => <i key={particle.id} style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size, animationDelay: particle.delay }} />)}</div>
          <div className="hero-content page-width">
            <div className="hero-copy" data-reveal>
              <div className="eyebrow"><span className="eyebrow-dot" />{t.hero.eyebrow}</div>
              <p className="hero-note">{t.hero.note}</p>
              <h1>{t.hero.title}<br /><em>{t.hero.titleAccent}</em></h1>
              <p className="hero-description">{t.hero.body}</p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={() => scrollTo('services')}>{t.hero.primary}<ArrowUpRight size={18} /></button>
                <button className="button button-ghost" onClick={() => scrollTo('contact')}>{t.hero.secondary}<MoveRight size={18} /></button>
              </div>
              <div className="hero-footnote"><span>EG / 2024—25</span><span className="footnote-line" /><span>{language === 'en' ? 'Independent by design' : 'استقلال في كل تفاصيلنا'}</span></div>
            </div>
            <div className="hero-visual" onPointerMove={handlePointerMove} data-reveal>
              <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
              <div className="visual-ring ring-one" /><div className="visual-ring ring-two" />
              <div className="visual-core"><div className="core-face">D</div><div className="core-shine" /></div>
              <div className="visual-satellite satellite-one"><Circle size={8} fill="currentColor" /></div>
              <div className="visual-satellite satellite-two"><Circle size={5} fill="currentColor" /></div>
              <div className="visual-label label-top">DIGITAL<br /><strong>MATTER</strong></div>
              <div className="visual-label label-bottom">C / 01 <span>∞</span></div>
              <div className="visual-image"><img src={logoPath} alt="DIGORA logo" /></div>
            </div>
          </div>
          <button className="scroll-cue" onClick={() => scrollTo('services')}><span>{t.hero.scroll}</span><ArrowDownRight size={17} /></button>
        </section>

        <section id="services" className="section services-section">
          <div className="page-width">
            <div className="section-heading split-heading" data-reveal>
              <div><div className="eyebrow"><span className="eyebrow-dot" />{t.services.eyebrow}</div><h2>{t.services.title}</h2></div>
              <p>{t.services.body}</p>
            </div>
            <div className="services-list">
              {t.services.items.map((service, index) => {
                const Icon = service.icon;
                return <article key={service.number} className={`service-row service-${service.tone}`} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
                  <div className="service-number">{service.number}</div>
                  <div className="service-icon"><Icon size={25} strokeWidth={1.4} /></div>
                  <div className="service-main"><h3>{service.title}</h3><p className="service-short">{service.short}</p><p className="service-description">{service.description}</p></div>
                  <div className="service-list-items">{service.items.map((item) => <span key={item}><Check size={13} />{item}</span>)}</div>
                  <button className="service-action" onClick={() => scrollTo('contact')} aria-label={`${t.services.action}: ${service.title}`}><span>{t.services.action}</span><ArrowUpRight size={18} /></button>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-noise" />
          <div className="page-width about-layout">
            <div className="about-art" data-reveal onPointerMove={handlePointerMove}>
              <div className="art-index">/ 002 — METHOD</div>
              <div className="art-words"><span>IDEA</span><span>INTO</span><span>FORM</span></div>
              <div className="art-arc arc-a" /><div className="art-arc arc-b" /><div className="art-square" /><div className="art-cross">+</div>
              <div className="art-caption">CREATIVE<br />TECHNOLOGY<br />STUDIO</div>
            </div>
            <div className="about-copy" data-reveal>
              <div className="eyebrow"><span className="eyebrow-dot" />{t.about.eyebrow}</div>
              <h2>{t.about.title}</h2>
              <p className="about-body">{t.about.body}</p>
              <div className="manifesto">“{t.about.manifesto}”</div>
              <div className="about-stats">{t.about.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
              <button className="text-link" onClick={() => scrollTo('work')}>{t.about.action}<ArrowUpRight size={17} /></button>
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="page-width">
            <div className="section-heading work-heading" data-reveal>
              <div><div className="eyebrow"><span className="eyebrow-dot" />{t.work.eyebrow}</div><h2>{t.work.title}</h2></div>
              <p>{t.work.body}</p>
            </div>
            <div className="filter-bar" data-reveal>{filters.map(([key, label]) => <button key={key} className={filter === key ? 'is-selected' : ''} onClick={() => setFilter(key)}>{label}</button>)}</div>
            <div className="portfolio-grid" key={filter}>
              {visibleProjects.map((project, index) => <article className={`project-card project-${project.tone}`} key={project.id} data-reveal style={{ transitionDelay: `${index * 70}ms` }}>
                <div className="project-art"><ProjectArtwork visual={project.visual} /><div className="project-grid-lines" /><div className="project-watermark" aria-hidden="true"><img src={logoPath} alt="" /></div><div className="project-orb" /><span className="project-stamp">DG / 0{project.id}</span></div>
                <div className="project-info"><div><span className="project-demo">{t.work.demo}</span><h3>{language === 'en' ? project.title : project.arTitle}</h3><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button className="round-arrow" aria-label={`${t.work.view}: ${project.title}`} onClick={() => scrollTo('contact')}><ArrowUpRight size={18} /></button></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section why-section">
          <div className="page-width">
            <div className="section-heading why-heading" data-reveal><div><div className="eyebrow"><span className="eyebrow-dot" />{t.why.eyebrow}</div><h2>{t.why.title}</h2></div></div>
            <div className="why-grid">{t.why.items.map((item, index) => { const Icon = item.icon; return <article className="why-item" key={item.title} data-reveal style={{ transitionDelay: `${index * 60}ms` }}><div className="why-top"><span className="why-number">0{index + 1}</span><Icon size={22} strokeWidth={1.5} /></div><h3>{item.title}</h3><p>{item.body}</p></article>; })}</div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-glow" />
          <div className="page-width contact-layout">
            <div className="contact-intro" data-reveal><div className="eyebrow"><span className="eyebrow-dot" />{t.contact.eyebrow}</div><h2>{t.contact.title}</h2><p>{t.contact.body}</p><div className="contact-direct"><div className="direct-whatsapp-group"><a className="direct-contact" href="https://wa.me/201202477813" target="_blank" rel="noreferrer"><span className="direct-icon"><MessageCircle size={17} strokeWidth={2} /></span><span><small>{t.contact.whatsappOne}</small><strong>+20 120 247 7813</strong></span></a><a className="direct-contact" href="https://wa.me/201220933183" target="_blank" rel="noreferrer"><span className="direct-icon second-whatsapp"><MessageCircle size={17} strokeWidth={2} /></span><span><small>{t.contact.whatsappTwo}</small><strong>+20 122 093 3183</strong></span></a></div><div className="direct-details"><span>{t.contact.email}</span><strong>{t.contact.emailValue}</strong></div><div className="direct-details"><span>{t.contact.social}</span><div className="social-links"><a href="https://whatsapp.com/channel/0029Vb9UhPpA89Midjq7bV2l" target="_blank" rel="noreferrer"><MessageCircle size={15} /><strong>{t.contact.whatsappChannel}</strong></a><a href="https://www.facebook.com/share/1c59Bo4Pay/" target="_blank" rel="noreferrer"><Facebook size={15} /><strong>{t.contact.facebookPage}</strong></a></div></div></div><p className="availability"><span className="availability-dot" />{t.contact.note}</p></div>
            <form className="project-form" onSubmit={handleFormSubmit} data-reveal>
              <div className="form-heading"><span>{t.contact.formTitle}</span><p>{t.contact.formBody}</p></div>
              <div className="form-grid"><label>{t.contact.name}<input name="name" placeholder={t.contact.namePlaceholder} required /></label><label>{t.contact.contact}<input name="contact" placeholder={t.contact.contactPlaceholder} required /></label></div>
              <div className="form-grid"><label>{t.contact.category}<span className="select-wrap"><select name="category" defaultValue="" required><option value="" disabled>{t.contact.categoryPlaceholder}</option>{serviceOptions.map((option) => <option key={option.key} value={option.key}>{language === 'en' ? option.en : option.ar}</option>)}</select><ChevronDown size={16} /></span></label><label>{t.contact.project}<input name="project" placeholder={t.contact.projectPlaceholder} required /></label></div>
              <label>{t.contact.description}<textarea name="description" placeholder={t.contact.descriptionPlaceholder} rows={4} required /></label>
              <label>{t.contact.budget}<input name="budget" placeholder={t.contact.budgetPlaceholder} /></label>
              <button type="submit" className="submit-button"><span>{t.contact.send}</span><Send size={17} /></button>
              {submitted && <div className="form-success"><Check size={16} /><span><strong>{t.contact.sent}</strong>{t.contact.sentBody}</span></div>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="page-width footer-inner"><div className="footer-brand"><span className="brand-icon">D</span><strong>DIGORA</strong><span>{t.footer.rights}</span></div><p>{t.footer.line} <span>© 2024—25</span></p><div className="footer-links"><a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="mailto:[YOUR EMAIL]" aria-label="Email"><Mail size={18} /></a></div></div></footer>
    </div>
  );
}

export default App;

// تمام متن‌های سایت (انگلیسی و فارسی) و لینک‌ها. برای ویرایش محتوا فقط همین فایل را عوض کن.
// اطلاعات از رزومه گرفته شده و هیچ آمار یا نظر ساختگی وجود ندارد.
import type { Locale } from "./i18n";

export const LINKS = {
  github: "https://github.com/amvr-82",
  linkedin: "https://www.linkedin.com/in/amir-hossein-varmezyar-984a272a6/",
  email: "amirhossein.develope@gmail.com",
  resume: "/Amirhossein_Varmezyar_Resume.pdf", // put your PDF in /public
};

type Project = { id: string; name: string; cat: string; desc: string; tech: string[]; href?: string; featured?: boolean };

export type Dict = {
  nav: { id: string; label: string }[];
  hero: { badge: string; pre: string; hl: string; post: string; desc: string; cta1: string; cta2: string };
  stats: { v: string; l: string }[];
  projects: { title: string; sub: string; view: string; all: string; featured: string; case: string; list: Project[]; shot: string };
  about: { title: string; body: string; more: string; place: string };
  exp: { title: string; items: { co: string; role: string; period: string; place: string; desc: string; points: string[] }[] };
  stack: { title: string; groups: { name: string; items: string[] }[] };
  beyond: { title: string; items: { t: string; d: string }[] };
  process: { title: string; steps: { t: string; d: string }[] };
  values: { title: string; note: string; items: string[] };
  contact: { title: string; sub: string; cta: string };
  footer: { role: string; rights: string };
};

const en: Dict = {
  nav: [
    { id: "home", label: "Home" }, { id: "projects", label: "Projects" }, { id: "about", label: "About" },
    { id: "experience", label: "Experience" }, { id: "skills", label: "Skills" }, { id: "contact", label: "Contact" },
  ],
  hero: {
    badge: "AVAILABLE FOR INTERNATIONAL OPPORTUNITIES",
    pre: "I build digital experiences with ", hl: "code & purpose", post: ".",
    desc: "Front-End Developer specializing in React and Next.js, passionate about building modern, scalable and user-centered web applications.",
    cta1: "Explore My Work", cta2: "Download Resume",
  },
  stats: [
    { v: "3+ yrs", l: "Front-end development" },
    { v: "~8", l: "Company projects at Kiasho" },
    { v: "React · Next.js · TS", l: "Core technologies" },
    { v: "Dev + Coordination", l: "Professional focus" },
  ],
  projects: {
    title: "Selected Projects", sub: "A selection of products and digital experiences I've worked on.",
    view: "View Project", all: "View All Projects", featured: "Featured", case: "Read case study",
    shot: "Screenshot placeholder",
    list: [
      { id: "fixino", name: "Fixino", cat: "Automotive Service Marketplace", featured: true, href: "https://fixino.ir",
        desc: "A digital platform connecting vehicle owners with automotive repair professionals through a structured service and quotation experience.",
        tech: ["Next.js", "React", "TypeScript", "Redux", "Zustand", "Mapbox", "PWA"] },
      { id: "zayon", name: "Zayon", cat: "International Payment & Gaming Marketplace", href: "https://zayon.ir",
        desc: "Responsive pages and components built from Figma designs, in close collaboration with the designer.",
        tech: ["React", "TypeScript", "Tailwind", "Redux"] },
      { id: "menu", name: "Smart Restaurant Menu", cat: "Digital Restaurant Experience", href: "https://hamgit.ir/amirhossein.develope/rest-menu",
        desc: "A QR-based digital menu focused on accessible, convenient browsing, with an AI assistant for menu questions.",
        tech: ["React", "JavaScript", "QR Code"] },
      { id: "plant", name: "Plant", cat: "React Practice Application", href: "https://hamgit.ir/amirhossein.develope/plant",
        desc: "A responsive React app built on an established design system, practicing component architecture and state organization.",
        tech: ["React", "JavaScript", "CSS"] },
    ],
  },
  about: {
    title: "A little about me.",
    body: "I'm a Front-End Developer with an interest in building thoughtful digital products. My experience goes beyond writing code — I also understand project workflows, team collaboration, and the importance of user-centered design.",
    more: "More About Me", place: "Portrait placeholder",
  },
  exp: {
    title: "Professional Experience",
    items: [
      { co: "Kiasho Co.", role: "Front-End Developer · Project Manager · Office Manager", period: "Mar 2025 — Nov 2026", place: "Tehran, Iran",
        desc: "Hands-on front-end work alongside coordination of company projects across web and digital products.",
        points: [
          "Contributed to the delivery of approximately 8 company projects.",
          "Built pages and features with React, Next.js, TypeScript and Tailwind CSS.",
          "Led front-end coordination for Fixino, guiding a two-person team.",
          "Coordinated designers and developers, tracked progress, unblocked work.",
          "Took part in recruitment: resume screening, interviews, candidate selection.",
        ] },
      { co: "Parisan Travel", role: "WordPress Developer · Web Designer", period: "Mar 2024 — Mar 2026", place: "Tehran, Iran",
        desc: "Designed and launched the company's main website and maintained its content.",
        points: ["Built the site with WordPress and Elementor.", "Published blog articles and implemented on-page SEO improvements."] },
    ],
  },
  stack: {
    title: "Technologies I Work With",
    groups: [
      { name: "Core", items: ["HTML", "CSS", "JavaScript", "TypeScript"] },
      { name: "Frameworks", items: ["React", "Next.js"] },
      { name: "Styling", items: ["Tailwind CSS", "CSS Modules"] },
      { name: "State & Data", items: ["Redux Toolkit", "Zustand", "Zod", "Axios"] },
      { name: "Tools", items: ["Git", "GitHub", "VS Code", "Figma"] },
    ],
  },
  beyond: {
    title: "Beyond Coding",
    items: [
      { t: "Product Thinking", d: "Understanding user needs, product goals, and practical implementation decisions." },
      { t: "Project Coordination", d: "Organizing tasks, coordinating workflows, and tracking deliverables." },
      { t: "UI/UX Understanding", d: "Building interfaces with usability, clarity, consistency, and accessibility in mind." },
      { t: "Team Collaboration", d: "Working effectively with designers, developers, and cross-functional teams." },
    ],
  },
  process: {
    title: "How I Approach Development",
    steps: [
      { t: "Understand", d: "Understand the problem, requirements, and user needs." },
      { t: "Plan & Design", d: "Define the structure, experience, and implementation approach." },
      { t: "Develop", d: "Build reusable components and implement responsive interfaces." },
      { t: "Refine", d: "Test, optimize, improve accessibility, and refine the final experience." },
    ],
  },
  values: { title: "Professional Values", note: "Testimonials will appear here once verified recommendations are available.",
    items: ["Clarity over cleverness", "Consistency in every component", "Accessible by default", "Honest communication"] },
  contact: { title: "Let's build something meaningful.", sub: "Have a project or opportunity in mind? I'd love to hear from you.", cta: "Get in Touch" },
  footer: { role: "Front-End Developer", rights: "All rights reserved." },
};

const fa: Dict = {
  nav: [
    { id: "home", label: "خانه" }, { id: "projects", label: "پروژه‌ها" }, { id: "about", label: "درباره من" },
    { id: "experience", label: "تجربه" }, { id: "skills", label: "مهارت‌ها" }, { id: "contact", label: "تماس" },
  ],
  hero: {
    badge: "آماده همکاری بین‌المللی",
    pre: "تجربه‌های دیجیتال را با ", hl: "کد و هدف", post: " می‌سازم.",
    desc: "توسعه‌دهنده فرانت‌اند، متخصص React و Next.js؛ علاقه‌مند به ساخت اپلیکیشن‌های وب مدرن، مقیاس‌پذیر و کاربرمحور.",
    cta1: "نمونه‌کارها را ببینید", cta2: "دانلود رزومه",
  },
  stats: [
    { v: "+۳ سال", l: "توسعه فرانت‌اند" },
    { v: "حدود ۸", l: "پروژه شرکتی در کیاشو" },
    { v: "React · Next.js · TS", l: "فناوری‌های اصلی" },
    { v: "توسعه + هماهنگی", l: "تمرکز حرفه‌ای" },
  ],
  projects: {
    title: "پروژه‌های منتخب", sub: "گزیده‌ای از محصولات و تجربه‌های دیجیتالی که روی آن‌ها کار کرده‌ام.",
    view: "مشاهده پروژه", all: "همه پروژه‌ها", featured: "ویژه", case: "مطالعه موردی", shot: "جای اسکرین‌شات",
    list: [
      { id: "fixino", name: "فیکسینو", cat: "بازارچه خدمات خودرو", featured: true, href: "https://fixino.ir",
        desc: "پلتفرمی که صاحبان خودرو را از طریق فرایند ساختاریافته درخواست خدمت و دریافت قیمت، به متخصصان تعمیر متصل می‌کند.",
        tech: ["Next.js", "React", "TypeScript", "Redux", "Zustand", "Mapbox", "PWA"] },
      { id: "zayon", name: "زایون", cat: "بازارچه پرداخت و بازی بین‌المللی", href: "https://zayon.ir",
        desc: "پیاده‌سازی صفحات و کامپوننت‌های ریسپانسیو از روی طراحی فیگما، با همکاری نزدیک با طراح.",
        tech: ["React", "TypeScript", "Tailwind", "Redux"] },
      { id: "menu", name: "منوی هوشمند رستوران", cat: "تجربه دیجیتال رستوران", href: "https://hamgit.ir/amirhossein.develope/rest-menu",
        desc: "منوی دیجیتال مبتنی بر QR با تمرکز بر دسترسی‌پذیری و مرور راحت، همراه با دستیار هوش مصنوعی.",
        tech: ["React", "JavaScript", "QR Code"] },
      { id: "plant", name: "پلنت", cat: "اپلیکیشن تمرینی React", href: "https://hamgit.ir/amirhossein.develope/plant",
        desc: "اپلیکیشن ریسپانسیو بر پایه یک دیزاین‌سیستم مشخص، برای تمرین معماری کامپوننت و سازمان‌دهی state.",
        tech: ["React", "JavaScript", "CSS"] },
    ],
  },
  about: {
    title: "کمی درباره من",
    body: "من توسعه‌دهنده فرانت‌اند هستم و به ساخت محصولات دیجیتال سنجیده علاقه دارم. تجربه من فراتر از نوشتن کد است؛ با فرایند پروژه، کار تیمی و اهمیت طراحی کاربرمحور هم آشنا هستم.",
    more: "بیشتر درباره من", place: "جای عکس",
  },
  exp: {
    title: "تجربه حرفه‌ای",
    items: [
      { co: "شرکت کیاشو", role: "توسعه‌دهنده فرانت‌اند · مدیر پروژه · مدیر دفتر", period: "اسفند ۱۴۰۳ — آبان ۱۴۰۵", place: "تهران",
        desc: "کار عملی فرانت‌اند در کنار هماهنگی پروژه‌های شرکت در حوزه وب و محصولات دیجیتال.",
        points: [
          "مشارکت در تحویل حدود ۸ پروژه شرکتی.",
          "ساخت صفحات و ویژگی‌ها با React، Next.js، TypeScript و Tailwind CSS.",
          "هدایت هماهنگی فرانت‌اند پروژه فیکسینو و راهبری تیم دونفره.",
          "هماهنگی طراحان و توسعه‌دهندگان، پیگیری پیشرفت و رفع موانع.",
          "مشارکت در جذب نیرو: بررسی رزومه، مصاحبه و انتخاب نامزدها.",
        ] },
      { co: "پاریسان تراول", role: "توسعه‌دهنده وردپرس · طراح وب", period: "اسفند ۱۴۰۲ — اسفند ۱۴۰۴", place: "تهران",
        desc: "طراحی و راه‌اندازی وب‌سایت اصلی شرکت و نگهداری محتوای آن.",
        points: ["ساخت سایت با وردپرس و المنتور.", "انتشار مقالات وبلاگ و اجرای بهبودهای سئوی صفحه."] },
    ],
  },
  stack: {
    title: "فناوری‌هایی که با آن‌ها کار می‌کنم",
    groups: [
      { name: "پایه", items: ["HTML", "CSS", "JavaScript", "TypeScript"] },
      { name: "فریم‌ورک", items: ["React", "Next.js"] },
      { name: "استایل", items: ["Tailwind CSS", "CSS Modules"] },
      { name: "state و داده", items: ["Redux Toolkit", "Zustand", "Zod", "Axios"] },
      { name: "ابزارها", items: ["Git", "GitHub", "VS Code", "Figma"] },
    ],
  },
  beyond: {
    title: "فراتر از کدنویسی",
    items: [
      { t: "تفکر محصولی", d: "درک نیاز کاربر، اهداف محصول و تصمیم‌های عملی پیاده‌سازی." },
      { t: "هماهنگی پروژه", d: "سازمان‌دهی وظایف، هماهنگی جریان کار و پیگیری تحویل‌ها." },
      { t: "درک UI/UX", d: "ساخت رابط‌هایی با توجه به کاربردپذیری، وضوح، یکدستی و دسترسی‌پذیری." },
      { t: "همکاری تیمی", d: "کار مؤثر با طراحان، توسعه‌دهندگان و تیم‌های میان‌رشته‌ای." },
    ],
  },
  process: {
    title: "نگاه من به فرایند توسعه",
    steps: [
      { t: "درک مسئله", d: "شناخت مسئله، نیازمندی‌ها و نیاز کاربران." },
      { t: "برنامه‌ریزی و طراحی", d: "تعیین ساختار، تجربه کاربری و رویکرد پیاده‌سازی." },
      { t: "توسعه", d: "ساخت کامپوننت‌های قابل‌استفاده‌مجدد و رابط‌های ریسپانسیو." },
      { t: "بهبود", d: "تست، بهینه‌سازی، ارتقای دسترسی‌پذیری و پرداخت نهایی تجربه." },
    ],
  },
  values: { title: "ارزش‌های حرفه‌ای", note: "پس از دریافت توصیه‌نامه‌های تأییدشده، بخش نظرات اینجا اضافه می‌شود.",
    items: ["وضوح مهم‌تر از پیچیدگی", "یکدستی در هر کامپوننت", "دسترسی‌پذیری از ابتدا", "ارتباط صادقانه"] },
  contact: { title: "بیایید چیزی ارزشمند بسازیم.", sub: "پروژه یا فرصتی در ذهن دارید؟ خوشحال می‌شوم بشنوم.", cta: "تماس بگیرید" },
  footer: { role: "توسعه‌دهنده فرانت‌اند", rights: "تمامی حقوق محفوظ است." },
};

export const dict: Record<Locale, Dict> = { en, fa };
export const NAME: Record<Locale, string> = { en: "Amirhossein Varmezyar", fa: "امیرحسین ورمزیار" };

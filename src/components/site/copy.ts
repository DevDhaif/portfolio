export type Lang = 'en' | 'ar';

export const CV_HREF = '/cv/dhaifallah-al-farawi-cv-2026-12.pdf';

export const homeHref = (lang: Lang) => (lang === 'ar' ? '/ar' : '/');

/** A title with one word marked by the highlighter. */
export type Marked = { text: string; mark: string; after?: string };

type Job = { period: string; role: string; company: string; line: string; did: string[]; stack: string[] };
type Interest = { title: string; body: string };
type Service = { title: string; body: string };
type ToolLine = { label: string; items: string[] };

const en = {
    nav: { work: 'Work', about: 'About', writing: 'Writing', contact: 'Contact' },
    langSwitch: { label: 'العربية', href: '/ar', aria: 'اقرأ الموقع باللغة العربية' },
    logo: 'devdhaif',
    hero: {
        kicker: 'Software engineer',
        hi: "Hi, I'm",
        name: 'Dhaifallah',
        body: 'I turn ideas into working web products. I gather the requirements, plan the work, and build the whole system with Laravel and React. AI helps me at every step.',
        artLabel: 'Change the drawing',
        seeWork: 'See my work',
        cv: 'Download CV',
        art: 'made with care',
    },
    services: {
        title: { text: 'How I can ', mark: 'help' } as Marked,
        items: [
            { title: 'Understand the need', body: 'I talk with you and your users. Then I write down what the product must do.' },
            { title: 'Plan the work', body: 'I break the plan into small, clear tasks that the team can build and test.' },
            { title: 'Build the system', body: 'Laravel and PostgreSQL behind the scenes. React and Next.js on the screen.' },
            { title: 'Use AI', body: 'I use AI to plan, write, test, and ship faster. I review every result myself.' },
        ] as Service[],
    },
    work: {
        title: { text: 'Selected ', mark: 'work' } as Marked,
        intro: 'A few projects that show how I work.',
        view: 'View project',
        more: 'More projects',
        andMore: 'and more',
        empty: 'No projects yet.',
    },
    about: {
        title: { text: 'A little ', mark: 'about me' } as Marked,
        body: 'I started building websites in 2018. Today I take part in every step, from the first meeting to a product people use. I care about simple screens, fast pages, and full support for the Arabic language.',
        likeTitle: 'Fields I enjoy',
        likes: [
            { title: 'Fintech', body: 'Payments, investing, and money dashboards. Clear numbers help people decide with confidence.' },
            { title: 'Real estate', body: 'Property platforms, listings, and ownership tools. Big decisions need clear screens and an easy experience.' },
            { title: 'Startups', body: 'Taking a new idea from the first sketch to its first real users.' },
        ] as Interest[],
        experience: 'Experience',
        full: 'Full experience in my CV',
    },
    jobs: [
        {
            period: 'Jan 2026 – Now',
            role: 'Front-end engineer',
            company: 'Suhail Ventures',
            line: 'Web platforms for AI, e-learning, and real estate.',
            did: [
                'Built an AI assistant platform with the Claude API and cut repeat request costs by over 50%.',
                'Built a full-stack e-learning platform with online payments and live video sessions.',
                'Automated staging deployments with GitHub Actions and Docker.',
            ],
            stack: ['React', 'Next.js', 'TypeScript', 'AdonisJS', 'PostgreSQL', 'Docker'],
        },
        {
            period: 'Nov 2024 – Jan 2026',
            role: 'Front-end engineer',
            company: 'ADX',
            line: 'A digital signage platform: a campaign simulator, a playlist tool, and a dashboard for many companies.',
            did: [
                "Built the 'Try ADx' simulator, so clients preview a campaign on real screens before they pay.",
                'Built a drag-and-drop playlist tool with image editing in the browser.',
                'Added full Arabic and English support across the platform.',
                'Built role-based access for more than 8 user roles.',
            ],
            stack: ['React', 'Next.js', 'TypeScript', 'React Query', 'Zustand'],
        },
        {
            period: 'Jan 2020 – May 2024',
            role: 'Software engineer',
            company: 'Freelance',
            line: 'Full web systems for clients, from the first meeting to launch.',
            did: [
                'Delivered 5+ complete web apps with Laravel, React, and Next.js.',
                'Turned client ideas into clear requirements and a build plan.',
                'Reached 90+ Lighthouse scores and cut load times by 30 to 40%.',
            ],
            stack: ['Laravel', 'PHP', 'PostgreSQL', 'Next.js', 'React'],
        },
        {
            period: 'May 2020 – Nov 2024',
            role: 'Front-end developer',
            company: 'Meraki UI Lab',
            line: 'Reusable screen parts for product teams.',
            did: [
                'Shipped 150+ reusable components and cut build time by 35%.',
                'Made every component work in Arabic, right to left.',
                'Raised site traffic by 20% in six months.',
            ],
            stack: ['React', 'Tailwind CSS', 'JavaScript'],
        },
    ] as Job[],
    tools: {
        title: { text: 'My everyday ', mark: 'tools' } as Marked,
        lines: [
            { label: 'Screens', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
            { label: 'Backend', items: ['Laravel', 'PHP', 'PostgreSQL', 'MySQL'] },
            { label: 'Planning', items: ['Requirements', 'UML diagrams', 'Task planning'] },
            { label: 'AI', items: ['Claude Code', 'ChatGPT'] },
        ] as ToolLine[],
    },
    writing: {
        title: { text: 'Notes & ', mark: 'articles' } as Marked,
        read: 'Read',
        all: 'All articles',
        empty: 'No articles yet.',
    },
    certs: { title: 'Certificates & learning' },
    contact: {
        title: { text: 'Have something ', mark: 'in mind', after: '?' } as Marked,
        body: 'For a project, a job, or a good conversation.',
        top: 'Back to top',
    },
    footer: { name: 'Dhaifallah Alfarawi' },
};

const ar: typeof en = {
    nav: { work: 'أعمالي', about: 'عني', writing: 'مقالاتي', contact: 'تواصل' },
    langSwitch: { label: 'English', href: '/', aria: 'Read the site in English' },
    logo: 'devdhaif',
    hero: {
        kicker: 'مهندس برمجيات',
        hi: 'أهلًا، أنا',
        name: 'ضيف الله',
        body: 'أحوّل الأفكار إلى منتجات ويب تعمل. أجمع المتطلبات، وأخطط للعمل، وأبني النظام كاملًا بـ Laravel و React. والذكاء الاصطناعي يساعدني في كل خطوة.',
        artLabel: 'غيّر الرسمة',
        seeWork: 'شاهد أعمالي',
        cv: 'حمّل السيرة الذاتية',
        art: 'صُنع بعناية',
    },
    services: {
        title: { text: 'كيف ', mark: 'أساعدك' },
        items: [
            { title: 'أفهم الاحتياج', body: 'أتكلم معك ومع المستخدمين. ثم أوثًق المتطلبات واهداف المنتج' },
            { title: 'أخطط للعمل', body: 'أقسّم الخطة إلى مهام صغيرة وواضحة، لمساعدة الفريق على بناءها واختبارها.' },
            { title: 'أبني النظام', body: 'Laravel و PostgreSQL للخادم وقاعدة البيانات، و React و Next.js للواجهات.' },
            { title: 'أستخدم الذكاء الاصطناعي', body: 'أستخدمه في التخطيط والكتابة والاختبار لأنجز أسرع. وأراجع كل نتيجة بنفسي.' },
        ],
    },
    work: {
        title: { text: 'أعمال ', mark: 'مختارة' },
        intro: 'مشاريع توضح طريقة عملي.',
        view: 'شاهد المشروع',
        more: 'مشاريع أخرى',
        andMore: 'وغيرها',
        empty: 'لا توجد مشاريع بعد.',
    },
    about: {
        title: { text: 'نبذة ', mark: 'عني' },
        body: 'بدأت تطوير المواقع في ٢٠١٨. اليوم أشارك في كل مراحل المشروع، من أول اجتماع إلى منتج يستخدمه الناس. أهتم بالشاشات البسيطة، والصفحات السريعة، ودعم اللغة العربية بالكامل.',
        likeTitle: 'مجالات أحبها',
        likes: [
            { title: 'التقنية المالية', body: 'المدفوعات والاستثمار ولوحات متابعة الأموال. الأرقام الواضحة تساعد الناس على القرار.' },
            { title: 'العقار', body: 'منصات العقار، وعروض البيع والإيجار، وأدوات التملّك. القرار الكبير يحتاج شاشات واضحة وتجربة استخدام سهلة.' },
            { title: 'الشركات الناشئة', body: 'آخذ الفكرة الجديدة من أول رسمة إلى أول مستخدمين حقيقيين.' },
        ],
        experience: 'الخبرة',
        full: 'الخبرة كاملة في سيرتي الذاتية',
    },
    jobs: [
        {
            period: 'يناير ٢٠٢٦ – الآن',
            role: 'مطوّر واجهات',
            company: 'Suhail Ventures',
            line: 'منصات ويب للذكاء الاصطناعي، والتعليم الإلكتروني، والعقار.',
            did: [
                'بنيت منصة مساعد ذكي باستخدام Claude API، وخفّضت تكلفة الطلبات المتكررة أكثر من ٥٠٪.',
                'بنيت منصة تعليم إلكتروني كاملة، مع الدفع الإلكتروني وجلسات الفيديو المباشرة.',
                'أتمتت النشر على بيئة الاختبار باستخدام GitHub Actions و Docker.',
            ],
            stack: ['React', 'Next.js', 'TypeScript', 'AdonisJS', 'PostgreSQL', 'Docker'],
        },
        {
            period: 'نوفمبر ٢٠٢٤ – يناير ٢٠٢٦',
            role: 'مطوّر واجهات',
            company: 'ADX',
            line: 'منصة لافتات رقمية: محاكي حملات، وأداة قوائم تشغيل، ولوحة تحكم لعدة شركات.',
            did: [
                'بنيت محاكي «Try ADx»، ليشاهد العميل حملته على شاشات حقيقية قبل الدفع.',
                'بنيت أداة قوائم تشغيل بالسحب والإفلات، مع تعديل الصور في المتصفح.',
                'أضفت دعم اللغتين العربية والإنجليزية في كامل المنصة.',
                'بنيت صلاحيات لأكثر من ٨ أدوار للمستخدمين.',
            ],
            stack: ['React', 'Next.js', 'TypeScript', 'React Query', 'Zustand'],
        },
        {
            period: 'يناير ٢٠٢٠ – مايو ٢٠٢٤',
            role: 'مهندس برمجيات',
            company: 'عمل حر',
            line: 'أنظمة ويب كاملة للعملاء، من أول اجتماع إلى الإطلاق.',
            did: [
                'سلّمت أكثر من ٥ تطبيقات ويب كاملة بـ Laravel و React و Next.js.',
                'حوّلت أفكار العملاء إلى متطلبات واضحة وخطة بناء.',
                'وصلت لنتائج Lighthouse فوق ٩٠، وخفّضت زمن التحميل من ٣٠ إلى ٤٠٪.',
            ],
            stack: ['Laravel', 'PHP', 'PostgreSQL', 'Next.js', 'React'],
        },
        {
            period: 'مايو ٢٠٢٠ – نوفمبر ٢٠٢٤',
            role: 'مطوّر واجهات',
            company: 'Meraki UI Lab',
            line: 'مكوّنات واجهة جاهزة لفرق المنتجات.',
            did: [
                'سلّمت أكثر من ١٥٠ مكوّنًا، وقلّ وقت البناء ٣٥٪.',
                'جعلت كل المكوّنات تدعم اللغة العربية من اليمين إلى اليسار.',
                'رفعت زيارات الموقع ٢٠٪ خلال ستة أشهر.',
            ],
            stack: ['React', 'Tailwind CSS', 'JavaScript'],
        },
    ],
    tools: {
        title: { text: 'أدواتي ', mark: 'اليومية' },
        lines: [
            { label: 'الواجهات', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
            { label: 'الخادم وقاعدة البيانات', items: ['Laravel', 'PHP', 'PostgreSQL', 'MySQL'] },
            { label: 'التخطيط', items: ['المتطلبات', 'مخططات UML', 'تقسيم المهام'] },
            { label: 'الذكاء الاصطناعي', items: ['Claude Code', 'ChatGPT'] },
        ],
    },
    writing: {
        title: { text: '', mark: 'مقالات' },
        read: 'اقرأ',
        all: 'كل المقالات',
        empty: 'لا توجد مقالات بعد.',
    },
    certs: { title: 'الشهادات' },
    contact: {
        title: { text: 'عندك ', mark: 'فكرة', after: '؟' },
        body: 'تواصل معي لمشروع جديد، أو فرصة عمل، أو حتى للتعارف.',
        top: 'أعلى الصفحة',
    },
    footer: { name: 'ضيف الله الفروي' },
};

export const COPY = { en, ar };

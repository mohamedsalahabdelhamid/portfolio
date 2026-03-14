document.addEventListener('DOMContentLoaded', () => {

    // ── XSS-safe HTML Escape Helper ────────────────────────
    function escapeHTML(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // ── DATA DEFINITIONS (MOVED TO TOP TO PREVENT REFERENCE ERRORS) ──
    const projects = [
        {
            id: 1,
            title_en: "Sales Report Years All",
            title_ar: "تقرير المبيعات السنوي",
            category: "Data Visualization & Dashboard",
            desc_en: "Multi-year sales dashboard featuring trend analysis and interactive KPI tracking.",
            desc_ar: "لوحة تحكم للمبيعات تشمل تحليل الاتجاهات وتتبع مؤشرات الأداء.",
            details_en: "A comprehensive multi-year sales performance dashboard built with Power BI. It includes decomposition trees for root cause analysis and dynamic forecasting.",
            details_ar: "لوحة تحكم شاملة لأداء المبيعات لعدة سنوات تم بناؤها باستخدام Power BI. تتضمن أشجار التفكيك لتحليل الأسباب الجذرية والتنبؤ الديناميكي.",
            enhancements_en: "Add predictive modeling for future sales trends and real-time data streaming.",
            enhancements_ar: "إضافة نمذجة تنبؤية لاتجاهات المبيعات المستقبلية وتدفق البيانات في الوقت الفعلي.",
            thumbnail: "projict3/Screenshot 2026-02-27 172119.png",
            videoSrc: null,
            githubLink: "https://github.com/mohamedsalahabdelhamid/Sales-Report-Years"
        },
        {
            id: 4,
            title_en: "Pizza Sales Dashboard",
            title_ar: "أداء مبيعات البيتزا",
            category: "Data Visualization & Dashboard",
            desc_en: "BI dashboard analyzing sales metrics, revenue patterns, and efficiency.",
            desc_ar: "لوحة ذكاء أعمال لتحليل المبيعات، الإيرادات، وكفاءة العمليات.",
            details_en: "Analyzing operational efficiency and revenue drivers for a pizza retail chain. Includes peak hour analysis and ingredient cost optimization metrics.",
            details_ar: "تحليل كفاءة العمليات ومحركات الإيرادات لسلسلة متاجر بيتزا. يتضمن تحليل ساعات الذروة ومقاييس تحسين تكلفة المكونات.",
            enhancements_en: "Implement inventory tracking integration and delivery route optimization analysis.",
            enhancements_ar: "تنفيذ تكامل تتبع المخزون وتحليل تحسين مسار التوصيل.",
            thumbnail: "projict4/Screenshot 2026-02-27 172457.png",
            videoSrc: null,
            githubLink: "https://github.com/mohamedsalahabdelhamid/Pizza-Sales-Performance-Dashboard"
        },
        {
            id: 2,
            title_en: "Superstore Performance Analysis",
            title_ar: "تحليل أداء المتجر",
            category: "Data Analysis",
            desc_en: "Performance analysis of retail data identifying profitability drivers by region.",
            desc_ar: "تحليل أداء بيانات التجزئة وتحديد محركات الربحية حسب المنطقة.",
            details_en: "Detailed EDA on Kaggle Superstore dataset to identify loss-making categories and regions. Used Python for data cleaning and Tableau for final visualization.",
            details_ar: "تحليل استكشافي مفصل لمجموعة بيانات Superstore من Kaggle لتحديد الفئات والمناطق الخاسرة. تم استخدام بايثون لتنظيف البيانات وTableau للتصور النهائي.",
            enhancements_en: "Automate report generation using Python scripts and integrate customer sentiment analysis.",
            enhancements_ar: "أتمتة إنشاء التقارير باستخدام سكربتات بايثون ودمج تحليل مشاعر العملاء.",
            thumbnail: "projict1/Screenshot 2026-02-27 171925.png",
            videoSrc: null,
            githubLink: "https://github.com/mohamedsalahabdelhamid/Superstore-Performance-View"
        },
        {
            id: 3,
            title_en: "Laptop Market Trends",
            title_ar: "اتجاهات سوق الحواسيب",
            category: "Data Analysis",
            desc_en: "Market analysis comparing hardware specs, pricing, and brand positioning.",
            desc_ar: "تحليل السوق لمقارنة المواصفات، استراتيجيات التسعير، ومكانة العلامات.",
            details_en: "Comparative study of global laptop market trends. Analyzes the correlation between RAM/Storage specs and market price points.",
            details_ar: "دراسة مقارنة لاتجاهات سوق الحواسيب المحمولة العالمية. يحلل الارتباط بين مواصفات الرام/التخزين ونقاط أسعار السوق.",
            enhancements_en: "Implement a price prediction tool based on hardware specifications.",
            enhancements_ar: "تنفيذ أداة للتنبؤ بالأسعار بناءً على مواصفات العتاد.",
            thumbnail: "projict2/Screenshot 2026-02-27 171804.png",
            videoSrc: null,
            githubLink: "https://github.com/mohamedsalahabdelhamid/Laptop-Market-Analysis-Dashboard"
        },
        {
            id: 7,
            title_en: "Telecom Churn EDA",
            title_ar: "تحليل تراجع العملاء",
            category: "Exploratory Data Analysis",
            desc_en: "Extensive EDA on telecom data identifying factors contributing to churn.",
            desc_ar: "تحليل استكشافي لبيانات الاتصالات لتحديد عوامل ترك العملاء.",
            details_en: "Identification of key churn drivers in the telecom industry using statistical testing and feature importance analysis.",
            details_ar: "تحديد الدوافع الرئيسية لتراجع العملاء في صناعة الاتصالات باستخدام الاختبارات الإحصائية وتحليل أهمية الميزات.",
            enhancements_en: "Build a full predictive pipeline using XGBoost and deploy as a web app.",
            enhancements_ar: "بناء مسار تنبؤي كامل باستخدام XGBoost ونشره كتطبيق ويب.",
            thumbnail: "projict5/Screenshot 2026-03-01 101339.png",
            videoSrc: null,
            githubLink: "https://github.com/mohamedsalahabdelhamid/EDA-Telecom-Churn-Prediction"
        },
        {
            id: 8,
            title_en: "Road Accident Analysis",
            title_ar: "تحليل حوادث الطرق",
            category: "Exploratory Data Analysis",
            desc_en: "Comprehensive EDA on road accident data to identify patterns and safety insights.",
            desc_ar: "تحليل استكشافي شامل لبيانات حوادث الطرق لتحديد الأنماط ورؤى السلامة.",
            details_en: "In-depth analysis of traffic accident datasets, focusing on weather conditions, road types, and time-based patterns to improve urban safety planning.",
            details_ar: "تحليل عميق لمجموعات بيانات حوادث المرور، مع التركيز على الظروف الجوية، أنواع الطرق، والأنماط الزمنية لتحسين التخطيط للسلامة الحضرية.",
            enhancements_en: "Integrate Real-time alerting for high-risk zones and ML-based severity prediction.",
            enhancements_ar: "دمج التنبيه الفوري للمناطق عالية الخطورة والتنبؤ بخطورة الحوادث باستخدام تعلم الآلة.",
            thumbnail: "projict7/road_accident_eda_preview_1773427472113.png",
            videoSrc: null,
            githubLink: "https://github.com/mohamedsalahabdelhamid/EDA_Road_Accident"
        },
        {
            id: 9,
            title_en: "CRM Business Intelligence",
            title_ar: "ذكاء الأعمال لإدارة العملاء",
            category: "Data Visualization & Dashboard",
            desc_en: "Comprehensive BI dashboard for CRM data, tracking customer life cycles and sales funnel.",
            desc_ar: "لوحة ذكاء أعمال شاملة لبيانات CRM، تتبع دورات حياة العملاء ومراحل البيع.",
            details_en: "Developed automated dashboards that sync with CRM databases to monitor churn rates, conversion velocity, and customer lifetime value (CLV).",
            details_ar: "تطوير لوحات تحكم مؤتمتة تتزامن مع قواعد بيانات CRM لمراقبة معدلات التراجع، سرعة التحويل، والقيمة الدائمة للعميل (CLV).",
            enhancements_en: "Predictive churn modeling and customer segmentation using clustering algorithms.",
            enhancements_ar: "نمذجة تراجع العملاء التنبؤية وتقسيم العملاء باستخدام خوارزميات التجميع.",
            thumbnail: "projict6/Screenshot 2026-03-08 110324.png",
            videoSrc: null,
            githubLink: "https://github.com/mohamedsalahabdelhamid/CRM-Business-Intelligence-Project"
        }
    ];

    const certifications = [
        {
            title_en: "Data-Driven Decisions",
            title_ar: "اتخاذ قرارات مبنية على البيانات",
            issuer: "Google",
            platform: "Coursera",
            date_en: "Jan 2026",
            date_ar: "يناير 2026",
            link: "https://coursera.org/verify/41LFT4KZN1F3",
            icon: "fab fa-google"
        },
        {
            title_en: "Foundations: Data Everywhere",
            title_ar: "أسس البيانات",
            issuer: "Google",
            platform: "Coursera",
            date_en: "Jan 2026",
            date_ar: "يناير 2026",
            link: "https://coursera.org/verify/GYH8VPX4EQKC",
            icon: "fab fa-google"
        },
        {
            title_en: "Prepare Data for Exploration",
            title_ar: "إعداد البيانات",
            issuer: "Google",
            platform: "Coursera",
            date_en: "Feb 2026",
            date_ar: "فبراير 2026",
            link: "https://coursera.org/verify/LLCG68NGMPZ1",
            icon: "fab fa-google"
        },
        {
            title_en: "Process Data: Dirty to Clean",
            title_ar: "معالجة ونموذج البيانات",
            issuer: "Google",
            platform: "Coursera",
            date_en: "Feb 2026",
            date_ar: "فبراير 2026",
            link: "https://coursera.org/verify/ZN10BMWGXNAF",
            icon: "fab fa-google"
        },
        {
            title_en: "Business Agility",
            title_ar: "الرشاقة في العمل",
            issuer: "IBM",
            platform: "Coursera",
            date_en: "Feb 2026",
            date_ar: "فبراير 2026",
            link: "https://coursera.org/verify/WS0UXPQVSG0Y",
            icon: "fab fa-ibm"
        }
    ];

    const experience = [
        {
            role_en: "Data Analytics & AI Specialist",
            role_ar: "أخصائي تحليل بيانات وذكاء اصطناعي",
            company_en: "Digilians | Cairo, Egypt",
            company_ar: "Digilians | القاهرة، مصر",
            date_en: "Dec 2025 - Present",
            date_ar: "ديسمبر 2025 - الآن",
            tasks_en: [
                "Engineered ETL pipelines in Python, saving 10+ hours/week.",
                "Designed dashboards in Power BI/Tableau, cutting reporting time by 40%.",
                "Deployed Agentic AI to automate BI workflows."
            ],
            tasks_ar: [
                "هندسة مسارات ETL ببايثون وتوفير 10+ ساعات عمل أسبوعياً.",
                "تصميم لوحات تحكم Power BI وتقليل وقت التقارير بنسبة 40%.",
                "استخدام Agentic AI لأتمتة سير عمل ذكاء الأعمال."
            ]
        },
        {
            role_en: "Financial Data Analyst",
            role_ar: "محلل بيانات مالية",
            company_en: "Gzoor | Cairo, Egypt",
            company_ar: "جذور | القاهرة، مصر",
            date_en: "Nov 2025 - Present",
            date_ar: "نوفمبر 2025 - الآن",
            tasks_en: [
                "Architected IFRS-compliant reporting, raising accuracy by 30%.",
                "Built financial KPI dashboards, accelerating reporting by 35%.",
                "Identified $50K+ in cost-saving opportunities through variance analysis."
            ],
            tasks_ar: [
                "تصميم نظام تقارير IFRS ورفع دقة البيانات بنسبة 30%.",
                "بناء لوحات مؤشرات الأداء المالي وتسريع التقارير بنسبة 35%.",
                "تحديد فرص توفير تتجاوز 50,000 دولار من خلال تحليل الانحرافات."
            ]
        },
        {
            role_en: "General Accountant & Reporting Analyst",
            role_ar: "محاسب عام ومحلل تقارير",
            company_en: "Wamd Academy | Giza, Egypt",
            company_ar: "أكاديمية ومض | الجيزة، مصر",
            date_en: "Feb 2025 - Oct 2025",
            date_ar: "فبراير 2025 - أكتوبر 2025",
            tasks_en: [
                "Designed Excel reporting systems reducing processing time by 30%.",
                "Automated monthly financial reconciliation, eliminating manual errors.",
                "Developed management dashboards to track budget variances and KPIs."
            ],
            tasks_ar: [
                "تصميم نظام تقارير إكسيل وفر 30% من وقت العمل.",
                "أتمتة المطابقة المالية الشهرية والقضاء على الأخطاء اليدوية.",
                "بناء لوحات تحكم إدارية لتتبع انحرافات الميزانية ومؤشرات الأداء."
            ]
        },
        {
            role_en: "Accountant – ERP Migration Specialist",
            role_ar: "محاسب - أخصائي نقل بيانات (ERP)",
            company_en: "Al Osseilan | Giza, Egypt",
            company_ar: "العسيلان | الجيزة، مصر",
            date_en: "Sep 2023 – Jun 2024",
            date_ar: "سبتمبر 2023 - يونيو 2024",
            tasks_en: [
                "Led zero-loss data migration from Al Ameen to Odoo ERP on schedule.",
                "Reduced discrepancies by 90% by aligning data with ERP requirements.",
                "Managed transactions and treasury with real-time financial insights."
            ],
            tasks_ar: [
                "قيادة نقل البيانات من الأمين إلى Odoo ERP بنجاح ودون فقدان بيانات.",
                "تقليل فروق التسوية بنسبة 90% عبر مواءمة البيانات مع متطلبات النظام.",
                "إدارة معاملات المبيعات والخزينة بتقديم تقارير مالية فورية."
            ]
        },
        {
            role_en: "General Accountant",
            role_ar: "محاسب عام",
            company_en: "Agape Office | Cairo, Egypt",
            company_ar: "مكتب أغابي | القاهرة، مصر",
            date_en: "Dec 2022 - Dec 2023",
            date_ar: "ديسمبر 2022 - ديسمبر 2023",
            tasks_en: [
                "Managed full-cycle ledger, payroll, and inventory operations.",
                "Maintained zero payroll errors throughout tenure.",
                "Prepared monthly trial balance and reconciled bank statements on time."
            ],
            tasks_ar: [
                "إدارة الدفاتر المحاسبية، الرواتب، وعمليات المخزون بالكامل.",
                "الحفاظ على دقة الرواتب بنسبة 100% طوال فترة العمل.",
                "إعداد ميزان المراجعة الشهري ومطابقة كشوف الحسابات البنكية في الوقت المحدد."
            ]
        },
        {
            role_en: "Document Control Specialist",
            role_ar: "أخصائي مراقبة مستندات",
            company_en: "Iron Mountain | Giza, Egypt",
            company_ar: "Iron Mountain | الجيزة، مصر",
            date_en: "Jul 2019 – Mar 2021",
            date_ar: "يوليو 2019 - مارس 2021",
            tasks_en: [
                "Managed lifecycle for global clients: scanning, QC, and metadata tagging.",
                "Maintained 100% audit-pass rate with zero data security incidents."
            ],
            tasks_ar: [
                "إدارة دورة حياة المستندات لعملاء دوليين: المسح، الرقابة، والبيانات.",
                "تحقيق نجاح 100% في التدقيق مع حماية كاملة لسرية البيانات."
            ]
        }
    ];

    const services = [
        {
            id: 's1',
            category: "Data Analytics & AI",
            title_en: "Advanced Data Analysis & Cleaning",
            title_ar: "تنظيف و تحليل البيانات المتقدم",
            desc_en: "Professional data cleaning, processing, and statistical analysis tailored to business needs.",
            desc_ar: "تنظيف ومعالجة البيانات والتحليل الإحصائي الاحترافي المصمم لاحتياجات العمل.",
            icon: "fas fa-broom",
            details_en: "Handling messy datasets, removing duplicates, identifying outliers, and structuring data for analysis. Using Python (Pandas/NumPy) and SQL to extract actionable insights, trends, and patterns from your raw complex data.",
            details_ar: "التعامل مع مجموعات البيانات العشوائية، إزالة التكرارات، تحديد القيم المتطرفة، وهيكلة البيانات للتحليل. استخدام بايثون (Pandas/NumPy) و SQL لاستخراج رؤى واتجاهات وأنماط قابلة للتنفيذ من بياناتك الخام المعقدة.",
            links: [
                { name: "Khamsat", url: "https://khamsat.com/data/data-analytics/4099745-%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D9%88%D8%AA%D9%86%D8%B3%D9%8A%D9%82-%D9%88%D9%85%D8%B9%D8%A7%D9%84%D8%AC%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA-%D8%B9%D9%84%D9%89-excel-%D8%A8%D8%A7%D8%AD%D8%AA%D8%B1%D8%A7%D9%81%D9%8A%D8%A9", icon: "btn-khamsat", label_en: "Order on Khamsat", label_ar: "اطلب من خمسات" },
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        },
        {
            id: 's2',
            category: "Data Analytics & AI",
            title_en: "Interactive BI Dashboards",
            title_ar: "تصميم لوحات تحكم تفاعلية (BI)",
            desc_en: "Building dynamic Power BI and Tableau dashboards to visualize KPIs and business metrics.",
            desc_ar: "بناء لوحات تحكم ديناميكية باستخدام Power BI و Tableau لتصور مؤشرات الأداء.",
            icon: "fas fa-chart-pie",
            details_en: "Transforming your boring spreadsheets into stunning, interactive visual dashboards. I build automated reporting solutions that track your daily KPIs, sales funnels, and performance metrics in real-time, enabling faster decision-making.",
            details_ar: "تحويل جداول البيانات المملة إلى لوحات تحكم مرئية مذهلة وتفاعلية. أقوم ببناء حلول تقارير مؤتمتة تتعقب مؤشرات الأداء الرئيسية اليومية، ومسارات المبيعات، ومقاييس الأداء في الوقت الفعلي، مما يتيح اتخاذ قرارات مالية وإدارية أسرع.",
            links: [
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        },
        {
            id: 's3',
            category: "Data Analytics & AI",
            title_en: "Exploratory Data Analysis (EDA)",
            title_ar: "التحليل الاستكشافي للبيانات (EDA)",
            desc_en: "Uncovering hidden stories and correlations within your data.",
            desc_ar: "الكشف عن القصص والارتباطات المخفية داخل بياناتك لفهمها بشكل أفضل.",
            icon: "fas fa-search-chart",
            details_en: "I perform a deep dive into your data to find meaningful patterns. Whether it's why customers are leaving or what your top-selling products are, I provide a clear report that explains exactly what your data is trying to tell you.",
            details_ar: "أقوم بالغوص بعمق في بياناتك للعثور على أنماط ذات مغزى. سواء كان السبب في مغادرة العملاء أو ما هي المنتجات الأكثر مبيعاً لديك، سأقدم تقريراً واضحاً يشرح بدقة ما تحاول بياناتك إخبارك به.",
            links: [
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        },
        {
            id: 's4',
            category: "Data Analytics & AI",
            title_en: "Data Automation Scripts",
            title_ar: "أتمتة مهام البيانات",
            desc_en: "Automating repetitive data entry, extraction, and reporting tasks with Python.",
            desc_ar: "استخدام بايثون لأتمتة مهام إدخال واستخراج البيانات والتقارير المتكررة والمملة.",
            icon: "fas fa-cogs",
            details_en: "Stop spending hours on manual data entry. I create custom automation scripts that handle your data processing and reporting automatically, ensuring accuracy and saving you valuable time every single day.",
            details_ar: "توقف عن قضاء ساعات في إدخال البيانات يدوياً. أقوم بإنشاء سكربتات أتمتة مخصصة تتعامل مع معالجة بياناتك وتقاريرك تلقائياً، مما يضمن الدقة ويوفر وقتك الثمين كل يوم.",
            links: [
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        },
        {
            id: 's5',
            category: "Accounting & ERP Systems",
            title_en: "Bookkeeping & Journal Entries",
            title_ar: "إمساك الدفاتر المحاسبية والقيود",
            desc_en: "Accurate daily recording of financial transactions and ledger management.",
            desc_ar: "تسجيل دقيق ويومي للمعاملات المالية وإدارة دفاتر الأستاذ والقيود اليومية.",
            icon: "fas fa-book",
            details_en: "Managing full-cycle bookkeeping for your business. Carefully recording daily transactions, categorizing expenses, and managing accounts payable/receivable to ensure your books are always ready for tax season or auditing.",
            details_ar: "إدارة دورة إمساك الدفاتر بالكامل لعملك. تسجيل المعاملات اليومية بدقة، وتصنيف النفقات، وإدارة الحسابات الدائنة والمدينة لضمان أن دفاترك جاهزة دائماً لموسم الضرائب أو المراجعة.",
            links: [
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        },
        {
            id: 's6',
            category: "Accounting & ERP Systems",
            title_en: "Automated Financial Reporting",
            title_ar: "أتمتة التقارير المالية (Excel & BI)",
            desc_en: "Design and automation of P&L, Balance Sheets, and Cash Flows using advanced macros.",
            desc_ar: "تصميم وأتمتة قائمة الدخل، الميزانية العمومية، والتدفقات النقدية بمعادلات متقدمة.",
            icon: "fas fa-file-invoice-dollar",
            details_en: "Full automation of your monthly and annual financial closing workflows. I build intelligent Excel templates with advanced macros and VBA that automatically generate income statements and balance sheets from raw trial balances.",
            details_ar: "أتمتة كاملة لسير عمل الإغلاق المالي الشهري والسنوي. أقوم ببناء قوالب إكسيل ذكية باستخدام وحدات ماكرو متقدمة و VBA تُنشئ تلقائياً بيانات الدخل والميزانيات العمومية من موازين المراجعة الخام.",
            links: [
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        },
        {
            id: 's7',
            category: "Accounting & ERP Systems",
            title_en: "Internal Audit & Reconciliation",
            title_ar: "المراجعة الداخلية والمطابقات",
            desc_en: "Internal audit support, error detection, and bank reconciliations.",
            desc_ar: "تقديم دعم المراجعة الداخلية، اكتشاف الأخطاء المالية، والمطابقات البنكية.",
            icon: "fas fa-check-double",
            details_en: "I help you review your financial records to ensure everything is in balance. I specialize in finding discrepancies, fixing duplicated entries, and performing accurate bank reconciliations to keep your finances error-free.",
            details_ar: "أساعدك في مراجعة سجلاتك المالية لضمان توازن كل شيء. أنا متخصص في العثور على التناقضات، وإصلاح الإدخالات المكررة، وإجراء مطابقات بنكية دقيقة للحفاظ على ماليتك خالية من الأخطاء.",
            links: [
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        },
        {
            id: 's8',
            category: "Accounting & ERP Systems",
            title_en: "Corporate Budgeting & Forecasting",
            title_ar: "الموازنات التخطيطية والتنبؤ المالي",
            desc_en: "Creating financial models to predict future revenue and control departmental budgets.",
            desc_ar: "إنشاء نماذج مالية للتنبؤ بالإيرادات المستقبلية والتحكم في ميزانيات الأقسام.",
            icon: "fas fa-coins",
            details_en: "Combine accounting standards with data science to forecast next quarter's financial health. I assist businesses in setting realistic operational budgets, projecting cash flows, and analyzing variance dynamically.",
            details_ar: "دمج المعايير المحاسبية مع علوم البيانات للتنبؤ بالصحة المالية للربع القادم. أساعد الشركات في وضع ميزانيات تشغيلية واقعية، والتنبؤ بالتدفقات النقدية، وتحليل الانحرافات بشكل ديناميكي.",
            links: [
                { name: "Direct", url: "https://wa.me/201148295790", icon: "btn-direct", label_en: "Direct Request", label_ar: "طلب مباشر" }
            ]
        }
    ];

    const testimonials = [
        {
            name_en: "Ahmed Mahmoud",
            name_ar: "أحمد محمود",
            role_en: "Business Owner",
            role_ar: "صاحب عمل",
            content_en: "Exceptional speed and accuracy in data processing. Highly recommended!",
            content_ar: "دقة وسرعة استثنائية في معالجة البيانات، والتقارير المالية كانت ممتازة. أنصح بالتعامل معه بشدة!",
            avatar: "https://i.pravatar.cc/150?u=ahmed"
        },
        {
            name_en: "Sarah Khalid",
            name_ar: "سارة خالد",
            role_en: "Data Lead",
            role_ar: "رئيسة قسم البيانات",
            content_en: "The dashboards provided gave us a completely new perspective on our sales data.",
            content_ar: "لوحات التحكم التي قدمها أعطتنا منظورًا جديدًا تمامًا لبيانات المبيعات لدينا، مما سهل علينا اتخاذ قرارات سريعة.",
            avatar: "https://i.pravatar.cc/150?u=sarah"
        },
        {
            name_en: "Omar Hassan",
            name_ar: "عمر حسن",
            role_en: "Operations Manager",
            role_ar: "مدير العمليات",
            content_en: "His expertise in bookkeeping and automated reporting saved our team countless hours. A true professional.",
            content_ar: "خبرته في إمساك الدفاتر المحاسبية وأتمتة التقارير وفرت لفريقنا ساعات طويلة من العمل اليدوي. شخص محترف جداً.",
            avatar: "https://i.pravatar.cc/150?u=omar"
        },
        {
            name_en: "Mahmoud Ezzat",
            name_ar: "محمود عزت",
            role_en: "Financial Director",
            role_ar: "مدير مالي",
            content_en: "Mohamed transformed our raw data into comprehensive financial dashboards. His attention to detail is unmatched.",
            content_ar: "قام محمد بتحويل بياناتنا الخام إلى لوحات تحكم مالية شاملة وواضحة جداً. اهتمامه بالتفاصيل لا يعلى عليه.",
            avatar: "https://i.pravatar.cc/150?u=mahmoud"
        },
        {
            name_en: "Tariq Al-Farsi",
            name_ar: "طارق الفارسي",
            role_en: "Sales Manager",
            role_ar: "مدير مبيعات",
            content_en: "The sales margin analysis he provided helped us increase our revenue by 15% in one quarter.",
            content_ar: "تحليل هوامش المبيعات الذي قدمه ساعدنا على زيادة إيراداتنا بنسبة ١٥٪ في ربع واحد.",
            avatar: "https://i.pravatar.cc/150?u=tariq"
        },
        {
            name_en: "Nour Al-Din",
            name_ar: "نور الدين",
            role_en: "Startup Founder",
            role_ar: "مؤسس شركة ناشئة",
            content_en: "Excellent communication and deep understanding of business requirements. Delivered precisely what we needed.",
            content_ar: "تواصل ممتاز وفهم عميق لمتطلبات العمل. قدم بالضبط ما كنا نحتاجه لتطوير استراتيجيتنا.",
            avatar: "https://i.pravatar.cc/150?u=nour"
        },
        {
            name_en: "Mustafa Kamal",
            name_ar: "مصطفى كمال",
            role_en: "HR Director",
            role_ar: "مدير الموارد البشرية",
            content_en: "His HR analytics dashboards allowed us to track employee performance and turnover effectively.",
            content_ar: "لوحات تحليلات الموارد البشرية سمحت لنا بتتبع أداء الموظفين ومعدلات الدوران الوظيفي بشكل فعال جداً.",
            avatar: "https://i.pravatar.cc/150?u=mustafa"
        },
        {
            name_en: "Youssef Ibrahim",
            name_ar: "يوسف إبراهيم",
            role_en: "E-Commerce Manager",
            role_ar: "مدير تجارة إلكترونية",
            content_en: "Helped us identify our most profitable customer segments through rigorous data analysis.",
            content_ar: "ساعدنا في تحديد شرائح العملاء الأكثر ربحية من خلال تحليل دقيق وصارم لبيانات المتجر.",
            avatar: "https://i.pravatar.cc/150?u=youssef"
        },
        {
            name_en: "Salma Yassin",
            name_ar: "سلمى ياسين",
            role_en: "Marketing Analyst",
            role_ar: "محللة تسويق",
            content_en: "Mohamed's ability to clean and process messy data into actionable insights is truly impressive.",
            content_ar: "قدرة محمد على تنظيف ومعالجة البيانات العشوائية وتحويلها إلى رؤى قابلة للتنفيذ مبهرة حقاً.",
            avatar: "https://i.pravatar.cc/150?u=salma"
        },
        {
            name_en: "Khaled Zaki",
            name_ar: "خالد زكي",
            role_en: "Supply Chain Head",
            role_ar: "رئيس سلاسل الإمداد",
            content_en: "By automating our inventory reporting, he eliminated human error and gave us real-time visibility.",
            content_ar: "من خلال أتمتة تقارير المخزون، قضى على الأخطاء البشرية وأعطانا رؤية واضحة ومباشرة للمخازن.",
            avatar: "https://i.pravatar.cc/150?u=khaled"
        }
    ];

    // ── INTERFACE FUNCTIONS ──
    function updateDynamicStats() {
        // startYear = start of data-analytics-focused career
        const startYear = 2023;
        const currentYear = new Date().getFullYear();
        const yearsExp = Math.max(currentYear - startYear, 3); // At least 3+
        const projectCount = projects.length + 20; // actual project count + 20 out-of-system projects

        const statsMap = {
            'stat-years':    yearsExp,        // e.g. 3+ (matches bio text)
            'stat-projects': projectCount,    // actual project count
            'stat-reports':  40,
            'stat-hours':    10
        };

        for (const [id, val] of Object.entries(statsMap)) {
            const el = document.getElementById(id);
            if (el) el.setAttribute('data-target', val);
        }
    }

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                clearInterval(timer);
                el.textContent = target + suffix;
            } else {
                el.textContent = Math.floor(current) + suffix;
            }
        }, 16);

    }


    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateDynamicStats(); // Update values before animation
                entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const heroStatsSection = document.querySelector('.hero-stats-grid');
    if (heroStatsSection) statsObserver.observe(heroStatsSection);

    // ── Project Filter ─────────────────────────────────
    function initProjectFilter() {
        const filterContainer = document.getElementById('project-filters');
        if (!filterContainer) return;

        filterContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;

            filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const lang = localStorage.getItem('lang') || 'en';
            renderProjects(lang);
        });

        // Apply lang to filter buttons
        const lang = localStorage.getItem('lang') || 'en';
        filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
            const val = btn.getAttribute(`data-${lang}`);
            if (val) btn.textContent = val;
        });
    }
    initProjectFilter();
    window.initProjectFilter = initProjectFilter; // expose for lang change

    // Hide Loader

    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const themeIcon = themeBtn.querySelector('i');

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        htmlEl.classList.replace('dark', 'light');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }

    themeBtn.addEventListener('click', () => {
        if (htmlEl.classList.contains('dark')) {
            htmlEl.classList.replace('dark', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            htmlEl.classList.replace('light', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Language Toggle
    const langBtn = document.getElementById('lang-toggle');
    let currentLang = localStorage.getItem('lang') || 'en';

    // ── DOM ELEMENTS AND INITIAL RENDERING ──
    const projectsContainer = document.getElementById('projects-container');
    const certsContainer = document.getElementById('certs-container');
    const expContainer = document.getElementById('experience-container');
    const servicesContainer = document.getElementById('services-container');
    const servicesFilters = document.getElementById('services-filters');


    function renderProjects(lang) {
        if (!projectsContainer) return;
        projectsContainer.innerHTML = ''; // Clear previous

        const activeFilter = document.getElementById('project-filters')?.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';

        // 1. Filter projects first
        const filteredProjects = activeFilter === 'all'
            ? projects
            : projects.filter(p => p.category === activeFilter);

        // 2. Handle empty state
        if (filteredProjects.length === 0) {
            projectsContainer.innerHTML = `
                <div class="empty-projects-state" style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                    <i class="fas fa-folder-open" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p data-en="No projects found in this category." data-ar="لا توجد مشاريع في هذا التصنيف حالياً.">
                        ${lang === 'ar' ? 'لا توجد مشاريع في هذا التصنيف حالياً.' : 'No projects found in this category.'}
                    </p>
                </div>
            `;
            return;
        }

        // 3. Render filtered projects
        filteredProjects.forEach(project => {
            const thumbSrc = project.thumbnail ? project.thumbnail : 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80';
            const hasVideo = project.videoSrc !== null;

            const title = lang === 'ar' ? project.title_ar : project.title_en;
            const desc = lang === 'ar' ? project.desc_ar : project.desc_en;

            const cardHTML = `
                <div class="project-card">
                    <div class="project-media">
                        <img src="${thumbSrc}" alt="${title}" onerror="this.src='https://images.unsplash.com/photo-1551288049-bebda4e38f71'">
                        ${hasVideo ? `
                        <div class="play-overlay" data-video="${project.videoSrc}" data-title="${title}">
                            <div class="play-btn"><i class="fas fa-play"></i></div>
                        </div>
                        ` : ''}
                    </div>
                    <div class="project-content">
                        <div class="project-category">${project.category}</div>
                        <h3 class="project-title">${title}</h3>
                        <p class="project-desc">${desc}</p>
                        <div style="margin-top: 1rem;">
                            <button class="btn btn-secondary open-project-modal" data-id="${project.id}" style="padding: 6px 14px; font-size: 0.85rem;">
                                <i class="fas fa-eye"></i> <span data-en="More Details" data-ar="التفاصيل">${lang === 'ar' ? 'التفاصيل' : 'More Details'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            projectsContainer.insertAdjacentHTML('beforeend', cardHTML);
        });

        // Reattach Modal Events after rendering
        attachModalEvents();
        // Refresh card cache for mousemove glow effect
        window.dispatchEvent(new Event('portfolioRender'));
    }

    function renderServices(lang) {
        if (!servicesContainer) return;
        servicesContainer.innerHTML = '';

        const filteredServices = activeServiceFilter === 'all'
            ? services
            : services.filter(s => s.category === activeServiceFilter);

        filteredServices.forEach(service => {
            const title = lang === 'ar' ? service.title_ar : service.title_en;
            const desc = lang === 'ar' ? service.desc_ar : service.desc_en;
            const moreText = lang === 'ar' ? 'عرض التفاصيل' : 'View Details';

            const serviceHTML = `
                <div class="service-card" data-id="${service.id}">
                    <div class="service-icon"><i class="${service.icon}"></i></div>
                    <div class="service-category-tag">${service.category}</div>
                    <h3>${title}</h3>
                    <p>${desc}</p>
                    <button class="btn btn-secondary btn-more open-service-modal" data-id="${service.id}">
                        <i class="fas fa-plus"></i> ${moreText}
                    </button>
                </div>
            `;
            servicesContainer.insertAdjacentHTML('beforeend', serviceHTML);
        });

        // Reattach Modal Events for services
        attachModalEvents();
    }

    // Services filter — track active filter in a variable to avoid DOM-read race conditions
    let activeServiceFilter = 'all';

    // Helper to decode HTML entities (like &amp; to &)
    function decodeHTMLEntities(text) {
        const textArea = document.createElement('textarea');
        textArea.innerHTML = text;
        return textArea.value;
    }

    if (servicesFilters) {
        servicesFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            servicesFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Decode the filter attribute just in case '&' became '&amp;' in the DOM
            let rawFilter = btn.getAttribute('data-filter') || 'all';
            activeServiceFilter = decodeHTMLEntities(rawFilter);
            
            const lang = localStorage.getItem('lang') || 'en';
            renderServices(lang);
        });
    }

    function renderTestimonials(lang) {
        const testimonialsGrid = document.getElementById('testimonials-grid');
        if (!testimonialsGrid) return;
        testimonialsGrid.innerHTML = '';

        testimonials.forEach(t => {
            const name = lang === 'ar' ? t.name_ar : t.name_en;
            const role = lang === 'ar' ? t.role_ar : t.role_en;
            const content = lang === 'ar' ? t.content_ar : t.content_en;

            // Use escapeHTML to prevent XSS from any injected content
            const html = `
                <div class="testimonial-card">
                    <div class="testimonial-content">
                        <p>${escapeHTML(content)}</p>
                    </div>
                    <div class="testimonial-author no-avatar">
                        <div class="author-info">
                            <h4>${escapeHTML(name)}</h4>
                            <p>${escapeHTML(role)}</p>
                        </div>
                    </div>
                </div>
            `;
            testimonialsGrid.insertAdjacentHTML('beforeend', html);
        });
    }

    function initFeedbackForm() {
        const form = document.getElementById('feedbackForm');
        const successMsg = document.getElementById('feedback-success');
        const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
        if (!form) return;

        // EmailJS config — loaded from config.js
        const cfg = window.PORTFOLIO_CONFIG || {};
        const EMAILJS_SERVICE_ID  = cfg.EMAILJS_SERVICE_ID  || '';
        const EMAILJS_TEMPLATE_ID = cfg.EMAILJS_TEMPLATE_ID || '';
        const EMAILJS_PUBLIC_KEY  = cfg.EMAILJS_PUBLIC_KEY  || '';

        if (EMAILJS_PUBLIC_KEY && typeof emailjs !== 'undefined') {
            emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name      = escapeHTML(document.getElementById('fb-name')?.value.trim() || '');
            const role      = escapeHTML(document.getElementById('fb-role')?.value.trim() || '');
            const content   = escapeHTML(document.getElementById('fb-content')?.value.trim() || '');
            const recommend = form.querySelector('input[name="recommend"]:checked')?.value || 'yes';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            }

            try {
                if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY && typeof emailjs !== 'undefined') {
                    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                        from_name: name || 'Anonymous',
                        from_role: role || 'N/A',
                        message:   content,
                        recommend: recommend
                    });
                } else {
                    // EmailJS not configured — log locally (dev mode)
                    console.info('[Feedback – dev mode]', { name, role, content, recommend });
                }
                form.classList.add('hidden');
                successMsg.classList.remove('hidden');
                setTimeout(() => {
                    form.reset();
                    form.classList.remove('hidden');
                    successMsg.classList.add('hidden');
                }, 5000);
            } catch (err) {
                console.error('EmailJS send failed:', err);
                alert('Sorry, could not send feedback. Please contact me directly.');
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span data-en="Submit Review" data-ar="إرسال التقييم">Submit Review</span>';
                }
            }
        });
    }
    initFeedbackForm();

    function renderCertifications(lang) {
        if (!certsContainer) return;
        certsContainer.innerHTML = '';

        certifications.forEach(cert => {
            const title = lang === 'ar' ? cert.title_ar : cert.title_en;
            const date = lang === 'ar' ? cert.date_ar : cert.date_en;
            const issuerClass = cert.issuer.toLowerCase();

            const certHTML = `
                <div class="cert-card">
                    <div class="cert-issuer cert-${issuerClass}">
                        <i class="${cert.icon}"></i>
                        <span>${cert.issuer}</span>
                    </div>
                    <div class="cert-body">
                        <h4>${title}</h4>
                        <p class="cert-platform"><i class="fas fa-certificate"></i> ${cert.platform} &nbsp;|&nbsp; <span>${date}</span></p>
                    </div>
                    <a href="${cert.link}" target="_blank" class="cert-verify-btn">
                        <i class="fas fa-external-link-alt"></i>
                        <span data-en="Verify" data-ar="تحقق">${lang === 'ar' ? 'تحقق' : 'Verify'}</span>
                    </a>
                </div>
            `;
            certsContainer.insertAdjacentHTML('beforeend', certHTML);
        });
    }

    function renderExperience(lang) {
        if (!expContainer) return;
        expContainer.innerHTML = '';

        experience.forEach(exp => {
            const role = lang === 'ar' ? exp.role_ar : exp.role_en;
            const company = lang === 'ar' ? exp.company_ar : exp.company_en;
            const date = lang === 'ar' ? exp.date_ar : exp.date_en;
            const tasks = lang === 'ar' ? exp.tasks_ar : exp.tasks_en;

            const taskListHTML = tasks.map(t => `<li>${t}</li>`).join('');

            const expHTML = `
                <div class="experience-card">
                    <div class="exp-header">
                        <div class="exp-date">${date}</div>
                        <h3 class="exp-role">${role}</h3>
                        <h4 class="exp-company">${company}</h4>
                    </div>
                    <ul class="exp-tasks">
                        ${taskListHTML}
                    </ul>
                </div>
            `;
            expContainer.insertAdjacentHTML('beforeend', expHTML);
        });
    }

    // Function to get all portfolio context for the AI
    window.getPortfolioContext = function () {
        let context = "Mohamed Salah's Portfolio Context:\n\nProjects:\n";
        projects.forEach(p => {
            context += `- ${p.title_en}: ${p.desc_en} (Github: ${p.githubLink})\n`;
        });
        context += "\nCertifications:\n";
        certifications.forEach(c => {
            context += `- ${c.title_en} from ${c.issuer} (${c.date_en})\n`;
        });
        context += "\nProfessional Experience:\n";
        experience.forEach(e => {
            context += `- ${e.role_en} at ${e.company_en} (${e.date_en})\n`;
        });
        return context;
    };

    // Modal Logic encapsulated
    const modal = document.getElementById('unifiedModal');
    const modalContentContainer = document.getElementById('modal-dynamic-content');
    const closeBtn = document.querySelector('.close-modal');
    const cvModalBtn = document.getElementById('cv-modal-btn');

    function attachModalEvents() {
        document.querySelectorAll('.project-card, .open-project-modal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Determine source: If clicking a button inside a card, let the button handle it.
                // If clicking the card itself (not the button), use the card's data-id if available,
                // or find the first button inside it.
                let targetEl = btn;
                if (btn.classList.contains('project-card') && e.target.closest('button')) return; // let button handler run if present

                const card = btn.closest('.project-card') || btn;
                const modalBtn = card.querySelector('.open-project-modal');
                const projectId = parseInt(modalBtn?.getAttribute('data-id') || btn.getAttribute('data-id'));

                if (!projectId) return;
                const project = projects.find(p => p.id === projectId);
                if (!project) return;

                const lang = localStorage.getItem('lang') || 'en';
                const title = lang === 'ar' ? project.title_ar : project.title_en;
                const desc = lang === 'ar' ? project.desc_ar : project.desc_en;
                const ghText = lang === 'ar' ? 'الذهاب لـ GitHub' : 'View on GitHub';

                let mediaHTML = '';
                if (project.videoSrc) {
                    mediaHTML = `<video src="${project.videoSrc}" controls autoplay></video>`;
                } else if (project.thumbnail) {
                    mediaHTML = `<img src="${project.thumbnail}" alt="${title}" onerror="this.src='https://images.unsplash.com/photo-1551288049-bebda4e38f71'">`;
                }

                const details = lang === 'ar' ? project.details_ar : project.details_en;
                const enhancements = lang === 'ar' ? project.enhancements_ar : project.enhancements_en;
                const enhTitle = lang === 'ar' ? 'التطويرات المستقبلية' : 'Future Enhancements';

                modalContentContainer.innerHTML = `
                    <h3>${title}</h3>
                    ${mediaHTML}
                    <div class="modal-project-details" style="margin-top:20px;">
                        <p style="font-size: 1rem; line-height: 1.6; color: var(--text-primary); margin-bottom: 15px;">${details || desc}</p>
                        
                        ${enhancements ? `
                        <div class="project-enhancements" style="background: rgba(0, 240, 255, 0.05); padding: 15px; border-left: 3px solid var(--accent-color); margin: 20px 0;">
                            <h4 style="color: var(--accent-color); margin-bottom: 10px;"><i class="fas fa-rocket"></i> ${enhTitle}</h4>
                            <p style="font-size: 0.9rem; color: var(--text-secondary);">${enhancements}</p>
                        </div>
                        ` : ''}

                        <div class="modal-actions" style="margin-top: 25px;">
                            ${project.githubLink ? `<a href="${project.githubLink}" target="_blank" class="btn btn-primary"><i class="fab fa-github"></i> ${ghText}</a>` : ''}
                        </div>
                    </div>
                `;

                showModal();
            });
        });

        document.querySelectorAll('.open-service-modal, .service-card').forEach(el => {
            el.addEventListener('click', (e) => {
                // If clicking the button, let the other listener handle it if needed, 
                // but actually we can handle both here reliably.
                const serviceId = el.getAttribute('data-id');
                if (!serviceId) return;

                // Prevent duplicate trigger if clicking the button inside the card
                if (el.classList.contains('service-card') && e.target.closest('button')) return;

                const service = services.find(s => s.id === serviceId);
                if (!service) return;

                const lang = localStorage.getItem('lang') || 'en';
                const title = lang === 'ar' ? service.title_ar : service.title_en;
                const details = lang === 'ar' ? service.details_ar : service.details_en;

                let linksHTML = service.links.map(link => {
                    const label = lang === 'ar' ? link.label_ar : link.label_en;
                    return `<a href="${link.url}" target="_blank" class="btn-service-link ${link.icon}">
                                <i class="${link.icon.includes('khamsat') ? 'fas fa-shopping-basket' : link.icon.includes('direct') ? 'fab fa-whatsapp' : 'fas fa-external-link-alt'}"></i> 
                                ${label}
                            </a>`;
                }).join('');

                modalContentContainer.innerHTML = `
                    <h3><i class="${service.icon}"></i> ${title}</h3>
                    <div class="modal-service-details" style="margin-top:20px; text-align:center;">
                        <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-primary);">${details}</p>
                        <div class="modal-actions">
                            ${linksHTML}
                        </div>
                    </div>
                `;

                showModal();
            });
        });
    }

    if (cvModalBtn) {
        cvModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = localStorage.getItem('lang') || 'en';
            const title = lang === 'ar' ? 'السيرة الذاتية (CV)' : 'Curriculum Vitae (CV)';
            const desc = lang === 'ar'
                ? 'جاري عرض وتحميل السيرة الذاتية الخاصة بـ محمد صلاح. شكراً لاهتمامك!'
                : 'Viewing and downloading Mohamed Salah\'s Resume. Thank you for your interest!';
            const dlText = lang === 'ar' ? 'تحميل مرة أخرى (PDF)' : 'Download Again (PDF)';

            modalContentContainer.innerHTML = `
                <h3><i class="fas fa-file-alt"></i> ${title}</h3>
                <p style="margin-top:15px; margin-bottom: 20px;">${desc}</p>
                <div style="width: 100%; height: 65vh; border-radius: 12px; overflow: hidden; border: 1px solid var(--card-border); margin-bottom: 20px; background: rgba(0,0,0,0.1);">
                    <iframe src="Mohamed_Salah_Resume.pdf" width="100%" height="100%" style="border: none;"></iframe>
                </div>
                <div class="modal-actions">
                    <button id="download-cv-btn" class="btn btn-primary">
                        <i class="fas fa-download"></i> ${dlText}
                    </button>
                </div>
            `;
            showModal();

            // Direct download handler to bypass browser preview
            document.getElementById('download-cv-btn').addEventListener('click', async () => {
                const btn = document.getElementById('download-cv-btn');
                const originalContent = btn.innerHTML;

                try {
                    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ...`;
                    const response = await fetch('Mohamed_Salah_Resume.pdf');
                    const blob = await response.blob();
                    const url = window.URL.createObjectURL(blob);

                    const a = document.createElement('a');
                    a.style.display = 'none';
                    a.href = url;
                    a.download = 'Mohamed_Salah_Resume.pdf';
                    document.body.appendChild(a);
                    a.click();

                    window.URL.revokeObjectURL(url);
                    document.body.removeChild(a);
                    btn.innerHTML = originalContent;
                } catch (error) {
                    console.error('Download failed:', error);
                    // Fallback to direct link if fetch fails
                    const link = document.createElement('a');
                    link.href = 'Mohamed_Salah_Resume_v5%20.pdf';
                    link.download = 'Mohamed_Salah_Resume.pdf';
                    link.click();
                    btn.innerHTML = originalContent;
                }
            });
        });
    }

    const showModal = () => {
        modal.style.display = 'flex';
        void modal.offsetWidth;
        modal.classList.add('show');
    };

    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            // Stop video if any is playing when closed
            const video = modalContentContainer.querySelector('video');
            if (video) video.pause();
            modalContentContainer.innerHTML = '';
        }, 400);
    };

    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            closeModal();
        }
    });

    // Translation Logic
    function applyTranslation(lang) {
        document.querySelectorAll('[data-en]').forEach(el => {
            const translation = el.getAttribute(`data-${lang}`);
            if (translation) {
                // If it's a simple text element (no children), or specifically marked
                if (el.children.length === 0 || el.hasAttribute('data-translate-inner')) {
                    el.textContent = translation;
                } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translation;
                }
            }
        });

        // Direction Toggle
        const body = document.body;
        if (lang === 'ar') {
            body.classList.add('dir-rtl');
            body.classList.remove('dir-ltr');
            langBtn.textContent = 'EN';
            document.title = 'محمد صلاح عبد الحميد | محلل بيانات';
        } else {
            body.classList.add('dir-ltr');
            body.classList.remove('dir-rtl');
            langBtn.textContent = 'AR';
            document.title = 'Mohamed Salah Abdelhamid | Data Analyst';
        }

        // Re-render Dynamic Sections
        renderProjects(lang);
        renderServices(lang);
        renderCertifications(lang);
        renderExperience(lang);
        renderTestimonials(lang);

        // Update Filter Buttons explicitly
        document.querySelectorAll('.filter-btn').forEach(btn => {
            const val = btn.getAttribute(`data-${lang}`);
            if (val) btn.textContent = val;
        });
    }

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('lang', currentLang);
        applyTranslation(currentLang);

        // Re-initialize typing effect for the new language
        initTypingEffect();

        // Re-apply filter button labels
        if (window.initProjectFilter) window.initProjectFilter();

        // Notify chatbot of language change if it exists
        if (window.portfolioChatbot && typeof window.portfolioChatbot.updateTooltip === 'function') {
            window.portfolioChatbot.updateTooltip();
        }
    });

    // Initialize formatting based on saved theme and language
    applyTranslation(currentLang);

    // Set Copyright Year
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Smooth Scrolling for Nav Links (adjusted)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // If it's a skill card, animate the progress bars
                if (entry.target.classList.contains('skill-card')) {
                    const bars = entry.target.querySelectorAll('.progress');
                    bars.forEach(bar => {
                        const targetWidth = bar.style.getPropertyValue('--target-width');
                        bar.style.width = targetWidth;
                    });
                }
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Interactive Glass Glow Effect
    // Cache card references once – re-query only after dynamic renders
    let cachedCards = document.querySelectorAll('.project-card, .skill-card');
    const refreshCardCache = () => { cachedCards = document.querySelectorAll('.project-card, .skill-card'); };
    window.addEventListener('portfolioRender', refreshCardCache);

    document.addEventListener('mousemove', (e) => {
        cachedCards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ── Typing Effect ──────────────────────────────────
    let typingTimer;
    function initTypingEffect() {
        if (typingTimer) clearTimeout(typingTimer);
        const titleSpan = document.querySelector('.title span[data-en]');
        if (!titleSpan) return;
        const lang = localStorage.getItem('lang') || 'en';
        const phrases = lang === 'ar'
            ? ['محلل بيانات', 'أخصائي Power BI', 'مهندس بيانات', 'خبير ذكاء اصطناعي']
            : ['Data Analyst', 'BI Specialist', 'ETL Engineer', 'AI & ML Practitioner'];
        let phraseIdx = 0, charIdx = 0, isDeleting = false;

        function type() {
            const current = phrases[phraseIdx];
            if (isDeleting) {
                titleSpan.textContent = current.substring(0, charIdx - 1);
                charIdx--;
            } else {
                titleSpan.textContent = current.substring(0, charIdx + 1);
                charIdx++;
            }
            if (!isDeleting && charIdx === current.length) {
                typingTimer = setTimeout(() => { isDeleting = true; type(); }, 2000);
                return;
            }
            if (isDeleting && charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
            }
            typingTimer = setTimeout(type, isDeleting ? 60 : 100);
        }
        typingTimer = setTimeout(type, 1200);
    }

    // --- NEW: Dynamic Neural Connectivity (Particles) Background ---

    function initNeuralBackground() {
        const canvas = document.getElementById('data-flow-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        let particles = [];
        const particleCount = Math.min(Math.floor((width * height) / 15000), 100);
        const connectionDistance = 150;
        const mouseRadius = 200;

        let mouse = { x: null, y: null };
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
            }

            update() {
                // Return to original flow if mouse is away
                this.x += this.vx;
                this.y += this.vy;

                // Mouse interaction (gentle attraction)
                if (mouse.x !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouseRadius) {
                        this.x += dx * 0.01;
                        this.y += dy * 0.01;
                    }
                }

                // Bounce off edges
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                const isLightMode = document.documentElement.classList.contains('light');
                ctx.fillStyle = isLightMode ? 'rgba(14, 165, 233, 0.5)' : 'rgba(0, 240, 255, 0.5)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function init() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            const isLightMode = document.documentElement.classList.contains('light');
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                // Connections
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        ctx.strokeStyle = isLightMode
                            ? `rgba(14, 165, 233, ${1 - dist / connectionDistance})`
                            : `rgba(0, 240, 255, ${1 - dist / connectionDistance})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init();
        });

        init();
        animate();
    }
    // --- Refined HUD Cursor Logic ---
    function initCustomCursor() {
        const cursor = document.getElementById('custom-cursor');
        if (!cursor || window.matchMedia("(max-width: 768px)").matches) return;

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // For CSS glow effects on cards
            document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
            document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        });

        const animateCursor = () => {
            const lerp = (a, b, n) => (1 - n) * a + n * b;
            cursorX = lerp(cursorX, mouseX, 0.15);
            cursorY = lerp(cursorY, mouseY, 0.15);

            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Hover states
        const interactiveElements = 'a, button, .project-card, .service-card, .skill-card, .play-overlay';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveElements)) {
                cursor.classList.add('hover');
            }
        });
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(interactiveElements)) {
                cursor.classList.remove('hover');
            }
        });

        // Click animation
        document.addEventListener('mousedown', () => {
            cursor.classList.add('active');
            const ping = document.createElement('div');
            ping.className = 'cursor-ping';
            ping.style.left = `${mouseX}px`;
            ping.style.top = `${mouseY}px`;
            document.body.appendChild(ping);
            setTimeout(() => ping.remove(), 600);
        });
        document.addEventListener('mouseup', () => {
            cursor.classList.remove('active');
        });
    }
    initCustomCursor();
    initNeuralBackground();
    initTypingEffect();
    updateDynamicStats();
});

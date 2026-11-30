#!/usr/bin/env node
/**
 * Idempotent initial seed script for Smart Scriptolog Sanity dataset.
 * Uses `createIfNotExists` so it NEVER overwrites documents you already edited in Sanity Studio.
 *
 * Usage:
 *   node scripts/seed.mjs
 *
 * Reads SANITY_STUDIO_PROJECT_ID, SANITY_STUDIO_DATASET from admin/.env.local
 * and SANITY_WRITE_TOKEN from ../landing/.env.local (or process.env).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const adminDir = path.resolve(__dirname, "..");
const landingDir = path.resolve(adminDir, "../landing");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const content = fs.readFileSync(filePath, "utf8");
  const out = {};
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

const adminEnv = loadEnvFile(path.join(adminDir, ".env.local"));
const landingEnv = loadEnvFile(path.join(landingDir, ".env.local"));

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ||
  adminEnv.SANITY_STUDIO_PROJECT_ID ||
  landingEnv.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset =
  process.env.SANITY_STUDIO_DATASET ||
  adminEnv.SANITY_STUDIO_DATASET ||
  landingEnv.NEXT_PUBLIC_SANITY_DATASET ||
  "production";
const token = process.env.SANITY_WRITE_TOKEN || landingEnv.SANITY_WRITE_TOKEN;
const apiVersion = landingEnv.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

if (!projectId || !token) {
  console.error(
    "Missing Sanity Project ID or SANITY_WRITE_TOKEN. Check admin/.env.local and landing/.env.local."
  );
  process.exit(1);
}

const makeBlock = (text, style = "normal", key = "b1") => ({
  _type: "block",
  _key: key,
  style,
  markDefs: [],
  children: [{ _type: "span", _key: `${key}s`, text, marks: [] }],
});

const mutations = [
  // 1. Real-Time Feature Flags Singleton
  {
    createIfNotExists: {
      _id: "featureFlags",
      _type: "featureFlags",
      backgroundMode: "network",
      showServiceAiChatbots: true,
      showServiceAiAnalytics: true,
      showServiceLms: true,
      showServiceTraining: true,
      showHeaderCta: true,
      showClientLogos: true,
      showCaseStudies: true,
      showRoiCalculator: true,
      showFaq: true,
      showFloatingTelegram: true,
      enablePublicReviewForm: true,
    },
  },

  // 2. Site Settings, Portfolio Metrics, Tariffs & 4 New Service Prices
  {
    createIfNotExists: {
      _id: "siteSettings",
      _type: "siteSettings",
      youtubeVideoId: "F3oHJeOoppI",
      phoneDisplay: "+38 (096) 280 96 56",
      phoneHref: "tel:+380962809656",
      email: "smartscriptolog@gmail.com",
      portfolioMetrics: [
        {
          _key: "calls",
          id: "calls",
          prefix: { uk: "прослухано більше", ru: "прослушано более", en: "listened to over" },
          value: 10000,
          suffix: { uk: "дзвінків", ru: "звонков", en: "calls" },
          icon: "/portfolio/i5.svg",
        },
        {
          _key: "audits",
          id: "audits",
          prefix: { uk: "проведено більше", ru: "проведено более", en: "conducted over" },
          value: 7000,
          suffix: { uk: "аудитів", ru: "аудитов", en: "audits" },
          icon: "/portfolio/i6.svg",
        },
        {
          _key: "negotiations",
          id: "negotiations",
          prefix: { uk: "понад", ru: "более", en: "over" },
          value: 5000,
          suffix: { uk: "годин переговорів", ru: "часов переговоров", en: "negotiation hours" },
          icon: "/portfolio/i1.svg",
        },
        {
          _key: "trained",
          id: "trained",
          prefix: { uk: "понад", ru: "более", en: "over" },
          value: 1000,
          suffix: { uk: "людей навчено", ru: "обученных специалистов", en: "people trained" },
          icon: "/portfolio/i2.svg",
        },
        {
          _key: "trainings",
          id: "trainings",
          prefix: { uk: "більше", ru: "более", en: "over" },
          value: 600,
          suffix: { uk: "годин тренінгів", ru: "часов тренингов", en: "training hours" },
          icon: "/portfolio/i3.svg",
        },
        {
          _key: "scripts",
          id: "scripts",
          prefix: { uk: "створено більше", ru: "создано более", en: "created over" },
          value: 400,
          suffix: { uk: "скриптів", ru: "скриптов", en: "scripts" },
          icon: "/portfolio/i4.svg",
        },
      ],
      pricingPlans: [
        {
          _key: "standard",
          id: "standard",
          name: "Standard",
          isPopular: false,
          oldPrice: 300,
          price: 250,
          currency: "$",
          includedCount: 5,
          description: {
            uk: "Лінійний формат створення скрипта в MS Office (Word | Excel) або інших зручних інструментах",
            ru: "Линейный формат создания скрипта в MS Office (Word | Excel) или других удобных инструментах",
            en: "Linear sales script format built in MS Office (Word | Excel) or accessible team tools",
          },
          features: {
            uk: [
              "Заповнення брифа та технічного завдання",
              "Прослуховування й діагностика дзвінків/переписок менеджерів",
              "Створення професійного скрипта продажів",
              "Розширений блок роботи із запереченнями з варіантами відповідей",
              "Тестування скрипта на практиці",
              "Необмежене внесення правок у період тестування",
              "Рекомендації щодо впровадження та використання скрипта",
              "Вивантаження скрипта у ментальні карти (MindMap)",
              "Кастомний чек-лист оцінки якості дзвінків через ШІ",
              "Навчання команди роботі зі скриптом (відеоформат)",
              "Особисте тестування скрипта на практиці розробником",
              "Постпродажний супровід",
              "Впровадження ШІ мовної аналітики та транскрибації дзвінків для росту KPI",
            ],
            ru: [
              "Заполнение брифа и технического задания",
              "Прослушивание и диагностика звонков/переписок менеджеров",
              "Создание профессионального скрипта продаж",
              "Расширенный блок работы с возражениями и вариантами ответов",
              "Тестирование скрипта на практике",
              "Неограниченное внесение правок в период тестирования",
              "Рекомендации по внедрению и использованию скрипта",
              "Выгрузка скрипта в ментальные карты (MindMap)",
              "Кастомный чек-лист оценки качества звонков через ИИ",
              "Обучение команды работе со скриптом (видеоформат)",
              "Личное тестирование скрипта на практике разработчиком",
              "Постпродажное сопровождение",
              "Внедрение ИИ речевой аналитики и транскрибации звонков для роста KPI",
            ],
            en: [
              "Project brief and technical requirements",
              "Audit and diagnostics of managers' calls and chats",
              "Professional custom sales script development",
              "Extended objection-handling playbook with multiple answer paths",
              "Practical live testing of the script",
              "Unlimited revisions during the testing phase",
              "Implementation and usage guidelines",
              "Exporting the script into interactive MindMap format",
              "Custom AI call quality evaluation checklist",
              "Team onboarding and script training (video format)",
              "Hands-on live script testing by the lead scriptologist",
              "Post-launch support and optimization",
              "AI speech analytics & call transcription rollout to boost KPIs",
            ],
          },
        },
        {
          _key: "premium",
          id: "premium",
          name: "Premium",
          isPopular: true,
          oldPrice: 380,
          price: 300,
          currency: "$",
          includedCount: 9,
          description: {
            uk: "Блочний інтерактивний формат створення скрипта в сервісах ментальних карт (MindMap)",
            ru: "Блочный интерактивный формат создания скрипта в сервисах ментальных карт (MindMap)",
            en: "Modular interactive sales script architecture built in MindMap services",
          },
          features: {
            uk: [
              "Заповнення брифа та технічного завдання",
              "Прослуховування й діагностика дзвінків/переписок менеджерів",
              "Створення професійного скрипта продажів",
              "Розширений блок роботи із запереченнями з варіантами відповідей",
              "Тестування скрипта на практиці",
              "Необмежене внесення правок у період тестування",
              "Рекомендації щодо впровадження та використання скрипта",
              "Вивантаження скрипта у ментальні карти (MindMap)",
              "Кастомний чек-лист оцінки якості дзвінків через ШІ",
              "Навчання команди роботі зі скриптом (відеоформат)",
              "Особисте тестування скрипта на практиці розробником",
              "Постпродажний супровід",
              "Впровадження ШІ мовної аналітики та транскрибації дзвінків для росту KPI",
            ],
            ru: [
              "Заполнение брифа и технического задания",
              "Прослушивание и диагностика звонков/переписок менеджеров",
              "Создание профессионального скрипта продаж",
              "Расширенный блок работы с возражениями и вариантами ответов",
              "Тестирование скрипта на практике",
              "Неограниченное внесение правок в период тестирования",
              "Рекомендации по внедрению и использованию скрипта",
              "Выгрузка скрипта в ментальные карты (MindMap)",
              "Кастомный чек-лист оценки качества звонков через ИИ",
              "Обучение команды работе со скриптом (видеоформат)",
              "Личное тестирование скрипта на практике разработчиком",
              "Постпродажное сопровождение",
              "Внедрение ИИ речевой аналитики и транскрибации звонков для роста KPI",
            ],
            en: [
              "Project brief and technical requirements",
              "Audit and diagnostics of managers' calls and chats",
              "Professional custom sales script development",
              "Extended objection-handling playbook with multiple answer paths",
              "Practical live testing of the script",
              "Unlimited revisions during the testing phase",
              "Implementation and usage guidelines",
              "Exporting the script into interactive MindMap format",
              "Custom AI call quality evaluation checklist",
              "Team onboarding and script training (video format)",
              "Hands-on live script testing by the lead scriptologist",
              "Post-launch support and optimization",
              "AI speech analytics & call transcription rollout to boost KPIs",
            ],
          },
        },
        {
          _key: "vip",
          id: "vip",
          name: "VIP",
          isPopular: false,
          oldPrice: 550,
          price: 450,
          currency: "$",
          includedCount: 13,
          description: {
            uk: "Інтегрований формат на базі ШІ-платформи з інтеграцією в будь-яку CRM + 14 днів безкоштовного демо + бонус за річну підписку",
            ru: "Интегрированный формат на базе ИИ-платформы с интеграцией в любую CRM + 14 дней бесплатного демо + бонус за годовую подписку",
            en: "Integrated AI-platform sales script connected to any CRM + 14-day FREE demo + annual subscription bonus",
          },
          features: {
            uk: [
              "Заповнення брифа та технічного завдання",
              "Прослуховування й діагностика дзвінків/переписок менеджерів",
              "Створення професійного скрипта продажів",
              "Розширений блок роботи із запереченнями з варіантами відповідей",
              "Тестування скрипта на практиці",
              "Необмежене внесення правок у період тестування",
              "Рекомендації щодо впровадження та використання скрипта",
              "Вивантаження скрипта у ментальні карти (MindMap)",
              "Кастомний чек-лист оцінки якості дзвінків через ШІ",
              "Навчання команди роботі зі скриптом (відеоформат)",
              "Особисте тестування скрипта на практиці розробником",
              "Постпродажний супровід",
              "Впровадження ШІ мовної аналітики та транскрибації дзвінків для росту KPI",
            ],
            ru: [
              "Заполнение брифа и технического задания",
              "Прослушивание и диагностика звонков/переписок менеджеров",
              "Создание профессионального скрипта продаж",
              "Расширенный блок работы с возражениями и вариантами ответов",
              "Тестирование скрипта на практике",
              "Неограниченное внесение правок в период тестирования",
              "Рекомендации по внедрению и использованию скрипта",
              "Выгрузка скрипта в ментальные карты (MindMap)",
              "Кастомный чек-лист оценки качества звонков через ИИ",
              "Обучение команды работе со скриптом (видеоформат)",
              "Личное тестирование скрипта на практике разработчиком",
              "Постпродажное сопровождение",
              "Внедрение ИИ речевой аналитики и транскрибации звонков для роста KPI",
            ],
            en: [
              "Project brief and technical requirements",
              "Audit and diagnostics of managers' calls and chats",
              "Professional custom sales script development",
              "Extended objection-handling playbook with multiple answer paths",
              "Practical live testing of the script",
              "Unlimited revisions during the testing phase",
              "Implementation and usage guidelines",
              "Exporting the script into interactive MindMap format",
              "Custom AI call quality evaluation checklist",
              "Team onboarding and script training (video format)",
              "Hands-on live script testing by the lead scriptologist",
              "Post-launch support and optimization",
              "AI speech analytics & call transcription rollout to boost KPIs",
            ],
          },
        },
      ],
      servicePrices: {
        aiChatbotStandard: "600$",
        aiChatbotProfi: "800$",
        trainingConsultationHour: "60$",
        trainingOnline4h: "240$",
        trainingOffline4h: "300$",
        trainingOnline8h: "480$",
        trainingOffline8h: "600$",
        demoLinks: {},
      },
    },
  },

  // 3. Starter Legal Documents
  {
    createIfNotExists: {
      _id: "legal-privacy",
      _type: "legalDocument",
      docType: "privacy",
      updatedAt: "2026-11-30",
      title: {
        uk: "Політика конфіденційності",
        ru: "Политика конфиденциальности",
        en: "Privacy Policy",
      },
      subtitle: {
        uk: "Ми цінуємо конфіденційність вашої інформації та використовуємо дані виключно для зв'язку щодо консультацій і послуг Smart Scriptolog.",
        ru: "Мы ценим конфиденциальность вашей информации и используем данные исключительно для связи по консультациям и услугам Smart Scriptolog.",
        en: "We value your privacy and use submitted contact details exclusively to respond to inquiries and deliver Smart Scriptolog services.",
      },
      sections: [
        {
          _key: "p1",
          heading: {
            uk: "1. Збір та використання даних",
            ru: "1. Сбор и использование данных",
            en: "1. Data Collection & Usage",
          },
          paragraphs: {
            uk: [
              "Ми збираємо лише ті контактні дані, які ви добровільно вказуєте у формах сайту (ім'я, телефон, компанія, коментар).",
            ],
            ru: [
              "Мы собираем только те контактные данные, которые вы добровольно указываете в формах сайта (имя, телефон, компания, комментарий).",
            ],
            en: [
              "We collect only the contact details you voluntarily submit through website forms (name, phone, company, message).",
            ],
          },
        },
        {
          _key: "p2",
          heading: {
            uk: "2. Контакти з питань конфіденційності",
            ru: "2. Контакты по вопросам конфиденциальности",
            en: "2. Privacy Contact",
          },
          paragraphs: {
            uk: ["З усіх питань щодо оновлення або видалення даних пишіть на smartscriptolog@gmail.com."],
            ru: ["По всем вопросам обновления или удаления данных пишите на smartscriptolog@gmail.com."],
            en: ["To request updates or deletion of your data at any time, email smartscriptolog@gmail.com."],
          },
        },
      ],
    },
  },
  {
    createIfNotExists: {
      _id: "legal-terms",
      _type: "legalDocument",
      docType: "terms",
      updatedAt: "2026-11-30",
      title: {
        uk: "Договір публічної оферти",
        ru: "Договор публичной оферты",
        en: "Terms of Service (Public Offer)",
      },
      subtitle: {
        uk: "Публічна оферта на надання інформаційно-консультаційних послуг Smart Scriptolog.",
        ru: "Публичная оферта на оказание информационно-консультационных услуг Smart Scriptolog.",
        en: "Public offer agreement for consulting and sales systematization services by Smart Scriptolog.",
      },
      sections: [
        {
          _key: "t1",
          heading: {
            uk: "1. Предмет оферти",
            ru: "1. Предмет оферты",
            en: "1. Scope of Services",
          },
          paragraphs: {
            uk: [
              "Обсяг робіт, строки реалізації та вартість послуг узгоджуються індивідуально після аудиту та заповнення брифа.",
            ],
            ru: [
              "Объём работ, сроки реализации и стоимость услуг согласовываются индивидуально после аудита и заполнения брифа.",
            ],
            en: [
              "Exact deliverables, timelines, and pricing are agreed individually after the initial diagnostic audit and brief.",
            ],
          },
        },
      ],
    },
  },

  // 4. Starter Hybrid Review (Text format example so Roman can test editing & hiding immediately)
  {
    createIfNotExists: {
      _id: "review-starter-text-1",
      _type: "review",
      status: "approved",
      isVisible: true,
      showOnHome: true,
      orderRank: 1,
      format: "text",
      authorName: "Олександр К.",
      company: "B2B-дистрибуція",
      role: "Керівник відділу продажів",
      serviceTag: "ШІ Мовна аналітика + Smart-скрипти",
      rating: 5,
      resultBadge: {
        uk: "+19% конверсія за 3 тижні",
        ru: "+19% конверсия за 3 недели",
        en: "+19% conversion in 3 weeks",
      },
      text: {
        uk: "Після запуску AI-транскрибації дзвінків і оновлених скриптів ми вперше побачили реальну картину по кожному менеджеру. Час адаптації новачків скоротився вдвічі, а конверсія зросла на 19%.",
        ru: "После запуска ИИ-транскрибации звонков и обновлённых скриптов мы впервые увидели реальную картину по каждому менеджеру. Адаптация новичков ускорилась вдвое, а конверсия выросла на 19%.",
        en: "After rolling out AI call transcription and updated Smart Scripts, we gained full visibility into every rep. Ramp-up time halved and conversion rose by 19%.",
      },
      images: [],
    },
  },

  // 5. Starter Multilingual SEO Blog Article
  {
    createIfNotExists: {
      _id: "post-starter-ai-analytics",
      _type: "blogPost",
      slug: { _type: "slug", current: "ai-movna-analityka-dlia-viddilu-prodazhiv" },
      publishedAt: "2026-10-01T09:00:00.000Z",
      publishedUk: true,
      publishedRu: true,
      publishedEn: true,
      category: {
        uk: "ШІ та автоматизація",
        ru: "ИИ и автоматизация",
        en: "AI & Automation",
      },
      title: {
        uk: "Чому скрипт продажів без ШІ мовної аналітики працює лише на половину",
        ru: "Почему скрипт продаж без ИИ речевой аналитики работает только наполовину",
        en: "Why a Sales Script Without AI Speech Analytics Only Delivers Half the Results",
      },
      excerpt: {
        uk: "Як штучний інтелект аналізує 100% дзвінків менеджерів за чек-листом, знаходить точки зливу лідів і піднімає конверсію на 20–30%.",
        ru: "Как искусственный интеллект анализирует 100% звонков менеджеров по чек-листу, находит точки слива лидов и поднимает конверсию на 20–30%.",
        en: "How AI audits 100% of sales calls against your custom checklist, surfaces lead leaks, and lifts conversion by 20–30%.",
      },
      body: {
        uk: [
          makeBlock("Навіть ідеальний скрипт втрачає ефективність за 2–3 тижні, якщо керівник прослуховує менше 5% дзвінків команди.", "normal", "u1"),
          makeBlock("Головна проблема класичного контролю дзвінків", "h2", "u2"),
          makeBlock("95% розмов залишаються сліпою зоною. AI-транскрибація аналізує кожен діалог за кастомним чек-листом і показує точні точки росту конверсії.", "normal", "u3"),
        ],
        ru: [
          makeBlock("Даже идеальный скрипт теряет эффективность за 2–3 недели, если руководитель прослушивает меньше 5% звонков команды.", "normal", "r1"),
          makeBlock("Главная проблема классического контроля звонков", "h2", "r2"),
          makeBlock("95% разговоров остаются слепой зоной. ИИ-транскрибация анализирует каждый диалог по кастомному чек-листу и показывает точные точки роста конверсии.", "normal", "r3"),
        ],
        en: [
          makeBlock("Even the strongest sales script loses impact within weeks when managers review less than 5% of calls.", "normal", "e1"),
          makeBlock("The Blind Spot of Manual Call QA", "h2", "e2"),
          makeBlock("95% of calls go unreviewed. AI transcription scores every conversation against your custom checklist and pinpoints exact conversion leaks.", "normal", "e3"),
        ],
      },
    },
  },
];

async function uploadImageAsset(relativePath) {
  const fullPath = path.join(landingDir, "public", relativePath);
  if (!fs.existsSync(fullPath)) return null;
  const ext = path.extname(fullPath).toLowerCase();
  const contentType =
    ext === ".webp" ? "image/webp" : ext === ".png" ? "image/png" : "image/jpeg";
  const bytes = fs.readFileSync(fullPath);
  const uploadUrl = `https://${projectId}.api.sanity.io/v${apiVersion}/assets/images/${dataset}?filename=${encodeURIComponent(path.basename(fullPath))}`;

  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      "Content-Type": contentType,
      Authorization: `Bearer ${token}`,
    },
    body: bytes,
  });

  if (!res.ok) {
    console.warn(`Warning: failed to upload ${relativePath} (${res.status})`);
    return null;
  }
  const json = await res.json();
  const assetId = json?.document?._id;
  return assetId ? { _type: "image", asset: { _type: "reference", _ref: assetId } } : null;
}

async function run() {
  const endpoint = `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`;
  console.log(`Uploading starter review & blog images to Sanity CDN (${dataset})...`);

  const [img1, img2, img3, img4, img5, img6, img7, img8, blogCover] = await Promise.all([
    uploadImageAsset("reviews/item1.webp"),
    uploadImageAsset("reviews/item2.jpg"),
    uploadImageAsset("reviews/item3.webp"),
    uploadImageAsset("reviews/item4.webp"),
    uploadImageAsset("reviews/item5.jpg"),
    uploadImageAsset("reviews/item6.webp"),
    uploadImageAsset("reviews/item7.jpg"),
    uploadImageAsset("reviews/item8.jpg"),
    uploadImageAsset("whyweelem/7.jpg"),
  ]);

  if (blogCover) {
    const blogMut = mutations.find((m) => m.createIfNotExists?._id === "post-starter-ai-analytics");
    if (blogMut) {
      blogMut.createIfNotExists.coverImage = {
        ...blogCover,
        alt: "ШІ мовна аналітика відділу продажів",
      };
    }
  }

  const galleryReviews = [
    {
      _id: "review-sense-bank",
      authorName: "Sense Bank (Alfa-Bank)",
      company: "Sense Bank",
      serviceTag: "Скрипти продажів та аудит",
      format: "hybrid",
      orderRank: 2,
      showOnHome: true,
      resultBadge: { uk: "+24% конверсія", ru: "+24% конверсия", en: "+24% conversion" },
      text: {
        uk: "Системна діагностика розмов і впровадження мовленнєвих модулів дозволили команді стабільно виконувати KPI.",
        ru: "Системная диагностика разговоров и внедрение речевых модулей помогли команде стабильно выполнять KPI.",
        en: "Systematic call diagnostics and speech modules helped the team consistently hit KPI targets.",
      },
      imgs: [
        { img: img5, key: "sense1", alt: "Відгук Sense Bank", cap: "Sense Bank (Alfa-Bank)" },
        { img: img7, key: "sense2", alt: "Лист подяки Sense Bank", cap: "Лист подяки" },
      ],
    },
    {
      _id: "review-gsv",
      authorName: "Компанія GSV",
      company: "GSV",
      serviceTag: "Smart-скрипти",
      format: "gallery",
      orderRank: 3,
      showOnHome: true,
      imgs: [{ img: img1, key: "gsv1", alt: "Відгук GSV", cap: "Компанія GSV" }],
    },
    {
      _id: "review-ua-brains",
      authorName: "UA-BRAINS (Sales Boot Camp)",
      company: "UA-BRAINS",
      serviceTag: "Тренінги та навчання",
      format: "gallery",
      orderRank: 4,
      showOnHome: false,
      imgs: [{ img: img2, key: "uab1", alt: "Відгук UA-BRAINS", cap: "UA-BRAINS (Sales Boot Camp)" }],
    },
    {
      _id: "review-green-trading",
      authorName: "Грін Трейдинг Агро",
      company: "Green Trading Agro",
      serviceTag: "Відділ продажів під ключ",
      format: "gallery",
      orderRank: 5,
      showOnHome: false,
      imgs: [{ img: img3, key: "gta1", alt: "Відгук Грін Трейдинг Агро", cap: "Грін Трейдинг Агро" }],
    },
    {
      _id: "review-namana",
      authorName: "Namana Bags",
      company: "Namana Bags",
      serviceTag: "Скрипти для месенджерів",
      format: "gallery",
      orderRank: 6,
      showOnHome: false,
      imgs: [{ img: img4, key: "nam1", alt: "Відгук Namana Bags", cap: "Namana Bags" }],
    },
    {
      _id: "review-maksima",
      authorName: "Максима Метал Сервіс",
      company: "Максима Метал Сервіс",
      serviceTag: "B2B скрипти",
      format: "gallery",
      orderRank: 7,
      showOnHome: false,
      imgs: [
        { img: img6, key: "mak1", alt: "Відгук Максима Метал Сервіс", cap: "Максима Метал Сервіс" },
        { img: img8, key: "mak2", alt: "Скріншот відгуку", cap: "Скріншот відгуку" },
      ],
    },
  ];

  for (const r of galleryReviews) {
    const validImages = r.imgs
      .filter((x) => Boolean(x.img))
      .map((x) => ({
        _key: x.key,
        _type: "reviewImage",
        image: x.img,
        isHidden: false,
        alt: x.alt,
        caption: { uk: x.cap, ru: x.cap, en: x.cap },
      }));

    mutations.push({
      createIfNotExists: {
        _id: r._id,
        _type: "review",
        status: "approved",
        isVisible: true,
        showOnHome: r.showOnHome,
        orderRank: r.orderRank,
        format: r.format,
        authorName: r.authorName,
        company: r.company,
        serviceTag: r.serviceTag,
        rating: 5,
        resultBadge: r.resultBadge,
        text: r.text,
        images: validImages,
      },
    });
  }

  console.log(`Seeding Sanity dataset "${dataset}"...`);

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ mutations }),
  });

  const data = await res.json();
  if (!res.ok) {
    console.error("Sanity seed failed:", res.status, JSON.stringify(data, null, 2));
    process.exit(1);
  }

  console.log(`✅ Seed completed! Processed ${mutations.length} documents (existing docs untouched).`);
}

run();

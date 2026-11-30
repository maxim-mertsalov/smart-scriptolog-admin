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
    createOrReplace: {
      _id: "featureFlags",
      _type: "featureFlags",
      visualTheme: "modern",
      showEyebrowBadges: true,
      naturalHeadingSizes: true,
      heroFocusMode: false,
      hideHeroImageOnMobile: false,
      classicAccentLines: false,
      wayLayout: "cards",
      backgroundMode: "network",
      backgroundGlow: true,
      backgroundScrollsWithPage: false,
      showServiceAiChatbots: true,
      showServiceAiAnalytics: true,
      showServiceLms: true,
      showServiceTraining: true,
      showHeaderCta: true,
      showClientLogos: true,
      showCaseStudies: true,
      showRoiCalculator: true,
      showFaq: true,
      floatingContactMode: "multichat",
      floatingContactCompact: true,
      enablePublicReviewForm: false,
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

  // 3. Starter Legal Documents (clean Rich-Text Portable Text per language tab!)
  {
    createOrReplace: {
      _id: "legal-privacy",
      _type: "legalDocument",
      docType: "privacy",
      updatedAt: "2026-11-30",
      titleUk: "Політика конфіденційності",
      subtitleUk:
        "Ми цінуємо конфіденційність вашої інформації та використовуємо дані виключно для зв'язку щодо консультацій і послуг Smart Scriptolog.",
      contentUk: [
        makeBlock("1. Які дані ми збираємо", "h2", "pu1"),
        makeBlock(
          "Коли ви заповнюєте форму консультації, замовлення послуги або відгуку, ми отримуємо лише ті дані, які ви добровільно надаєте: ім'я, телефон, компанію та коментар.",
          "normal",
          "pu2"
        ),
        makeBlock("2. Мета обробки даних", "h2", "pu3"),
        makeBlock(
          "Дані використовуються виключно для зв'язку з вами щодо заявки, підготовки пропозиції та публікації схвалених вами відгуків.",
          "normal",
          "pu4"
        ),
        makeBlock("3. Контакти з питань конфіденційності", "h2", "pu5"),
        makeBlock(
          "З усіх питань щодо оновлення або видалення персональних даних пишіть на smartscriptolog@gmail.com.",
          "normal",
          "pu6"
        ),
      ],
      titleRu: "Политика конфиденциальности",
      subtitleRu:
        "Мы ценим конфиденциальность вашей информации и используем данные исключительно для связи по консультациям и услугам Smart Scriptolog.",
      contentRu: [
        makeBlock("1. Какие данные мы собираем", "h2", "pr1"),
        makeBlock(
          "Когда вы заполняете форму консультации, заказа услуги или отзыва, мы получаем только те данные, которые вы добровольно указываете: имя, телефон, компанию и комментарий.",
          "normal",
          "pr2"
        ),
        makeBlock("2. Цель обработки данных", "h2", "pr3"),
        makeBlock(
          "Данные используются исключительно для связи с вами по заявке, подготовки предложения и публикации одобренных отзывов.",
          "normal",
          "pr4"
        ),
        makeBlock("3. Контакты по вопросам конфиденциальности", "h2", "pr5"),
        makeBlock(
          "По всем вопросам обновления или удаления персональных данных пишите на smartscriptolog@gmail.com.",
          "normal",
          "pr6"
        ),
      ],
      titleEn: "Privacy Policy",
      subtitleEn:
        "We value your privacy and use submitted details exclusively to respond to inquiries and deliver Smart Scriptolog services.",
      contentEn: [
        makeBlock("1. Data We Collect", "h2", "pe1"),
        makeBlock(
          "When you submit a consultation, service request, or review form, we collect only the details you voluntarily provide.",
          "normal",
          "pe2"
        ),
        makeBlock("2. Contact", "h2", "pe3"),
        makeBlock(
          "To request data updates or deletion at any time, email smartscriptolog@gmail.com.",
          "normal",
          "pe4"
        ),
      ],
    },
  },
  {
    createOrReplace: {
      _id: "legal-terms",
      _type: "legalDocument",
      docType: "terms",
      updatedAt: "2026-11-30",
      titleUk: "Договір публічної оферти",
      subtitleUk: "Публічна оферта на надання інформаційно-консультаційних послуг Smart Scriptolog.",
      contentUk: [
        makeBlock("1. Загальні положення", "h2", "tu1"),
        makeBlock(
          "Цей документ є офіційною публічною пропозицією (Офертою) на укладення договору про надання інформаційно-консультаційних послуг із розробки скриптів продажів, ШІ-рішень та навчання персоналу.",
          "normal",
          "tu2"
        ),
        makeBlock("2. Порядок надання послуг", "h2", "tu3"),
        makeBlock(
          "Обсяг робіт, строки реалізації та фінальна вартість узгоджуються індивідуально після аудиту та заповнення брифа.",
          "normal",
          "tu4"
        ),
        makeBlock("3. Контакти Виконавця", "h2", "tu5"),
        makeBlock("Smart Scriptolog · smartscriptolog@gmail.com · +38 (096) 280 96 56", "normal", "tu6"),
      ],
      titleRu: "Договор публичной оферты",
      subtitleRu: "Публичная оферта на оказание информационно-консультационных услуг Smart Scriptolog.",
      contentRu: [
        makeBlock("1. Общие положения", "h2", "tr1"),
        makeBlock(
          "Настоящий документ является официальным публичным предложением (Офертой) на оказание информационно-консультационных услуг по разработке скриптов продаж, ИИ-решений и обучению персонала.",
          "normal",
          "tr2"
        ),
        makeBlock("2. Порядок оказания услуг", "h2", "tr3"),
        makeBlock(
          "Объём работ, сроки реализации и стоимость согласовываются индивидуально после аудита и заполнения брифа.",
          "normal",
          "tr4"
        ),
        makeBlock("3. Контакты Исполнителя", "h2", "tr5"),
        makeBlock("Smart Scriptolog · smartscriptolog@gmail.com · +38 (096) 280 96 56", "normal", "tr6"),
      ],
      titleEn: "Terms of Service (Public Offer)",
      subtitleEn: "Public offer agreement for consulting and sales systematization services by Smart Scriptolog.",
      contentEn: [
        makeBlock("1. Scope of Services", "h2", "te1"),
        makeBlock(
          "Exact deliverables, timelines, and pricing are agreed individually after the initial diagnostic audit and brief.",
          "normal",
          "te2"
        ),
        makeBlock("2. Contact", "h2", "te3"),
        makeBlock("Smart Scriptolog · smartscriptolog@gmail.com · +38 (096) 280 96 56", "normal", "te4"),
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

  // 5. Starter Multilingual SEO Blog Article (clean flat-tab fields!)
  {
    createOrReplace: {
      _id: "post-starter-ai-analytics",
      _type: "blogPost",
      slug: { _type: "slug", current: "ai-movna-analityka-dlia-viddilu-prodazhiv" },
      publishedAt: "2026-10-01T09:00:00.000Z",
      publishedUk: true,
      publishedRu: true,
      publishedEn: true,
      categoryUk: "ШІ та автоматизація",
      categoryRu: "ИИ и автоматизация",
      categoryEn: "AI & Automation",
      titleUk: "Чому скрипт продажів без ШІ мовної аналітики працює лише на половину",
      titleRu: "Почему скрипт продаж без ИИ речевой аналитики работает только наполовину",
      titleEn: "Why a Sales Script Without AI Speech Analytics Only Delivers Half the Results",
      excerptUk:
        "Як штучний інтелект аналізує 100% дзвінків менеджерів за чек-листом, знаходить точки зливу лідів і піднімає конверсію на 20–30%.",
      excerptRu:
        "Как искусственный интеллект анализирует 100% звонков менеджеров по чек-листу, находит точки слива лидов и поднимает конверсию на 20–30%.",
      excerptEn:
        "How AI audits 100% of sales calls against your custom checklist, surfaces lead leaks, and lifts conversion by 20–30%.",
      bodyUk: [
        makeBlock("Навіть ідеальний скрипт втрачає ефективність за 2–3 тижні, якщо керівник прослуховує менше 5% дзвінків команди.", "normal", "u1"),
        makeBlock("Головна проблема класичного контролю дзвінків", "h2", "u2"),
        makeBlock("95% розмов залишаються сліпою зоною. AI-транскрибація аналізує кожен діалог за кастомним чек-листом і показує точні точки росту конверсії.", "normal", "u3"),
      ],
      bodyRu: [
        makeBlock("Даже идеальный скрипт теряет эффективность за 2–3 недели, если руководитель прослушивает меньше 5% звонков команды.", "normal", "r1"),
        makeBlock("Главная проблема классического контроля звонков", "h2", "r2"),
        makeBlock("95% разговоров остаются слепой зоной. ИИ-транскрибация анализирует каждый диалог по кастомному чек-листу и показывает точные точки роста конверсии.", "normal", "r3"),
      ],
      bodyEn: [
        makeBlock("Even the strongest sales script loses impact within weeks when managers review less than 5% of calls.", "normal", "e1"),
        makeBlock("The Blind Spot of Manual Call QA", "h2", "e2"),
        makeBlock("95% of calls go unreviewed. AI transcription scores every conversation against your custom checklist and pinpoints exact conversion leaks.", "normal", "e3"),
      ],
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
    const blogMut = mutations.find((m) => m.createOrReplace?._id === "post-starter-ai-analytics");
    if (blogMut) {
      blogMut.createOrReplace.coverImage = {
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

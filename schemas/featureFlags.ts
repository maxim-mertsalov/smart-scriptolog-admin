import { defineType, defineField } from "sanity";

export const featureFlags = defineType({
  name: "featureFlags",
  title: "Управление фичами (Real-Time)",
  type: "document",
  groups: [
    { name: "design", title: "🎨 Стиль и фон", default: true },
    { name: "services", title: "🧩 Новые блоки услуг" },
    { name: "experiments", title: "🚀 Конверсионные блоки" },
    { name: "banner", title: "📢 Объявление" },
  ],
  fields: [
    // Style & Background
    defineField({
      name: "visualTheme",
      title: "Стиль оформления блоков сайта",
      description: "«Новый» — карточки с мягкой заливкой и рамками. «Старый» — чистый классический вид без заливки карточек.",
      type: "string",
      group: "design",
      initialValue: "modern",
      options: {
        layout: "radio",
        list: [
          { title: "Новый стиль (карточки с заливкой и акцентами)", value: "modern" },
          { title: "Старый стиль (воздушный, без заливки карточек)", value: "classic" },
        ],
      },
    }),
    defineField({
      name: "showEyebrowBadges",
      title: "Показывать теги-бейджи над заголовками (например «SMART SCRIPTOLOG · B2B»)",
      type: "boolean",
      group: "design",
      initialValue: true,
    }),
    defineField({
      name: "naturalHeadingSizes",
      title: "Современные (крупные) размеры заголовков",
      description: "Если выключить — используются классические старые размеры заголовков (H1/H2: 30px, H3: 22px).",
      type: "boolean",
      group: "design",
      initialValue: true,
    }),
    defineField({
      name: "heroFocusMode",
      title: "Центрировать внимание на первом блоке главной (Hero)",
      description: "Добавляет увеличенные вертикальные отступы первому экрану (как в классическом варианте).",
      type: "boolean",
      group: "design",
      initialValue: false,
    }),
    defineField({
      name: "hideHeroImageOnMobile",
      title: "Скрывать фото в первом блоке (Hero) на телефоне",
      type: "boolean",
      group: "design",
      initialValue: false,
    }),
    defineField({
      name: "classicAccentLines",
      title: "Зелёные акцентные линии слева (в старом стиле)",
      description: "Включает/отключает зелёные вертикальные полосы слева у карточек статистики и услуг в классическом стиле.",
      type: "boolean",
      group: "design",
      initialValue: false,
    }),
    defineField({
      name: "wayLayout",
      title: "Вид блока «Шлях клієнта»",
      type: "string",
      group: "design",
      initialValue: "cards",
      options: {
        layout: "radio",
        list: [
          { title: "Новый вид (сетка карточек 3×3)", value: "cards" },
          { title: "Старый вид (змейка со стрелками 1→2→3↓6←5←4↓7→8→9)", value: "snake" },
        ],
      },
    }),
    defineField({
      name: "backgroundMode",
      title: "Интерактивный фон за мышью",
      type: "string",
      group: "design",
      initialValue: "network",
      options: {
        layout: "radio",
        list: [
          { title: "Графовая паутина (узлы и линии)", value: "network" },
          { title: "Интерактивная сетка", value: "grid" },
          { title: "Выключено", value: "off" },
        ],
      },
    }),
    defineField({
      name: "backgroundGlow",
      title: "Свечение под курсором мыши",
      description: "Отдельный переключатель мягкого зелёного свечения вокруг курсора.",
      type: "boolean",
      group: "design",
      initialValue: true,
    }),
    defineField({
      name: "backgroundScrollsWithPage",
      title: "Листать задний фон вместе со страницей",
      description: "Сетка или графовая паутина плавно прокручиваются вместе со скроллом, подгружая новые участки снизу.",
      type: "boolean",
      group: "design",
      initialValue: false,
    }),

    // 4 New Service Blocks
    defineField({
      name: "showServiceAiChatbots",
      title: "Блок: AI Чат-Бот & ШІ Агенти",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),
    defineField({
      name: "showServiceAiAnalytics",
      title: "Блок: AI Транскрибація + ШІ Мовна Аналітика",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),
    defineField({
      name: "showServiceLms",
      title: "Блок: Система Адаптації та База Знань | LMS",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),
    defineField({
      name: "showServiceTraining",
      title: "Блок: Навчання для Підвищення Ефективності",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),

    // Conversion / Competitor Improvement Blocks
    defineField({
      name: "showHeaderCta",
      title: "Кнопка «Безкоштовний аудит» в шапке сайта",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showClientLogos",
      title: "Полоса брендов/клиентов под Hero",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showCaseStudies",
      title: "Блок кейсов «До / После»",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showRoiCalculator",
      title: "Калькулятор потенциала продаж (ROI)",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showFaq",
      title: "Блок частых вопросов (FAQ)",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "floatingContactMode",
      title: "Плавающая кнопка связи (внизу справа)",
      type: "string",
      group: "experiments",
      initialValue: "multichat",
      options: {
        layout: "radio",
        list: [
          { title: "Мульти-меню (Telegram + WhatsApp + Viber)", value: "multichat" },
          { title: "Только Telegram (одна кнопка)", value: "telegram" },
          { title: "Выключено", value: "off" },
        ],
      },
    }),
    defineField({
      name: "floatingContactCompact",
      title: "Плавающая кнопка связи: только иконка без текста",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "enablePublicReviewForm",
      title: "Показывать кнопку «Оставить отзыв» прямо в блоке отзывов",
      description: "Отдельная скрытая страница /reviews/leave для отправки клиентам работает всегда независимо от этого тумблера.",
      type: "boolean",
      group: "experiments",
      initialValue: false,
    }),

    // Optional top announcement bar
    defineField({
      name: "announcementText",
      title: "Верхний баннер-уведомление (оставьте пустым, чтобы скрыть)",
      type: "object",
      group: "banner",
      fields: [
        defineField({ name: "uk", title: "Українська", type: "string" }),
        defineField({ name: "ru", title: "Русский", type: "string" }),
        defineField({ name: "en", title: "English", type: "string" }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Управление сайтом и фичами (Real-Time)" };
    },
  },
});

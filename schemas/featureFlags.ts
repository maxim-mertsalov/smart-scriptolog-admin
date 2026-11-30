import { defineType, defineField } from "sanity";

export const featureFlags = defineType({
  name: "featureFlags",
  title: "Управление фичами (Real-Time)",
  type: "document",
  groups: [
    { name: "background", title: "Фон и эффекты", default: true },
    { name: "services", title: "Новые блоки услуг" },
    { name: "experiments", title: "Конверсионные блоки" },
    { name: "banner", title: "Объявление" },
  ],
  fields: [
    defineField({
      name: "backgroundMode",
      title: "Интерактивный фон за мышью",
      description: "Изменение применяется на сайте за 1–2 секунды после нажатия Publish.",
      type: "string",
      group: "background",
      initialValue: "network",
      options: {
        layout: "radio",
        list: [
          { title: "Графовая паутина (узлы и линии)", value: "network" },
          { title: "Интерактивная сетка с подсветкой", value: "grid" },
          { title: "Выключено (чистый тёмный фон)", value: "off" },
        ],
      },
    }),

    // 4 New Service Blocks
    defineField({
      name: "showServiceAiChatbots",
      title: "Показывать блок: AI Чат-Бот & ШІ Агенти",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),
    defineField({
      name: "showServiceAiAnalytics",
      title: "Показывать блок: AI Транскрибація + ШІ Мовна Аналітика",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),
    defineField({
      name: "showServiceLms",
      title: "Показывать блок: Система Адаптації та База Знань | LMS",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),
    defineField({
      name: "showServiceTraining",
      title: "Показывать блок: Навчання для Підвищення Ефективності",
      type: "boolean",
      group: "services",
      initialValue: true,
    }),

    // Conversion / Competitor Improvement Blocks
    defineField({
      name: "showHeaderCta",
      title: "Показывать кнопку CTA в шапке сайта",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showClientLogos",
      title: "Показывать полосу логотипов/названий клиентов под Hero",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showCaseStudies",
      title: "Показывать блок кейсов «До / После»",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showRoiCalculator",
      title: "Показывать калькулятор потенциала продаж (ROI)",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showFaq",
      title: "Показывать блок частых вопросов (FAQ)",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "showFloatingTelegram",
      title: "Показывать плавающую кнопку Telegram внизу справа",
      type: "boolean",
      group: "experiments",
      initialValue: true,
    }),
    defineField({
      name: "enablePublicReviewForm",
      title: "Разрешить клиентам отправлять отзывы через форму на сайте",
      type: "boolean",
      group: "experiments",
      initialValue: true,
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
      return { title: "Управление фичами сайта (Real-Time)" };
    },
  },
});

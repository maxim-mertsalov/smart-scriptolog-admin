import { defineType, defineField } from "sanity";

const localizedString = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "uk", title: "UK", type: "string" }),
      defineField({ name: "ru", title: "RU", type: "string" }),
      defineField({ name: "en", title: "EN", type: "string" }),
    ],
  });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Настройки сайта, цены и статистика",
  type: "document",
  groups: [
    { name: "contacts", title: "Контакты и видео", default: true },
    { name: "portfolio", title: "Статистика Романа" },
    { name: "pricing", title: "Тарифы скриптов" },
    { name: "newServices", title: "Цены и ссылки новых блоков" },
  ],
  fields: [
    defineField({
      name: "youtubeVideoId",
      title: "YouTube ID видео-знакомства",
      type: "string",
      group: "contacts",
      initialValue: "F3oHJeOoppI",
    }),
    defineField({
      name: "phoneDisplay",
      title: "Телефон (отображение)",
      type: "string",
      group: "contacts",
      initialValue: "+38 (096) 280 96 56",
    }),
    defineField({
      name: "phoneHref",
      title: "Телефон (ссылка tel:)",
      type: "string",
      group: "contacts",
      initialValue: "tel:+380962809656",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "contacts",
      initialValue: "smartscriptolog@gmail.com",
    }),

    // Portfolio Metrics
    defineField({
      name: "portfolioMetrics",
      title: "6 показателей статистики (Портфолио)",
      type: "array",
      group: "portfolio",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "id", title: "ID", type: "string" }),
            localizedString("prefix", "Текст до числа"),
            defineField({ name: "value", title: "Число", type: "number" }),
            localizedString("suffix", "Текст после числа"),
            defineField({
              name: "icon",
              title: "Иконка (путь из /portfolio/i1..6.svg)",
              type: "string",
              initialValue: "/portfolio/i1.svg",
            }),
          ],
        },
      ],
    }),

    // Core Pricing Plans
    defineField({
      name: "pricingPlans",
      title: "Тарифные пакеты (Standard / Premium / VIP)",
      type: "array",
      group: "pricing",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "id", title: "ID (standard / premium / vip)", type: "string" }),
            defineField({ name: "name", title: "Название тарифа", type: "string" }),
            defineField({ name: "isPopular", title: "Бейдж «Лучший выбор»", type: "boolean", initialValue: false }),
            defineField({ name: "oldPrice", title: "Старая цена (зачёркнутая)", type: "number" }),
            defineField({ name: "price", title: "Текущая цена", type: "number" }),
            defineField({ name: "currency", title: "Валюта", type: "string", initialValue: "$" }),
            localizedString("description", "Описание формата"),
            defineField({
              name: "includedCount",
              title: "Сколько первых пунктов включено в тариф",
              type: "number",
              initialValue: 5,
            }),
            defineField({
              name: "features",
              title: "Список пунктов тарифа (UK / RU / EN)",
              type: "object",
              fields: [
                defineField({ name: "uk", title: "UK", type: "array", of: [{ type: "string" }] }),
                defineField({ name: "ru", title: "RU", type: "array", of: [{ type: "string" }] }),
                defineField({ name: "en", title: "EN", type: "array", of: [{ type: "string" }] }),
              ],
            }),
          ],
        },
      ],
    }),

    // New 4 Service Blocks Prices + 6 Demo Links
    defineField({
      name: "servicePrices",
      title: "Цены и ссылки для 4 новых блоков услуг",
      type: "object",
      group: "newServices",
      fields: [
        defineField({ name: "aiChatbotStandard", title: "AI Чат-бот СТАНДАРТ", type: "string", initialValue: "600$" }),
        defineField({ name: "aiChatbotProfi", title: "AI Чат-бот PROFI", type: "string", initialValue: "800$" }),
        defineField({ name: "trainingConsultationHour", title: "Консультация + аудит (час)", type: "string", initialValue: "60$" }),
        defineField({ name: "trainingOnline4h", title: "Обучение 4 ч / онлайн", type: "string", initialValue: "240$" }),
        defineField({ name: "trainingOffline4h", title: "Обучение 4 ч / офлайн", type: "string", initialValue: "300$" }),
        defineField({ name: "trainingOnline8h", title: "Обучение 8 ч / онлайн", type: "string", initialValue: "480$" }),
        defineField({ name: "trainingOffline8h", title: "Обучение 8 ч / офлайн", type: "string", initialValue: "600$" }),
        defineField({
          name: "demoLinks",
          title: "Ссылки на демо и презентации (оставьте пустым для авто-заглушки)",
          type: "object",
          fields: [
            defineField({ name: "aiChatbotDemo", title: "Видео-обзор демо ШІ чат-бота", type: "url" }),
            defineField({ name: "trainingTopics", title: "Темы тренингов (ссылка)", type: "url" }),
            defineField({ name: "aiSmartScripts", title: "Smart-скрипти на основі ШІ (ссылка)", type: "url" }),
            defineField({ name: "aiTranscription", title: "AI-транскрибація та мовна аналітика (ссылка)", type: "url" }),
            defineField({ name: "aiTrainer", title: "AI-тренер (ссылка)", type: "url" }),
            defineField({ name: "aiDeepAnalysis", title: "Глибокий аналіз розмов (ссылка)", type: "url" }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Настройки сайта, цены и статистика" };
    },
  },
});

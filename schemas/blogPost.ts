import { defineType, defineField } from "sanity";

const richTextOf = [
  {
    type: "block",
    styles: [
      { title: "Обычный текст", value: "normal" },
      { title: "Заголовок раздела (H2)", value: "h2" },
      { title: "Подзаголовок (H3)", value: "h3" },
      { title: "Цитата", value: "blockquote" },
    ],
    lists: [
      { title: "Маркированный список", value: "bullet" },
      { title: "Нумерованный список", value: "number" },
    ],
  },
  {
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Описание картинки (SEO Alt)",
        type: "string",
      }),
    ],
  },
];

export const blogPost = defineType({
  name: "blogPost",
  title: "Статья блога",
  type: "document",
  groups: [
    { name: "uk", title: "🇺🇦 Українська", default: true },
    { name: "ru", title: "🇷🇺 Русский" },
    { name: "en", title: "🇬🇧 English" },
    { name: "meta", title: "⚙️ Настройки и обложка" },
  ],
  fieldsets: [
    { name: "seoUk", title: "SEO (опционально)", options: { collapsible: true, collapsed: true } },
    { name: "seoRu", title: "SEO (опционально)", options: { collapsible: true, collapsed: true } },
    { name: "seoEn", title: "SEO (optional)", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    // --- UK TAB ---
    defineField({
      name: "publishedUk",
      title: "Опубликовать украинскую версию на сайте",
      type: "boolean",
      group: "uk",
      initialValue: true,
    }),
    defineField({
      name: "titleUk",
      title: "Заголовок статьи (UK)",
      type: "string",
      group: "uk",
    }),
    defineField({
      name: "categoryUk",
      title: "Категория (UK)",
      type: "string",
      group: "uk",
      initialValue: "ШІ та автоматизація",
    }),
    defineField({
      name: "excerptUk",
      title: "Краткий анонс для карточки (UK)",
      type: "text",
      rows: 2,
      group: "uk",
    }),
    defineField({
      name: "bodyUk",
      title: "Текст статьи (UK)",
      type: "array",
      of: richTextOf,
      group: "uk",
    }),
    defineField({
      name: "metaTitleUk",
      title: "SEO Title (UK)",
      type: "string",
      group: "uk",
      fieldset: "seoUk",
    }),
    defineField({
      name: "metaDescriptionUk",
      title: "SEO Description (UK, до 158 символов)",
      type: "text",
      rows: 2,
      group: "uk",
      fieldset: "seoUk",
    }),

    // --- RU TAB ---
    defineField({
      name: "publishedRu",
      title: "Опубликовать русскую версию на сайте",
      type: "boolean",
      group: "ru",
      initialValue: false,
    }),
    defineField({
      name: "titleRu",
      title: "Заголовок статьи (RU)",
      type: "string",
      group: "ru",
    }),
    defineField({
      name: "categoryRu",
      title: "Категория (RU)",
      type: "string",
      group: "ru",
      initialValue: "ИИ и автоматизация",
    }),
    defineField({
      name: "excerptRu",
      title: "Краткий анонс для карточки (RU)",
      type: "text",
      rows: 2,
      group: "ru",
    }),
    defineField({
      name: "bodyRu",
      title: "Текст статьи (RU)",
      type: "array",
      of: richTextOf,
      group: "ru",
    }),
    defineField({
      name: "metaTitleRu",
      title: "SEO Title (RU)",
      type: "string",
      group: "ru",
      fieldset: "seoRu",
    }),
    defineField({
      name: "metaDescriptionRu",
      title: "SEO Description (RU, до 158 символов)",
      type: "text",
      rows: 2,
      group: "ru",
      fieldset: "seoRu",
    }),

    // --- EN TAB ---
    defineField({
      name: "publishedEn",
      title: "Publish English version",
      type: "boolean",
      group: "en",
      initialValue: false,
    }),
    defineField({
      name: "titleEn",
      title: "Article Title (EN)",
      type: "string",
      group: "en",
    }),
    defineField({
      name: "categoryEn",
      title: "Category (EN)",
      type: "string",
      group: "en",
      initialValue: "AI & Automation",
    }),
    defineField({
      name: "excerptEn",
      title: "Card Excerpt (EN)",
      type: "text",
      rows: 2,
      group: "en",
    }),
    defineField({
      name: "bodyEn",
      title: "Article Body (EN)",
      type: "array",
      of: richTextOf,
      group: "en",
    }),
    defineField({
      name: "metaTitleEn",
      title: "SEO Title (EN)",
      type: "string",
      group: "en",
      fieldset: "seoEn",
    }),
    defineField({
      name: "metaDescriptionEn",
      title: "SEO Description (EN, max 158 chars)",
      type: "text",
      rows: 2,
      group: "en",
      fieldset: "seoEn",
    }),

    // --- META & COVER TAB ---
    defineField({
      name: "slug",
      title: "ЧПУ-ссылка (slug)",
      description: "Например: ai-movna-analityka-dlia-prodazhiv (нажмите Generate для автогенерации)",
      type: "slug",
      group: "meta",
      options: {
        source: "titleEn",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Обложка статьи",
      type: "image",
      group: "meta",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "SEO Alt текст", type: "string" }),
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "Дата публикации",
      type: "datetime",
      group: "meta",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "legacyId",
      title: "Старый MongoDB _id (для 301-редиректа со старого сайта)",
      type: "string",
      group: "meta",
    }),
  ],
  preview: {
    select: {
      titleUk: "titleUk",
      titleRu: "titleRu",
      titleEn: "titleEn",
      uk: "publishedUk",
      ru: "publishedRu",
      en: "publishedEn",
      media: "coverImage",
    },
    prepare({ titleUk, titleRu, titleEn, uk, ru, en, media }) {
      const langs = [uk && "UK", ru && "RU", en && "EN"].filter(Boolean).join(", ") || "Черновик";
      return {
        title: titleUk || titleRu || titleEn || "Новая статья",
        subtitle: `Опубликовано: ${langs}`,
        media,
      };
    },
  },
});

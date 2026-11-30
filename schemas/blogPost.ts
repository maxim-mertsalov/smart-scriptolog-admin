import { defineType, defineField } from "sanity";

const portableTextField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      {
        type: "block",
        styles: [
          { title: "Обычный текст", value: "normal" },
          { title: "Заголовок H2", value: "h2" },
          { title: "Подзаголовок H3", value: "h3" },
          { title: "Цитата", value: "blockquote" },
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
    ],
  });

export const blogPost = defineType({
  name: "blogPost",
  title: "Статья блога",
  type: "document",
  groups: [
    { name: "meta", title: "Основное и публикация", default: true },
    { name: "uk", title: "Українська (UK)" },
    { name: "ru", title: "Русский (RU)" },
    { name: "en", title: "English (EN)" },
  ],
  fields: [
    defineField({
      name: "slug",
      title: "ЧПУ-ссылка (slug)",
      description: "Например: ai-movna-analityka-dlia-prodazhiv (без пробелов и кириллицы)",
      type: "slug",
      group: "meta",
      options: {
        source: "title.en",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "legacyId",
      title: "Старый MongoDB _id (для автоматического 301-редиректа)",
      description: "Если переносите старую статью со старого сайта — вставьте её _id, чтобы не потерять позиции в Google.",
      type: "string",
      group: "meta",
    }),
    defineField({
      name: "publishedAt",
      title: "Дата публикации",
      type: "datetime",
      group: "meta",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "coverImage",
      title: "Обложка статьи (автоматически оптимизируется через CDN)",
      type: "image",
      group: "meta",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "SEO Alt текст", type: "string" }),
      ],
    }),
    defineField({
      name: "category",
      title: "Категория статьи",
      type: "object",
      group: "meta",
      fields: [
        defineField({ name: "uk", title: "UK", type: "string", initialValue: "ШІ та автоматизація" }),
        defineField({ name: "ru", title: "RU", type: "string", initialValue: "ИИ и автоматизация" }),
        defineField({ name: "en", title: "EN", type: "string", initialValue: "AI & Automation" }),
      ],
    }),

    // Independent per-language publish flags (fixes Google soft-404 / thin-page de-indexing!)
    defineField({
      name: "publishedUk",
      title: "Опубликовать на Українській (UK)",
      type: "boolean",
      group: "meta",
      initialValue: true,
    }),
    defineField({
      name: "publishedRu",
      title: "Опубликовать на Русском (RU)",
      type: "boolean",
      group: "meta",
      initialValue: false,
    }),
    defineField({
      name: "publishedEn",
      title: "Publish in English (EN)",
      type: "boolean",
      group: "meta",
      initialValue: false,
    }),

    // Localized fields
    defineField({
      name: "title",
      title: "Заголовки статьи",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "Заголовок (UK)", type: "string", group: "uk" }),
        defineField({ name: "ru", title: "Заголовок (RU)", type: "string", group: "ru" }),
        defineField({ name: "en", title: "Title (EN)", type: "string", group: "en" }),
      ],
    }),
    defineField({
      name: "excerpt",
      title: "Краткое описание (анонс)",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "Анонс (UK)", type: "text", rows: 3 }),
        defineField({ name: "ru", title: "Анонс (RU)", type: "text", rows: 3 }),
        defineField({ name: "en", title: "Excerpt (EN)", type: "text", rows: 3 }),
      ],
    }),
    defineField({
      name: "metaTitle",
      title: "SEO Meta Title (опционально)",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "Meta Title (UK)", type: "string" }),
        defineField({ name: "ru", title: "Meta Title (RU)", type: "string" }),
        defineField({ name: "en", title: "Meta Title (EN)", type: "string" }),
      ],
    }),
    defineField({
      name: "metaDescription",
      title: "SEO Meta Description (до 158 символов)",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "Meta Description (UK)", type: "text", rows: 2 }),
        defineField({ name: "ru", title: "Meta Description (RU)", type: "text", rows: 2 }),
        defineField({ name: "en", title: "Meta Description (EN)", type: "text", rows: 2 }),
      ],
    }),
    defineField({
      name: "body",
      title: "Контент статьи (UK / RU / EN)",
      type: "object",
      fields: [
        portableTextField("uk", "Текст статьи (UK)"),
        portableTextField("ru", "Текст статьи (RU)"),
        portableTextField("en", "Article Body (EN)"),
      ],
    }),
  ],
  preview: {
    select: {
      titleUk: "title.uk",
      titleRu: "title.ru",
      titleEn: "title.en",
      uk: "publishedUk",
      ru: "publishedRu",
      en: "publishedEn",
      media: "coverImage",
    },
    prepare({ titleUk, titleRu, titleEn, uk, ru, en, media }) {
      const langs = [uk && "UK", ru && "RU", en && "EN"].filter(Boolean).join(", ") || "Черновик";
      return {
        title: titleUk || titleRu || titleEn || "Без названия",
        subtitle: `Опубликовано: ${langs}`,
        media,
      };
    },
  },
});

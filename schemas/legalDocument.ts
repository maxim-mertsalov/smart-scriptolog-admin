import { defineType, defineField } from "sanity";

const legalRichText = [
  {
    type: "block",
    styles: [
      { title: "Обычный абзац", value: "normal" },
      { title: "Заголовок пункта (H2)", value: "h2" },
      { title: "Подзаголовок (H3)", value: "h3" },
    ],
    lists: [
      { title: "Маркированный список", value: "bullet" },
      { title: "Нумерованный список", value: "number" },
    ],
  },
];

export const legalDocument = defineType({
  name: "legalDocument",
  title: "Юридический документ",
  type: "document",
  groups: [
    { name: "uk", title: "🇺🇦 Українська", default: true },
    { name: "ru", title: "🇷🇺 Русский" },
    { name: "en", title: "🇬🇧 English" },
    { name: "meta", title: "⚙️ Служебное" },
  ],
  fields: [
    // UK
    defineField({ name: "titleUk", title: "Заголовок (UK)", type: "string", group: "uk" }),
    defineField({ name: "subtitleUk", title: "Краткое вступление (UK)", type: "text", rows: 2, group: "uk" }),
    defineField({
      name: "contentUk",
      title: "Полный текст документа (UK) — пишите как в Google Docs",
      type: "array",
      of: legalRichText,
      group: "uk",
    }),

    // RU
    defineField({ name: "titleRu", title: "Заголовок (RU)", type: "string", group: "ru" }),
    defineField({ name: "subtitleRu", title: "Краткое вступление (RU)", type: "text", rows: 2, group: "ru" }),
    defineField({
      name: "contentRu",
      title: "Полный текст документа (RU) — пишите как в Google Docs",
      type: "array",
      of: legalRichText,
      group: "ru",
    }),

    // EN
    defineField({ name: "titleEn", title: "Title (EN)", type: "string", group: "en" }),
    defineField({ name: "subtitleEn", title: "Intro Subtitle (EN)", type: "text", rows: 2, group: "en" }),
    defineField({
      name: "contentEn",
      title: "Full Document Body (EN)",
      type: "array",
      of: legalRichText,
      group: "en",
    }),

    // Meta
    defineField({
      name: "docType",
      title: "Тип документа",
      type: "string",
      group: "meta",
      readOnly: true,
      options: {
        list: [
          { title: "Политика конфиденциальности", value: "privacy" },
          { title: "Договор публичной оферты", value: "terms" },
        ],
      },
    }),
    defineField({
      name: "updatedAt",
      title: "Дата последнего обновления",
      type: "date",
      group: "meta",
    }),
  ],
  preview: {
    select: { titleUk: "titleUk", docType: "docType" },
    prepare({ titleUk, docType }) {
      return { title: titleUk || docType || "Документ", subtitle: docType };
    },
  },
});

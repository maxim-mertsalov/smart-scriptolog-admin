import { defineType, defineField } from "sanity";

export const legalDocument = defineType({
  name: "legalDocument",
  title: "Юридический документ (Политика / Оферта)",
  type: "document",
  fields: [
    defineField({
      name: "docType",
      title: "Тип документа",
      type: "string",
      options: {
        list: [
          { title: "Политика конфиденциальности (privacy)", value: "privacy" },
          { title: "Договор публичной оферты (terms)", value: "terms" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "updatedAt",
      title: "Дата обновления",
      type: "date",
    }),
    defineField({
      name: "title",
      title: "Заголовок (UK / RU / EN)",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "UK", type: "string" }),
        defineField({ name: "ru", title: "RU", type: "string" }),
        defineField({ name: "en", title: "EN", type: "string" }),
      ],
    }),
    defineField({
      name: "subtitle",
      title: "Вступительный текст (UK / RU / EN)",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "UK", type: "text", rows: 3 }),
        defineField({ name: "ru", title: "RU", type: "text", rows: 3 }),
        defineField({ name: "en", title: "EN", type: "text", rows: 3 }),
      ],
    }),
    defineField({
      name: "sections",
      title: "Разделы документа",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "heading",
              title: "Заголовок раздела",
              type: "object",
              fields: [
                defineField({ name: "uk", title: "UK", type: "string" }),
                defineField({ name: "ru", title: "RU", type: "string" }),
                defineField({ name: "en", title: "EN", type: "string" }),
              ],
            }),
            defineField({
              name: "paragraphs",
              title: "Абзацы",
              type: "object",
              fields: [
                defineField({ name: "uk", title: "UK", type: "array", of: [{ type: "text" }] }),
                defineField({ name: "ru", title: "RU", type: "array", of: [{ type: "text" }] }),
                defineField({ name: "en", title: "EN", type: "array", of: [{ type: "text" }] }),
              ],
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: "title.uk", docType: "docType" },
    prepare({ title, docType }) {
      return { title: title || docType || "Документ", subtitle: docType };
    },
  },
});

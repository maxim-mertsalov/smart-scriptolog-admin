import { defineType, defineField } from "sanity";

export const review = defineType({
  name: "review",
  title: "Отзыв клиента",
  type: "document",
  groups: [
    { name: "main", title: "⭐ Основное", default: true },
    { name: "text", title: "💬 Текст отзыва" },
    { name: "images", title: "🖼 Скрины и письма" },
  ],
  fields: [
    defineField({
      name: "status",
      title: "Статус модерации",
      type: "string",
      group: "main",
      initialValue: "approved",
      options: {
        layout: "radio",
        list: [
          { title: "✅ Одобрен", value: "approved" },
          { title: "🕒 На модерации", value: "pending" },
          { title: "❌ Отклонён", value: "rejected" },
        ],
      },
    }),
    defineField({
      name: "isVisible",
      title: "Показывать отзыв на сайте (выключите, чтобы полностью скрыть)",
      type: "boolean",
      group: "main",
      initialValue: true,
    }),
    defineField({
      name: "showOnHome",
      title: "Закрепить на главной странице",
      type: "boolean",
      group: "main",
      initialValue: false,
    }),
    defineField({
      name: "format",
      title: "Формат отзыва",
      type: "string",
      group: "main",
      initialValue: "hybrid",
      options: {
        layout: "radio",
        list: [
          { title: "Старый формат (Скрины / Письма)", value: "gallery" },
          { title: "Новый формат (Текстовый со звёздами)", value: "text" },
          { title: "Гибридный (Текст + Скрины)", value: "hybrid" },
        ],
      },
    }),
    defineField({
      name: "authorName",
      title: "Имя клиента или название компании *",
      type: "string",
      group: "main",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "company",
      title: "Компания / Ниша",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "role",
      title: "Должность",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "serviceTag",
      title: "Услуга (бейдж)",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "rating",
      title: "Оценка (1–5 звёзд)",
      type: "number",
      group: "main",
      initialValue: 5,
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: "orderRank",
      title: "Порядок сортировки (меньше = выше)",
      type: "number",
      group: "main",
      initialValue: 100,
    }),
    defineField({
      name: "contactEmail",
      title: "Email клиента (приватно, НЕ виден на сайте)",
      type: "string",
      group: "main",
    }),

    // Text tab
    defineField({
      name: "resultBadge",
      title: "Результат в цифрах (например «+24% конверсия»)",
      type: "object",
      group: "text",
      fields: [
        defineField({ name: "uk", title: "Українська", type: "string" }),
        defineField({ name: "ru", title: "Русский", type: "string" }),
        defineField({ name: "en", title: "English", type: "string" }),
      ],
    }),
    defineField({
      name: "text",
      title: "Текст отзыва",
      type: "object",
      group: "text",
      fields: [
        defineField({ name: "uk", title: "Українська", type: "text", rows: 4 }),
        defineField({ name: "ru", title: "Русский", type: "text", rows: 4 }),
        defineField({ name: "en", title: "English", type: "text", rows: 4 }),
      ],
    }),

    // Images tab
    defineField({
      name: "images",
      title: "Скриншоты / благодарственные письма (можно скрывать отдельные фото)",
      type: "array",
      group: "images",
      of: [
        {
          type: "object",
          name: "reviewImage",
          title: "Изображение отзыва",
          fields: [
            defineField({
              name: "image",
              title: "Файл изображения",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "isHidden",
              title: "Скрыть именно это изображение на сайте",
              type: "boolean",
              initialValue: false,
            }),
            defineField({
              name: "alt",
              title: "Описание / подпись",
              type: "string",
            }),
            defineField({
              name: "caption",
              title: "Локализованная подпись (опционально)",
              type: "object",
              fields: [
                defineField({ name: "uk", title: "UK", type: "string" }),
                defineField({ name: "ru", title: "RU", type: "string" }),
                defineField({ name: "en", title: "EN", type: "string" }),
              ],
            }),
          ],
          preview: {
            select: {
              title: "alt",
              isHidden: "isHidden",
              media: "image",
            },
            prepare({ title, isHidden, media }) {
              return {
                title: title || "Скриншот отзыва",
                subtitle: isHidden ? "🚫 Скрыто на сайте" : "✅ Видно на сайте",
                media,
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "authorName",
      status: "status",
      isVisible: "isVisible",
      rating: "rating",
      format: "format",
    },
    prepare({ title, status, isVisible, rating, format }) {
      const visibility = !isVisible ? "🚫 Скрыт" : status === "pending" ? "🕒 Модерация" : "✅ Виден";
      return {
        title: title || "Без имени",
        subtitle: `${visibility} · ${format || "hybrid"} · ${"⭐".repeat(rating || 5)}`,
      };
    },
  },
});

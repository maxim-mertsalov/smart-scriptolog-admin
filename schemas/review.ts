import { defineType, defineField } from "sanity";

export const review = defineType({
  name: "review",
  title: "Отзыв клиента (Гибридный)",
  type: "document",
  fields: [
    defineField({
      name: "status",
      title: "Статус модерации",
      type: "string",
      initialValue: "approved",
      options: {
        layout: "radio",
        list: [
          { title: "Одобрен", value: "approved" },
          { title: "На модерации", value: "pending" },
          { title: "Отклонён", value: "rejected" },
        ],
      },
    }),
    defineField({
      name: "isVisible",
      title: "Показывать отзыв на сайте (выключите, чтобы полностью скрыть)",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showOnHome",
      title: "Закрепить на главной странице",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "orderRank",
      title: "Порядок сортировки (меньше = выше)",
      type: "number",
      initialValue: 100,
    }),
    defineField({
      name: "format",
      title: "Формат отзыва",
      type: "string",
      initialValue: "hybrid",
      options: {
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
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "company",
      title: "Компания / Ниша",
      type: "string",
    }),
    defineField({
      name: "role",
      title: "Должность",
      type: "string",
    }),
    defineField({
      name: "contactEmail",
      title: "Email клиента (приватно, НЕ показывается на сайте)",
      type: "string",
    }),
    defineField({
      name: "serviceTag",
      title: "Услуга (бейдж)",
      type: "string",
    }),
    defineField({
      name: "rating",
      title: "Оценка (1–5 звёзд)",
      type: "number",
      initialValue: 5,
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: "resultBadge",
      title: "Результат в цифрах (например «+24% конверсия»)",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "UK", type: "string" }),
        defineField({ name: "ru", title: "RU", type: "string" }),
        defineField({ name: "en", title: "EN", type: "string" }),
      ],
    }),
    defineField({
      name: "text",
      title: "Текст отзыва (новый формат)",
      type: "object",
      fields: [
        defineField({ name: "uk", title: "Українська", type: "text", rows: 4 }),
        defineField({ name: "ru", title: "Русский", type: "text", rows: 4 }),
        defineField({ name: "en", title: "English", type: "text", rows: 4 }),
      ],
    }),
    defineField({
      name: "images",
      title: "Галерея скриншотов / благодарственных писем (можно скрывать отдельные фото!)",
      type: "array",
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
              title: "Alt описание",
              type: "string",
            }),
            defineField({
              name: "caption",
              title: "Подпись к картинке (UK / RU / EN)",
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

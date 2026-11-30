import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

const SINGLETON_TYPES = new Set(["featureFlags", "siteSettings"]);

const deskStructure = (S: StructureBuilder) =>
  S.list()
    .title("Smart Scriptolog — Админ-панель")
    .items([
      S.listItem()
        .title("🎛 Управление фичами (Real-Time)")
        .id("featureFlags")
        .child(
          S.document()
            .schemaType("featureFlags")
            .documentId("featureFlags")
            .title("Управление разделами и фичами сайта")
        ),
      S.listItem()
        .title("⚙️ Настройки, цены и статистика")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Настройки сайта, цены и метрики")
        ),
      S.divider(),
      S.listItem()
        .title("📝 Статьи блога")
        .schemaType("blogPost")
        .child(S.documentTypeList("blogPost").title("Все статьи блога")),
      S.divider(),
      S.listItem()
        .title("🕒 Отзывы на модерации")
        .schemaType("review")
        .child(
          S.documentList()
            .title("Новые отзывы (ожидают проверки)")
            .filter('_type == "review" && status == "pending"')
        ),
      S.listItem()
        .title("⭐ Все отзывы клиентов")
        .schemaType("review")
        .child(S.documentTypeList("review").title("Все отзывы (старый и новый формат)")),
      S.divider(),
      S.listItem()
        .title("📄 Политика и Оферта")
        .schemaType("legalDocument")
        .child(S.documentTypeList("legalDocument").title("Юридические документы")),
    ]);

export default defineConfig({
  name: "smart-scriptolog-admin",
  title: "Smart Scriptolog Studio",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "replace-with-project-id",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [structureTool({ structure: deskStructure }), visionTool()],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
});

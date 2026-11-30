import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

const SINGLETON_TYPES = new Set(["featureFlags", "siteSettings", "legalDocument"]);

const deskStructure = (S: StructureBuilder) =>
  S.list()
    .title("Smart Scriptolog")
    .items([
      S.listItem()
        .title("🎛 Управление сайтом и фичами")
        .id("featureFlags")
        .child(
          S.document()
            .schemaType("featureFlags")
            .documentId("featureFlags")
            .title("Управление внешним видом и блоками (Real-Time)")
        ),
      S.listItem()
        .title("⚙️ Цены, статистика и контакты")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Настройки сайта, цены и статистика")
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
        .child(S.documentTypeList("review").title("Отзывы клиентов")),
      S.divider(),
      S.listItem()
        .title("🔒 Политика конфиденциальности")
        .id("legal-privacy")
        .child(
          S.document()
            .schemaType("legalDocument")
            .documentId("legal-privacy")
            .title("Политика конфиденциальности")
        ),
      S.listItem()
        .title("📜 Договор публичной оферты")
        .id("legal-terms")
        .child(
          S.document()
            .schemaType("legalDocument")
            .documentId("legal-terms")
            .title("Договор публичной оферты")
        ),
    ]);

export default defineConfig({
  name: "smart-scriptolog-admin",
  title: "Smart Scriptolog Studio",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "replace-with-project-id",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [
    structureTool({ structure: deskStructure }),
    visionTool({ defaultApiVersion: "2025-02-19" }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
});

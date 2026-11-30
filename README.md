# Smart Scriptolog — Admin Panel (`admin`)

Dedicated **Sanity Studio** tailored exclusively for Roman Slepintsev (`Smart Scriptolog`).

## Managed Sections
1. **Управление фичами (Feature Flags):** Live real-time ON/OFF toggles for interactive background mode, the 4 new service blocks, and experimental conversion blocks (updates the live site in ~1–2s via `/api/revalidate` webhook).
2. **Настройки сайта:** Portfolio metrics, contact info, video demo ID, global SEO defaults.
3. **Услуги и тарифы:** Core script packages + the 4 new service blocks (AI Chatbots, AI Speech Analytics, LMS/Adaptation, Training) across `uk`/`ru`/`en`.
4. **Блог:** Multilingual articles with readable slugs, per-language publish switches, CDN banner images, Portable Text (XSS-safe), and legacy `_id` redirect mapping.
5. **Отзывы (Гибридный формат):** Supports legacy image/screenshot galleries (with per-image `isHidden` toggle!) AND new structured text reviews with star ratings, plus moderation status & full review hide switch.
6. **Юридические документы:** Privacy Policy and Terms of Service (`uk`/`ru`/`en`).

## Local Development
```bash
cp .env.example .env.local
npm install
npm run dev
```

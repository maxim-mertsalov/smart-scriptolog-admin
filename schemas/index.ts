import { featureFlags } from "./featureFlags";
import { siteSettings } from "./siteSettings";
import { blogPost } from "./blogPost";
import { review } from "./review";
import { legalDocument } from "./legalDocument";

export const schemaTypes = [
  featureFlags,
  siteSettings,
  blogPost,
  review,
  legalDocument,
];

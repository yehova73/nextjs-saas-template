export const appName =
  process.env.NEXT_PUBLIC_APP_NAME?.trim() ||
  process.env.APP_NAME?.trim() ||
  "Micro SaaS";

export const appDescription =
  process.env.NEXT_PUBLIC_APP_DESCRIPTION?.trim() ||
  "A focused workspace for your product.";

export const appTagline =
  process.env.NEXT_PUBLIC_APP_TAGLINE?.trim() || "Your product, in focus.";

export const supportEmail =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
  process.env.SUPPORT_EMAIL?.trim() ||
  "support@example.com";

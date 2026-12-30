import { appName, supportEmail } from "@/lib/site-config";

export { appName, supportEmail };

export const appUrl = (
  process.env.NEXTAUTH_URL?.trim() || "http://localhost:3000"
).replace(/\/+$/, "");

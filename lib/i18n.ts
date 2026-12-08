// تنظیمات زبان: زبان‌های پشتیبانی‌شده، بررسی اعتبار زبان و تعیین جهت صفحه (فارسی راست‌به‌چپ)
export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "fa" ? "rtl" : "ltr");

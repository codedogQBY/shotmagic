"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const next = locale === "en" ? "zh" : "en";
    router.replace(pathname, { locale: next });
  };

  return (
    <button
      onClick={toggleLocale}
      className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-white transition-colors"
      title={locale === "en" ? "切换到中文" : "Switch to English"}
    >
      <Globe className="h-4 w-4" />
      <span>{locale === "en" ? "中文" : "EN"}</span>
    </button>
  );
}

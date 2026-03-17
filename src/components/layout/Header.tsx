"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Sparkles, Github, ArrowRight } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-50 bg-bg-panel/80 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-[60px]">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-[#A78BFA]" />
          <span className="text-xl font-bold text-white">ShotMagic</span>
        </Link>

        {/* Right: Nav + GitHub + CTA */}
        <div className="flex items-center gap-7">
          <Link
            href="/templates"
            className="text-sm text-text-secondary hover:text-white transition-colors"
          >
            {t("templates")}
          </Link>
          <Link
            href="/export"
            className="text-sm text-text-secondary hover:text-white transition-colors"
          >
            {t("platforms")}
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <LanguageSwitcher />
          <Link
            href="/app"
            className="flex items-center gap-1.5 rounded-lg bg-accent px-[22px] py-[10px] text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
          >
            <span>{t("startFree")}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

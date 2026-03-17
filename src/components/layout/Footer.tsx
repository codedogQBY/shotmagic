"use client";

import { Link } from "@/i18n/navigation";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bg-footer border-t border-[rgba(255,255,255,0.03)]">
      <div className="flex items-center justify-between px-[60px] py-6">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#A78BFA]" />
          <span className="text-sm font-semibold text-[rgba(255,255,255,0.5)]">
            ShotMagic
          </span>
        </div>

        {/* Center: License */}
        <p className="text-xs text-text-muted">
          MIT License &middot; Free &amp; Open Source &middot; Made for indie
          hackers
        </p>

        {/* Right: Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[rgba(255,255,255,0.25)] hover:text-text-secondary transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[rgba(255,255,255,0.25)] hover:text-text-secondary transition-colors"
          >
            Twitter
          </a>
          <a
            href="https://discord.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[rgba(255,255,255,0.25)] hover:text-text-secondary transition-colors"
          >
            Discord
          </a>
        </div>
      </div>
    </footer>
  );
}

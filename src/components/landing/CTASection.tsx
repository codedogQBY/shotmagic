"use client";

import { Sparkles, Github } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function CTASection() {
  return (
    <section className="flex flex-col items-center gap-7 bg-gradient-to-b from-bg-primary to-[#7C3AED20] px-[100px] py-20">
      {/* Title */}
      <h2 className="text-[42px] font-bold text-white text-center">
        Ready to Make Your App Shine?
      </h2>

      {/* Subtitle */}
      <p className="max-w-[600px] text-center text-[17px] text-text-secondary">
        Free, open source, no sign-up. Works in your browser. Your images never
        leave your device.
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-3.5">
        <Link
          href="/app"
          className="flex items-center gap-2 rounded-[10px] bg-accent px-9 py-4 text-base font-semibold text-white shadow-[0_6px_24px_rgba(124,58,237,0.3)] hover:bg-accent-hover transition-colors"
        >
          <Sparkles className="h-[18px] w-[18px]" />
          <span>Start Creating — It&apos;s Free</span>
        </Link>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-[10px] border border-[#FFFFFF18] bg-[#FFFFFF08] px-7 py-4 text-base font-medium text-[#D1D5DB] hover:bg-[#FFFFFF12] transition-colors"
        >
          <Github className="h-[18px] w-[18px]" />
          <span>View on GitHub</span>
        </a>
      </div>
    </section>
  );
}

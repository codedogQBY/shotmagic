"use client";

import {
  Smartphone,
  Rocket,
  Twitter,
  Camera,
  BookOpen,
} from "lucide-react";
import { type ReactNode } from "react";

interface PlatformCardProps {
  icon: ReactNode;
  name: string;
  sizes: string;
}

function PlatformCard({ icon, name, sizes }: PlatformCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-[14px] border border-[#FFFFFF0A] bg-[#FFFFFF06] p-6">
      <div className="flex items-center gap-2.5">
        {icon}
        <span className="text-base font-semibold text-white">{name}</span>
      </div>
      <p className="text-[13px] leading-[1.6] text-text-secondary whitespace-pre-line">
        {sizes}
      </p>
    </div>
  );
}

export default function PlatformCoverage() {
  const platforms: PlatformCardProps[] = [
    {
      icon: <Smartphone className="h-5 w-5 text-[#A78BFA]" />,
      name: "App Store (iOS)",
      sizes: "1320×2868  ·  1290×2796  ·  iPad 2064×2752\nUp to 10 screenshots per device",
    },
    {
      icon: <Smartphone className="h-5 w-5 text-[#34D399]" />,
      name: "Google Play",
      sizes: "1080×1920 Phone  ·  Feature 1024×500\nUp to 8 screenshots",
    },
    {
      icon: <Rocket className="h-5 w-5 text-[#F97316]" />,
      name: "Product Hunt",
      sizes: "1270×760 Gallery  ·  240×240 Logo\n2–8 images recommended",
    },
    {
      icon: <Twitter className="h-5 w-5 text-[#38BDF8]" />,
      name: "Twitter / X",
      sizes: "1200×675 Landscape  ·  1200×628 Card\n1080×1080 Square  ·  1080×1350 Portrait",
    },
    {
      icon: <Camera className="h-5 w-5 text-[#E879F9]" />,
      name: "Instagram",
      sizes: "1080×1350 Feed (4:5)  ·  1080×1080 Square\n1080×1920 Stories/Reels (9:16)",
    },
    {
      icon: <BookOpen className="h-5 w-5 text-[#FB7185]" />,
      name: "Xiaohongshu",
      sizes: "1242×1660 Cover (3:4)  ·  1080×1440\nUp to 9 images per post",
    },
  ];

  return (
    <section className="flex flex-col items-center gap-12 bg-bg-panel px-[100px] py-20">
      {/* Badge */}
      <div className="rounded-full bg-[#06B6D418] px-3.5 py-1.5">
        <span className="text-xs font-bold tracking-[2px] text-[#22D3EE]">
          ALL PLATFORMS COVERED
        </span>
      </div>

      {/* Title */}
      <h2 className="text-[42px] font-bold text-white text-center">
        Design Once, Export Everywhere
      </h2>

      {/* Subtitle */}
      <p className="max-w-[600px] text-center text-[17px] text-text-secondary">
        One design auto-adapts to 12+ platform sizes. No more re-making images
        for every channel.
      </p>

      {/* Grid 2x3 */}
      <div className="w-full max-w-[1100px] flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-4">
          {platforms.slice(0, 3).map((p) => (
            <PlatformCard key={p.name} {...p} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {platforms.slice(3, 6).map((p) => (
            <PlatformCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

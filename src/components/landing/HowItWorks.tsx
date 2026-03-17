"use client";

import { Upload, Layers, SlidersHorizontal, Download } from "lucide-react";
import { type ReactNode } from "react";

interface StepCardProps {
  number: string;
  numberBg: string;
  icon: ReactNode;
  title: string;
  description: string;
}

function StepCard({ number, numberBg, icon, title, description }: StepCardProps) {
  return (
    <div className="flex-1 flex flex-col items-center gap-4 rounded-[14px] border border-[#FFFFFF0A] bg-[#FFFFFF06] p-7">
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-white"
        style={{ backgroundColor: numberBg }}
      >
        {number}
      </div>
      {icon}
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-center text-sm leading-[1.5] text-text-secondary">
        {description}
      </p>
    </div>
  );
}

export default function HowItWorks() {
  const steps: StepCardProps[] = [
    {
      number: "1",
      numberBg: "#7C3AED",
      icon: <Upload className="h-7 w-7 text-[#A78BFA]" />,
      title: "Upload",
      description:
        "Drop screenshots — mobile, desktop, web. Auto-detected.",
    },
    {
      number: "2",
      numberBg: "#06B6D4",
      icon: <Layers className="h-7 w-7 text-[#22D3EE]" />,
      title: "Pick Style",
      description:
        "Choose from 30+ compositions — tilted 3D, split screen, zoom, multi-device...",
    },
    {
      number: "3",
      numberBg: "#F97316",
      icon: <SlidersHorizontal className="h-7 w-7 text-[#FB923C]" />,
      title: "Customize",
      description:
        "Edit text, swap colors, adjust device angle, add zoom details.",
    },
    {
      number: "4",
      numberBg: "#10B981",
      icon: <Download className="h-7 w-7 text-[#34D399]" />,
      title: "Batch Export",
      description:
        "One click exports all platform sizes. ZIP download ready.",
    },
  ];

  return (
    <section className="flex flex-col items-center gap-12 bg-bg-primary px-[100px] py-20">
      {/* Badge */}
      <div className="rounded-full bg-[#F9731618] px-3.5 py-1.5">
        <span className="text-xs font-bold tracking-[2px] text-[#F97316]">
          HOW IT WORKS
        </span>
      </div>

      {/* Title */}
      <h2 className="text-[42px] font-bold text-white text-center">
        Screenshot to Promo in 60 Seconds
      </h2>

      {/* Steps Row */}
      <div className="flex w-full max-w-[1100px] gap-6">
        {steps.map((s) => (
          <StepCard key={s.number} {...s} />
        ))}
      </div>
    </section>
  );
}

"use client";

const comparisonData = [
  {
    feature: "Open Source",
    shotmagic: { text: "✅ MIT License", color: "#10B981" },
    appscreens: { text: "❌ Closed", color: "#EF4444" },
    rotato: { text: "❌ Closed", color: "#EF4444" },
  },
  {
    feature: "Privacy",
    shotmagic: { text: "✅ 100% Local", color: "#10B981" },
    appscreens: { text: "⚠️ Cloud Upload", color: "#F59E0B" },
    rotato: { text: "✅ Local", color: "#10B981" },
  },
  {
    feature: "Price",
    shotmagic: { text: "✅ Free Forever", color: "#10B981" },
    appscreens: { text: "✅ Free", color: "#10B981" },
    rotato: { text: "❌ $49+/yr", color: "#EF4444" },
  },
  {
    feature: "Platforms",
    shotmagic: { text: "✅ 12+ (incl. PH, X)", color: "#10B981" },
    appscreens: { text: "⚠️ App Stores Only", color: "#F59E0B" },
    rotato: { text: "⚠️ Apple Only", color: "#F59E0B" },
  },
  {
    feature: "No Sign-up",
    shotmagic: { text: "✅ Instant Use", color: "#10B981" },
    appscreens: { text: "✅ Instant Use", color: "#10B981" },
    rotato: { text: "❌ Download App", color: "#EF4444" },
  },
];

export default function Comparison() {
  return (
    <section className="flex flex-col items-center gap-12 bg-bg-primary px-[100px] py-20">
      {/* Badge */}
      <div className="rounded-full bg-[#10B98118] px-3.5 py-1.5">
        <span className="text-xs font-bold tracking-[2px] text-[#10B981]">
          WHY SHOTMAGIC
        </span>
      </div>

      {/* Title */}
      <h2 className="text-[42px] font-bold text-white text-center">
        How We Compare
      </h2>

      {/* Subtitle */}
      <p className="text-[17px] text-text-secondary text-center">
        Open source, privacy-first, and built for indie hackers.
      </p>

      {/* Table */}
      <div className="w-full max-w-[900px] rounded-[14px] border border-[#FFFFFF0A] bg-[#FFFFFF06] overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-4 bg-[#FFFFFF08] border-b border-[#FFFFFF0A] px-5 py-3.5">
          <span className="text-[13px] font-bold text-[#FFFFFF60]">
            Feature
          </span>
          <span className="text-[13px] font-bold text-[#A78BFA]">
            ShotMagic
          </span>
          <span className="text-[13px] font-bold text-[#FFFFFF60]">
            AppScreens
          </span>
          <span className="text-[13px] font-bold text-[#FFFFFF60]">
            Rotato
          </span>
        </div>

        {/* Rows */}
        {comparisonData.map((row, i) => (
          <div
            key={row.feature}
            className={`grid grid-cols-4 px-5 py-3 ${
              i < comparisonData.length - 1
                ? "border-b border-[#FFFFFF08]"
                : ""
            }`}
          >
            <span className="text-[13px] font-medium text-white">
              {row.feature}
            </span>
            <span
              className="text-[13px] font-medium"
              style={{ color: row.shotmagic.color }}
            >
              {row.shotmagic.text}
            </span>
            <span
              className="text-[13px]"
              style={{ color: row.appscreens.color }}
            >
              {row.appscreens.text}
            </span>
            <span className="text-[13px]" style={{ color: row.rotato.color }}>
              {row.rotato.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

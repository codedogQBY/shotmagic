"use client";

import { useTranslations } from "next-intl";

interface TemplateSidebarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function TemplateSidebar({
  activeFilter,
  onFilterChange,
}: TemplateSidebarProps) {
  const t = useTranslations("templates");

  const filters = [
    { id: "all", label: t("filterAll") },
    { id: "device", label: t("filterDevice") },
    { id: "marketing", label: t("filterMarketing") },
    { id: "minimal", label: t("filterMinimal") },
  ];

  return (
    <div className="w-56 flex-shrink-0">
      <nav className="space-y-1">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => onFilterChange(f.id)}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${
              activeFilter === f.id
                ? "bg-violet-50 text-violet-700 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

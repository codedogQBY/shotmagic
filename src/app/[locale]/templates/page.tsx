"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import TemplateSidebar from "@/components/templates/TemplateSidebar";
import TemplateGrid from "@/components/templates/TemplateGrid";

export default function TemplatesPage() {
  const t = useTranslations("templates");
  const router = useRouter();
  const [filter, setFilter] = useState("all");

  const handleUseTemplate = (id: string) => {
    router.push(`/app?template=${id}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">{t("pageTitle")}</h1>
        <p className="mt-2 text-lg text-gray-500">{t("pageSubtitle")}</p>
      </div>
      <div className="flex gap-8">
        <TemplateSidebar activeFilter={filter} onFilterChange={setFilter} />
        <div className="flex-1">
          <TemplateGrid filter={filter} onUse={handleUseTemplate} />
        </div>
      </div>
    </div>
  );
}

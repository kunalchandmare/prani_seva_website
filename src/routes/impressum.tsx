import { createFileRoute } from "@tanstack/react-router";
import { LegalNotice } from "@/components/legal-page";
import { loadStudio } from "@/content/studio";

export const Route = createFileRoute("/impressum")({
  loader: async () => ({ studio: await loadStudio() }),
  component: function ImpressumPage() {
    const { studio } = Route.useLoaderData();
    return <LegalNotice studio={studio} />;
  },
});

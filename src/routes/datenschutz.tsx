import { createFileRoute } from "@tanstack/react-router";
import { PrivacyNotice } from "@/components/legal-page";
import { loadStudio } from "@/content/studio";

export const Route = createFileRoute("/datenschutz")({
  loader: async () => ({ studio: await loadStudio() }),
  component: function DatenschutzPage() {
    const { studio } = Route.useLoaderData();
    return <PrivacyNotice studio={studio} />;
  },
});

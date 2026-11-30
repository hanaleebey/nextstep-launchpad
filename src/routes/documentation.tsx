import { createFileRoute } from "@tanstack/react-router";
import { DocumentationView } from "@/components/documentation-view";

export const Route = createFileRoute("/documentation")({
  head: () => ({
    meta: [
      { title: "Project Documentation — NextStep" },
      { name: "description", content: "Explore NextStep's architecture, program modules, data model, setup, testing evidence, operations and user guide." },
      { property: "og:title", content: "Project Documentation — NextStep" },
      { property: "og:description", content: "Explore NextStep's architecture, program modules, data model, setup, testing evidence, operations and user guide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: DocumentationPage,
});

function DocumentationPage() {
  return <DocumentationView />;
}
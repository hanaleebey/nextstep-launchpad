import { createFileRoute } from "@tanstack/react-router";
import { DocumentationView } from "@/components/documentation-view";

export const Route = createFileRoute("/documentation")({
  head: () => ({
    meta: [
      { title: "Project Documentation — NextStep" },
      { name: "description", content: "Project documentation for NextStep." },
      { property: "og:title", content: "Project Documentation — NextStep" },
      { property: "og:description", content: "Project documentation for NextStep." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: DocumentationPage,
});

function DocumentationPage() {
  return (
    <main className="shell-container pt-8">
      <DocumentationView />
    </main>
  );
}
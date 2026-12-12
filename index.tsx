import { createFileRoute } from "@tanstack/react-router";

import { JarvisConsole } from "@/components/jarvis/JarvisConsole";
import { outlookStatusQuery } from "@/lib/outlook.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "J.A.R.V.I.S. — Voice assistant for your inbox" },
      {
        name: "description",
        content:
          "Talk to Jarvis in real time to summarise, search, draft and send your Outlook email.",
      },
      { property: "og:title", content: "J.A.R.V.I.S. — Voice assistant for your inbox" },
      {
        property: "og:description",
        content: "A live voice assistant that reads, searches, drafts and sends your Outlook email.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(outlookStatusQuery),
  component: JarvisConsole,
});

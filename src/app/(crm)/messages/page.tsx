import type { Metadata } from "next";

import { MessagesView } from "@/components/messages/messages-view";
import { agents, conversations, messages, properties } from "@/data";

export const metadata: Metadata = {
  title: "Messages",
  description: "Client conversations and inquiries",
};

export default function MessagesPage() {
  const currentAgent = agents.find((agent) => agent.id === "agent-1") ?? agents[0];

  return (
    <MessagesView
      conversations={conversations}
      messages={messages}
      currentAgent={currentAgent}
      properties={properties}
    />
  );
}

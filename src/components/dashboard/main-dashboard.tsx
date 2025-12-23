import {
  Bot,
  BrainCircuit,
  Code2,
  FileText,
  Laptop,
  MessagesSquare,
} from "lucide-react";
import { CapabilityCard } from "./capability-card";
import { ChatInterface } from "./chat-interface";

const capabilities = [
  {
    icon: FileText,
    title: "Text & Speech Understanding",
    description: "Process and interpret human-like text and speech inputs.",
  },
  {
    icon: Bot,
    title: "Automated Task Execution",
    description: "Perform web scraping, desktop automation, and code execution.",
  },
  {
    icon: BrainCircuit,
    title: "Predictive Modeling",
    description: "Create predictive models and generate insights from data.",
  },
  {
    icon: MessagesSquare,
    title: "Conversational AI",
    description: "Engage in natural, helpful conversations to assist you.",
  },
  {
    icon: Code2,
    title: "Dynamic AI Learning",
    description: "Enhance capabilities over time by learning from interactions.",
  },
  {
    icon: Laptop,
    title: "Cross-Platform Interface",
    description: "Accessible via web, desktop, and APIs for full integration.",
  },
];

export function MainDashboard() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Welcome to OmniAI
        </h1>
        <p className="text-muted-foreground">
          Your intelligent assistant for automation, analysis, and insights.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((cap) => (
          <CapabilityCard
            key={cap.title}
            icon={cap.icon}
            title={cap.title}
            description={cap.description}
          />
        ))}
      </div>

      <ChatInterface />
    </div>
  );
}

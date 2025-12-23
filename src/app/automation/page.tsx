import { AutomationChatInterface } from '@/components/automation/automation-chat-interface';

export default function AutomationPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Automation
        </h1>
        <p className="text-muted-foreground">
          Automate tasks by giving instructions to Nexus.
        </p>
      </div>
      <AutomationChatInterface />
    </div>
  );
}

import { CodeExecutionInterface } from '@/components/code-execution/code-execution-interface';

export default function CodeExecutionPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Code Execution
        </h1>
        <p className="text-muted-foreground">
          Generate and execute code for data analysis and model creation with Nexus.
        </p>
      </div>
      <CodeExecutionInterface />
    </div>
  );
}

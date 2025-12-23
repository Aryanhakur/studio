import { AnalysisInterface } from '@/components/analysis/analysis-interface';

export default function AnalysisPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Data Analysis
        </h1>
        <p className="text-muted-foreground">
          Analyze your data with Nexus to get insights and model suggestions.
        </p>
      </div>
      <AnalysisInterface />
    </div>
  );
}

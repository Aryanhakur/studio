import { ModelsInterface } from '@/components/models/models-interface';

export default function ModelsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Predictive Models
        </h1>
        <p className="text-muted-foreground">
          Manage and interact with your predictive models.
        </p>
      </div>
      <ModelsInterface />
    </div>
  );
}

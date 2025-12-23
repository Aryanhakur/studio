"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";

export function ModelsInterface() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Models</CardTitle>
        <CardDescription>
          This is where your trained predictive models will appear.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center text-muted-foreground p-8">
            <BrainCircuit className="mx-auto h-12 w-12" />
            <p className="mt-4">You don't have any models yet.</p>
            <p className="text-sm">Use the Data Analysis tab to get model suggestions.</p>
        </div>
      </CardContent>
    </Card>
  );
}

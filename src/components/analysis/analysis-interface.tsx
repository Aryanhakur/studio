"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { handleAnalysis } from "@/app/analysis/actions";
import type { SummarizeDataInsightsOutput } from "@/ai/flows/summarize-data-insights";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader, BarChart2 } from "lucide-react";
import { useEffect } from "react";

const initialState: {
  message?: string;
  data?: SummarizeDataInsightsOutput;
  error?: string;
} = {};

export function AnalysisInterface() {
  const [state, formAction, isPending] = useActionState(handleAnalysis, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const [result, setResult] = useState<SummarizeDataInsightsOutput | null>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
    if (state.data) {
      setResult(state.data);
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Analyze Data</CardTitle>
          <CardDescription>
            Paste your data (e.g., CSV format) and provide a brief description.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="data">Data</Label>
              <Textarea
                id="data"
                name="data"
                placeholder="id,name,value\n1,itemA,100\n2,itemB,200"
                className="h-48"
                disabled={isPending}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Input
                id="description"
                name="description"
                placeholder="e.g., Sales data for Q1"
                disabled={isPending}
              />
            </div>
            <Button type="submit" disabled={isPending} className="self-start">
              {isPending ? <Loader className="animate-spin mr-2" /> : <BarChart2 className="mr-2"/>}
              Analyze
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription>
            Insights and model suggestions will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isPending && (
            <div className="flex items-center justify-center h-full">
              <Loader className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {!isPending && !result && (
            <div className="text-center text-muted-foreground p-8">
                <BarChart2 className="mx-auto h-12 w-12" />
                <p className="mt-4">Your analysis results will be displayed here.</p>
              </div>
          )}
          {result && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Summary of Insights</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.summary}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Suggested Predictive Models</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.predictiveModels}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

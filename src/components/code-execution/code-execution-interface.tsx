"use client";

import { useEffect, useRef, useState, useTransition, useActionState } from "react";
import { Bot, Mic, Send, User, Loader, Code, Terminal } from "lucide-react";
import { handleAutomationPrompt } from "@/app/automation/actions";
import type { AutomationFlowOutput } from "@/ai/flows/automation-flow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Message = {
  id: number;
  role: "user" | "ai";
  content: string | AutomationFlowOutput;
};

const initialState: {
  message?: string;
  data?: AutomationFlowOutput;
  error?: string;
} = {};

export function CodeExecutionInterface() {
  const [state, formAction] = useActionState(handleAutomationPrompt, initialState);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      setMessages((prev) => prev.slice(0, -1)); // Remove AI loading placeholder
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
    if (state.data) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messages.length && msg.role === 'ai'
            ? { ...msg, content: state.data! }
            : msg
        )
      );
      formRef.current?.reset();
    }
  }, [state, toast, messages.length]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const onFormSubmit = (formData: FormData) => {
    const prompt = formData.get("prompt") as string;
    if (!prompt.trim()) return;

    const newUserMessage: Message = { id: messages.length + 1, role: "user", content: prompt };

    setMessages((prev) => [...prev, newUserMessage]);

    startTransition(() => {
      const historyForAI = [...messages, newUserMessage].map(msg => ({
        role: msg.role,
        content: getMessageContent(msg),
      }));

      formData.append('history', JSON.stringify(historyForAI));

      setMessages((prev) => [
        ...prev,
        { id: prev.length + 1, role: "ai", content: "" }, // Placeholder for AI response
      ]);
      formAction(formData);
    });
  };
  
  const getMessageContent = (message: Message): string => {
    if (typeof message.content === 'string') {
      return message.content;
    }
    if (message.content && typeof message.content === 'object' && 'response' in message.content) {
      return message.content.response;
    }
    return "";
  }

  const getMessageCode = (message: Message): string | undefined => {
    if (typeof message.content === 'object' && message.content && 'code' in message.content) {
      return message.content.code;
    }
    return undefined;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Code Generation</CardTitle>
        <CardDescription>Ask Nexus to generate code for data analysis or creating predictive models.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ScrollArea className="h-96 w-full rounded-md border p-4" ref={scrollAreaRef}>
          <div className="flex flex-col gap-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-3",
                  message.role === "user" && "justify-end"
                )}
              >
                {message.role === "ai" && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>
                      <Bot className="w-5 h-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "max-w-prose rounded-lg p-3 text-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  )}
                >
                  {isPending && message.role === 'ai' && getMessageContent(message) === "" ? <Loader className="animate-spin w-5 h-5"/> : (
                     <div className="flex flex-col gap-2">
                        <p className="whitespace-pre-wrap">{getMessageContent(message)}</p>
                        {getMessageCode(message) && (
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1">
                              <AccordionTrigger>
                                <div className="flex items-center gap-2">
                                  <Code className="w-4 h-4"/>
                                  Show Code
                                </div>
                              </AccordionTrigger>
                              <AccordionContent>
                                <pre className="bg-foreground/10 p-2 rounded-md overflow-x-auto">
                                  <code className="font-code text-sm">{getMessageCode(message)}</code>
                                </pre>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        )}
                     </div>
                  )}
                </div>
                {message.role === "user" && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>
                      <User className="w-5 h-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
             {messages.length === 0 && (
              <div className="text-center text-muted-foreground p-8">
                <Terminal className="mx-auto h-12 w-12" />
                <p className="mt-4">Describe the analysis or model you want to code.</p>
              </div>
            )}
          </div>
        </ScrollArea>
        <form
          ref={formRef}
          action={onFormSubmit}
          className="flex items-start gap-2"
        >
          <Textarea
            name="prompt"
            placeholder="e.g. Write python code to train a linear regression model on a CSV file."
            className="min-h-12 flex-1"
            disabled={isPending}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                formRef.current?.requestSubmit();
              }
            }}
          />
          <Button type="button" variant="outline" size="icon" className="h-12 w-12" disabled>
            <Mic className="h-5 w-5" />
            <span className="sr-only">Use microphone</span>
          </Button>
          <Button type="submit" size="icon" className="h-12 w-12" disabled={isPending}>
            {isPending ? <Loader className="animate-spin h-5 w-5"/> : <Send className="h-5 w-5" />}
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

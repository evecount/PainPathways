"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Sparkles, Wand } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { generateMeditationAction } from "./actions";

const meditationSchema = z.object({
  topic: z.string().min(3, { message: "Please enter a topic." }),
});

export default function GuidedMeditationClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ script: string; audioDataUri: string } | null>(null);
  const { toast } = useToast();

  const form = useForm<{ topic: string }>({
    resolver: zodResolver(meditationSchema),
  });

  const handleSubmit = async (values: { topic: string }) => {
    setIsLoading(true);
    setResult(null);

    const response = await generateMeditationAction(values);

    if (response.error) {
      toast({
        title: "Error",
        description: response.error,
        variant: "destructive",
      });
    } else if (response.meditation) {
      setResult(response.meditation);
    }
    
    setIsLoading(false);
  };
  
  const handleStartOver = () => {
    setResult(null);
    form.reset();
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center min-h-[calc(100vh-100px)]">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Wand className="text-accent" />
            Guided Meditation
          </CardTitle>
          <CardDescription>
            {result ? "Listen to your personalized meditation." : "Enter a topic to generate a guided meditation."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-4 p-8">
              <Loader2 className="h-8 w-8 animate-spin text-accent" />
              <p className="text-muted-foreground">Generating your meditation...</p>
              <p className="text-sm text-muted-foreground/80">(This may take up to a minute)</p>
            </div>
          ) : result ? (
             <div className="space-y-4">
               <audio controls autoPlay className="w-full">
                 <source src={result.audioDataUri} type="audio/wav" />
                 Your browser does not support the audio element.
               </audio>
                <Card className="max-h-60 overflow-y-auto">
                    <CardContent className="p-4">
                        <p className="text-muted-foreground whitespace-pre-wrap">{result.script}</p>
                    </CardContent>
                </Card>

             </div>
          ) : (
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <Input
                {...form.register("topic")}
                placeholder="e.g., Reduce anxiety, prepare for sleep"
                autoFocus
              />
              {form.formState.errors.topic && <p className="text-sm font-medium text-destructive">{form.formState.errors.topic.message}</p>}
              <Button type="submit" className="w-full">
                <Sparkles className="mr-2 h-4 w-4" /> Generate
              </Button>
            </form>
          )}
        </CardContent>
        {result && !isLoading && (
            <CardFooter>
                 <Button onClick={handleStartOver} variant="outline" className="w-full">Start Over</Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Sparkles, Send, ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { getCopingStrategies } from "./actions";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

const painExperienceSchema = z.object({
  painExperience: z
    .string()
    .min(10, { message: "Please tell me a little more." }),
});

const moods = ["Calm", "Happy", "Neutral", "Sad", "Anxious"];

type ConversationStep = "start" | "mood" | "history" | "loading" | "result";

export default function CopingStrategiesClient() {
  const [conversationStep, setConversationStep] = useState<ConversationStep>("start");
  const [strategies, setStrategies] = useState<string[]>([]);
  const [currentStrategyIndex, setCurrentStrategyIndex] = useState(0);
  const { toast } = useToast();
  
  const [painExperience, setPainExperience] = useState("");
  const [currentMood, setCurrentMood] = useState("");
  const [relevantHistory, setRelevantHistory] = useState("");
  
  const [currentMessage, setCurrentMessage] = useState("");

  const form = useForm<{ painExperience: string }>({
    resolver: zodResolver(painExperienceSchema),
  });

  const generateStrategies = async (history: string) => {
    setRelevantHistory(history);
    setConversationStep("loading");
    
    const response = await getCopingStrategies({ painExperience, currentMood, relevantHistory: history });

    if (response.error) {
      toast({
        title: "Error",
        description: response.error,
        variant: "destructive",
      });
      setConversationStep("start"); // Reset on error
    } else if (response.strategies) {
      setStrategies(response.strategies);
      setCurrentStrategyIndex(0);
      setConversationStep("result");
    }
  };

  const handlePainSubmit = (values: { painExperience: string }) => {
    setPainExperience(values.painExperience);
    setConversationStep("mood");
  };

  const handleMoodSelect = (mood: string) => {
    setCurrentMood(mood);
    setConversationStep("history");
  };

  const handleHistorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateStrategies(currentMessage);
    setCurrentMessage("");
  }
  
  const handleStartOver = () => {
    setConversationStep("start");
    setStrategies([]);
    setCurrentStrategyIndex(0)
    setPainExperience("");
    setCurrentMood("");
    setRelevantHistory("");
    setCurrentMessage("");
    form.reset();
  }

  const renderContent = () => {
    switch (conversationStep) {
      case "start":
        return (
          <form onSubmit={form.handleSubmit(handlePainSubmit)} className="space-y-4">
            <Textarea
              {...form.register("painExperience")}
              placeholder="e.g., A dull ache in my lower back, feeling overwhelmed by work..."
              className="resize-y min-h-[120px]"
              autoFocus
            />
            {form.formState.errors.painExperience && <p className="text-sm font-medium text-destructive">{form.formState.errors.painExperience.message}</p>}
            <Button type="submit" className="w-full">Continue</Button>
          </form>
        );
      case "mood":
        return (
          <div className="flex flex-wrap gap-2 justify-center animate-in fade-in-50 duration-500">
            {moods.map(mood => (
              <Button key={mood} variant="outline" size="lg" onClick={() => handleMoodSelect(mood)}>{mood}</Button>
            ))}
          </div>
        );
      case "history":
        return (
          <form onSubmit={handleHistorySubmit} className="space-y-4 animate-in fade-in-50 duration-500">
            <Textarea
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              placeholder="e.g., Diagnosed with arthritis, recently had surgery, stressful week at work..."
              className="resize-y min-h-[120px]"
              autoFocus
            />
             <div className="flex justify-end gap-2">
                <Button type="button" variant="ghost" onClick={() => generateStrategies('Not provided')}>Skip</Button>
                <Button type="submit">
                  Finish <Send className="ml-2 h-4 w-4"/>
                </Button>
             </div>
          </form>
        )
      case "loading":
        return (
          <div className="flex flex-col items-center justify-center gap-4 p-8">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
            <p className="text-muted-foreground">Generating your strategies...</p>
          </div>
        );
      default:
        return null;
    }
  }
  
  const getHeaderText = () => {
    switch(conversationStep) {
      case 'start': return "What's on your mind today?";
      case 'mood': return "How are you feeling right now?";
      case 'history': return "Anything else relevant to share?";
      case 'loading': return "Just a moment";
      default: return "What's on your mind today?";
    }
  }
  
  const getHeaderDescription = () => {
    switch(conversationStep) {
      case 'start': return "Describe your struggle or pain to get personalized support.";
      case 'mood': return "Select the mood that best fits.";
      case 'history': return "This helps to further personalize your strategies (optional).";
      case 'loading': return "The AI is tailoring suggestions for you.";
      default: return "";
    }
  }

  const isLastStrategy = currentStrategyIndex === strategies.length - 1;

  return (
    <div className="w-full max-w-2xl">
      {conversationStep === 'result' && strategies.length > 0 ? (
        <Card className="animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="text-accent" />
              Your Personalized Strategy
            </CardTitle>
             <CardDescription>
              Here is an AI-suggested strategy just for you.
            </CardDescription>
            <Progress value={((currentStrategyIndex + 1) / strategies.length) * 100} className="w-full mt-2" />
          </CardHeader>
          <CardContent className="prose prose-stone dark:prose-invert max-w-none min-h-[150px]">
            <p>{strategies[currentStrategyIndex]}</p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button 
              onClick={() => setCurrentStrategyIndex(i => i - 1)} 
              variant="outline"
              disabled={currentStrategyIndex === 0}
            >
              <ArrowLeft className="mr-2 h-4 w-4"/> Previous
            </Button>
            {isLastStrategy ? (
                 <Button onClick={handleStartOver}>
                    Finish <Sparkles className="ml-2 h-4 w-4" />
                </Button>
            ): (
                <Button onClick={() => setCurrentStrategyIndex(i => i + 1)} >
                    Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            )}
          </CardFooter>
        </Card>
      ) : (
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline flex items-center justify-center gap-2">
              <Sparkles className="text-accent" />
              {getHeaderText()}
            </CardTitle>
            <CardDescription>
              {getHeaderDescription()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {renderContent()}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

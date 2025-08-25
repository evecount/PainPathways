"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { getCopingStrategies } from "./actions";
import { useToast } from "@/hooks/use-toast";

const copingStrategySchema = z.object({
  painExperience: z
    .string()
    .min(20, { message: "Please describe your pain in at least 20 characters." }),
  currentMood: z.string({ required_error: "Please select your current mood." }),
  relevantHistory: z
    .string()
    .min(20, {
      message: "Please provide at least 20 characters of relevant history.",
    }),
});

const moods = ["Calm", "Happy", "Neutral", "Sad", "Anxious"];

export default function CopingStrategiesClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof copingStrategySchema>>({
    resolver: zodResolver(copingStrategySchema),
    defaultValues: {
      painExperience: "",
      currentMood: "",
      relevantHistory: "",
    },
  });

  async function onSubmit(values: z.infer<typeof copingStrategySchema>) {
    setIsLoading(true);
    setResult(null);

    const response = await getCopingStrategies(values);

    if (response.error) {
      toast({
        title: "Error",
        description: response.error,
        variant: "destructive",
      });
    } else if (response.strategies) {
      setResult(response.strategies);
    }
    
    setIsLoading(false);
  }

  return (
    <div className="w-full max-w-2xl">
      {result ? (
        <Card className="animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="text-accent"/>
              Your Personalized Strategies
            </CardTitle>
            <CardDescription>
              Here are some AI-suggested strategies just for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-stone dark:prose-invert max-w-none">
            {result.split('\n').map((line, index) => {
                if (line.startsWith('* ') || line.startsWith('- ')) {
                    return <p key={index} className="flex items-start"><span className="mr-2 mt-1">•</span><span>{line.substring(2)}</span></p>;
                }
                return <p key={index}>{line}</p>;
            })}
          </CardContent>
          <CardFooter>
            <Button onClick={() => setResult(null)} variant="outline">Start Over</Button>
          </CardFooter>
        </Card>
      ) : (
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline flex items-center justify-center gap-2">
              <Sparkles className="text-accent" />
              What's on your mind today?
            </CardTitle>
            <CardDescription>
              Describe how you're feeling to get personalized support.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="painExperience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Describe your current struggle or pain</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., A dull ache in my lower back, feeling overwhelmed by work..."
                          className="resize-y min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentMood"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select your current mood</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-wrap gap-4 pt-2"
                        >
                          {moods.map((mood) => (
                            <FormItem
                              key={mood}
                              className="flex items-center space-x-2 space-y-0"
                            >
                              <FormControl>
                                <RadioGroupItem value={mood} />
                              </FormControl>
                              <FormLabel className="font-normal">{mood}</FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="relevantHistory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Provide any relevant context (optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Diagnosed with arthritis, recently had surgery, stressful week at work..."
                          className="resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    "Get My Strategies"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

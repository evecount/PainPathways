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
import { copingStrategySchema, getCopingStrategies } from "./actions";
import { useToast } from "@/hooks/use-toast";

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
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
       <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-headline flex items-center gap-2">
          <Sparkles className="text-accent" />
          Personalized Coping Strategies
        </CardTitle>
        <CardDescription>
          Answer a few questions to receive AI-powered coping strategies
          tailored to your current state.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="painExperience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe your pain experience</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A dull ache in my lower back, sharp pain in my knee when I walk..."
                      className="resize-y min-h-[100px]"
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
                <FormItem className="space-y-3">
                  <FormLabel>What's your current mood?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-wrap gap-4"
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
                  <FormLabel>Any relevant history?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Diagnosed with arthritis, recently had surgery, stressful week at work..."
                      className="resize-y min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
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

    {result && (
        <Card className="max-w-3xl mx-auto mt-8 animate-in fade-in-50 duration-500">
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
        </Card>
    )}
    </div>
  );
}

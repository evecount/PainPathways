'use client';

import { useState, useEffect } from 'react';
import { Loader2, RefreshCw, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateResilienceStoryAction } from './actions';

export default function ResilienceStoryClient() {
  const [isLoading, setIsLoading] = useState(true);
  const [story, setStory] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchStory = async () => {
    setIsLoading(true);
    setStory(null);
    const response = await generateResilienceStoryAction();

    if (response.error) {
      toast({
        title: 'Error',
        description: response.error,
        variant: 'destructive',
      });
    } else if (response.story) {
      setStory(response.story.story);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchStory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center min-h-[calc(100vh-100px)]">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <BookOpen className="text-accent" />
            A Story of Resilience
          </CardTitle>
          <CardDescription>
            A short, AI-generated story to inspire hope and strength.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[250px] flex items-center justify-center">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-4 p-8">
              <Loader2 className="h-8 w-8 animate-spin text-accent" />
              <p className="text-muted-foreground">Crafting your story...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <Card className="max-h-80 overflow-y-auto bg-muted/30">
                <CardContent className="p-6">
                  <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed prose">
                    {story}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button
            onClick={fetchStory}
            variant="outline"
            className="w-full"
            disabled={isLoading}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Generate New Story
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

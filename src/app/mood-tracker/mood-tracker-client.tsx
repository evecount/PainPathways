"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Frown, Leaf, Meh, Smile, Zap } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { useToast } from "@/hooks/use-toast";

const moods = [
  { name: "Happy", icon: Smile, value: 5 },
  { name: "Calm", icon: Leaf, value: 4 },
  { name: "Neutral", icon: Meh, value: 3 },
  { name: "Anxious", icon: Zap, value: 2 },
  { name: "Sad", icon: Frown, value: 1 },
];

const initialMoodData = [
  { name: "Mon", mood: 4 },
  { name: "Tue", mood: 2 },
  { name: "Wed", mood: 3 },
  { name: "Thu", mood: 5 },
  { name: "Fri", mood: 3 },
  { name: "Sat", mood: 4 },
  { name: "Today", mood: 0 },
];

export default function MoodTrackerClient({ isDashboard = false }: { isDashboard?: boolean }) {
  const [moodData, setMoodData] = useState(initialMoodData);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const { toast } = useToast();

  const handleMoodSelect = (moodName: string) => {
    setSelectedMood(moodName);
    const moodValue = moods.find(m => m.name === moodName)?.value || 0;
    
    // In a real app, you would save this to a database.
    // Here we just update the local state for today.
    setMoodData(currentData => 
      currentData.map(d => d.name === "Today" ? { ...d, mood: moodValue } : d)
    );

    toast({
      title: "Mood Logged!",
      description: `You've logged your mood as "${moodName}".`,
    });
  };

  const MoodSelector = () => (
    <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
      {moods.map((mood) => (
        <div
          key={mood.name}
          onClick={() => handleMoodSelect(mood.name)}
          className={cn(
            "p-4 rounded-lg flex flex-col items-center justify-center space-y-2 cursor-pointer transition-all duration-200 border-2",
            selectedMood === mood.name
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-card hover:bg-muted/50 border-transparent"
          )}
        >
          <mood.icon className="h-8 w-8" />
          <span className="text-sm font-medium">{mood.name}</span>
        </div>
      ))}
    </div>
  );

  if (isDashboard) {
    return <MoodSelector />;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <header>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground font-headline">
          Mood Tracker
        </h1>
        <p className="text-muted-foreground mt-2">
          Track your mood to find patterns and celebrate your good days.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>How are you feeling today?</CardTitle>
          <CardDescription>Select a mood below to log it for today.</CardDescription>
        </CardHeader>
        <CardContent>
          <MoodSelector />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>This Week's Mood</CardTitle>
          <CardDescription>A look back at your mood journey this week.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={moodData}>
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="hsl(var(--muted-foreground))" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                domain={[0, 5]}
                tickFormatter={(value) => moods.find(m => m.value === value)?.name || ''}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))'
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
                formatter={(value, name, props) => {
                  const moodName = moods.find(m => m.value === value)?.name || 'Unknown';
                  return [moodName, 'Mood'];
                }}
              />
              <Bar dataKey="mood" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

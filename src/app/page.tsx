import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, HeartPulse, Smile, Wind, BookOpen } from "lucide-react";
import Link from "next/link";
import MoodTrackerClient from "./mood-tracker/mood-tracker-client";

export default function Home() {
  const progress = [
    { title: "First Mood Logged", completed: true },
    { title: "5 Days of Mood Logging", completed: true },
    { title: "First Breathing Exercise", completed: false },
    { title: "Read an Education Article", completed: false },
    { title: "Generated First Coping Strategy", completed: false },
  ];

  const quickLinks = [
    { href: "/coping-strategies", icon: HeartPulse, label: "Get Coping Help" },
    { href: "/mood-tracker", icon: Smile, label: "Track Your Mood" },
    { href: "/breathing-exercises", icon: Wind, label: "Breathing Room" },
    { href: "/education", icon: BookOpen, label: "Learn About Pain" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-background min-h-screen">
      <header>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground font-headline">
          Welcome to Pain Pathways
        </h1>
        <p className="text-muted-foreground mt-2">
          Your gentle guide to understanding and managing pain.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Daily Mood Check-in</CardTitle>
              <CardDescription>How are you feeling today? Taking a moment to notice can make a difference.</CardDescription>
            </CardHeader>
            <CardContent>
              <MoodTrackerClient isDashboard={true} />
            </CardContent>
          </Card>

          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Ready to take the next step? Here are some helpful resources.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickLinks.map((link) => (
                <Button key={link.href} asChild variant="outline" className="h-16 justify-start text-left">
                  <Link href={link.href} className="flex items-center gap-4">
                    <link.icon className="h-6 w-6 text-accent" />
                    <div>
                      <p className="font-semibold">{link.label}</p>
                    </div>
                  </Link>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
              <CardDescription>Celebrate every step of your journey.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {progress.map((item) => (
                  <li key={item.title} className="flex items-center gap-3">
                    <CheckCircle2
                      className={`h-5 w-5 ${
                        item.completed ? "text-accent" : "text-muted"
                      }`}
                    />
                    <span
                      className={`${
                        item.completed ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

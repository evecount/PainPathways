"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import * as Tone from "tone";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

const exercise = {
  inhale: 4,
  hold: 4,
  exhale: 6,
};
const totalTime = exercise.inhale + exercise.hold + exercise.exhale;

export default function BreathingExerciseClient() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "idle">("idle");
  const [countdown, setCountdown] = useState(0);

  const synth = useRef<Tone.Synth | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const initializeAudio = async () => {
    if (Tone.context.state !== "running") {
      await Tone.start();
    }
    if (!synth.current) {
        synth.current = new Tone.Synth({
            oscillator: { type: "sine" },
            envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 1 },
        }).toDestination();
    }
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      synth.current?.dispose();
      // It's good practice to dispose the context if you're done with the page,
      // but only if you are sure no other components use it.
      // For this app, let's not dispose the context to avoid issues.
    };
  }, []);

  const runCycle = useCallback(() => {
    // Inhale
    setPhase("inhale");
    setCountdown(exercise.inhale);
    synth.current?.triggerAttackRelease("C4", exercise.inhale - 0.5);

    timerRef.current = setTimeout(() => {
      // Hold
      setPhase("hold");
      setCountdown(exercise.hold);

      timerRef.current = setTimeout(() => {
        // Exhale
        setPhase("exhale");
        setCountdown(exercise.exhale);
        synth.current?.triggerAttackRelease("G3", exercise.exhale - 0.5);

        timerRef.current = setTimeout(runCycle, exercise.exhale * 1000);
      }, exercise.hold * 1000);
    }, exercise.inhale * 1000);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, countdown]);

  const handleStart = async () => {
    await initializeAudio();
    setIsActive(true);
    runCycle();
  };

  const handlePause = () => {
    setIsActive(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    synth.current?.releaseAll();
    setPhase("idle");
    setCountdown(0);
  };

  const handleReset = () => {
    handlePause();
    setPhase("idle");
    setCountdown(0);
  }

  const getPhaseText = () => {
    switch (phase) {
      case "inhale": return "Breathe In...";
      case "hold": return "Hold";
      case "exhale": return "Breathe Out...";
      default: return "Ready to begin?";
    }
  };
  
  const circleScale = phase === "inhale" ? 1.2 : 1;
  const circleColorClass = phase === "inhale" ? "bg-primary/80" : phase === "exhale" ? "bg-accent/80" : "bg-muted";

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center min-h-[calc(100vh-100px)]">
      <Card className="w-full max-w-md text-center">
        <CardContent className="p-8">
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 mx-auto mb-8 flex items-center justify-center">
            <div
              className={cn(
                "absolute rounded-full transition-all duration-3000 ease-in-out",
                 circleColorClass
              )}
              style={{
                width: '100%',
                height: '100%',
                transform: `scale(${isActive ? circleScale : 1})`,
                transition: `transform ${phase === 'inhale' ? exercise.inhale : exercise.exhale}s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.5s`,
              }}
            />
            <div className="relative z-10 text-center">
              <p className="text-2xl font-bold text-foreground font-headline">
                {getPhaseText()}
              </p>
              {isActive && (
                <p className="text-5xl font-mono mt-2 text-foreground/80">
                  {countdown}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-center gap-4">
            {!isActive ? (
              <Button onClick={handleStart} size="lg">
                <Play className="mr-2 h-5 w-5" /> Start
              </Button>
            ) : (
              <Button onClick={handlePause} variant="outline" size="lg">
                <Pause className="mr-2 h-5 w-5" /> Pause
              </Button>
            )}
             <Button onClick={handleReset} variant="ghost" size="lg">
                <RotateCw className="mr-2 h-5 w-5" /> Reset
              </Button>
          </div>
        </CardContent>
      </Card>
       <p className="text-muted-foreground mt-8 text-center max-w-sm">
        This is a guided 4-4-6 breathing exercise. Breathe in for 4 seconds, hold for 4, and breathe out for 6.
      </p>
    </div>
  );
}

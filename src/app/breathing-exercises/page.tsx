import BreathingExerciseClient from "./breathing-exercise-client";
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '4-4-6 Breathing Exercise for Relaxation',
    description: 'A guided breathing exercise to promote calmness. Inhale for 4 seconds, hold for 4, and exhale for 6.'
}

export default function BreathingExercisesPage() {
  return <BreathingExerciseClient />;
}

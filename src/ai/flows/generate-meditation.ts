'use server';
/**
 * @fileOverview A flow that generates a guided meditation script and audio.
 *
 * - generateMeditation - A function that handles the meditation generation process.
 * - GenerateMeditationInput - The input type for the generateMeditation function.
 * - GenerateMeditationOutput - The return type for the generateMeditation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateMeditationInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic for the guided meditation (e.g., "reduce anxiety").'),
});
export type GenerateMeditationInput = z.infer<
  typeof GenerateMeditationInputSchema
>;

const GenerateMeditationOutputSchema = z.object({
  script: z.string().describe('The generated meditation script.'),
  audioDataUri: z
    .string()
    .describe(
      "The generated audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."
    ),
});
export type GenerateMeditationOutput = z.infer<
  typeof GenerateMeditationOutputSchema
>;

export async function generateMeditation(
  input: GenerateMeditationInput
): Promise<GenerateMeditationOutput> {
  return generateMeditationFlow(input);
}

const scriptPrompt = ai.definePrompt({
  name: 'generateMeditationScriptPrompt',
  input: {schema: GenerateMeditationInputSchema},
  output: {schema: z.object({script: z.string()})},
  prompt: `You are a mindfulness and meditation expert. Write a short, calming guided meditation script about the following topic: {{{topic}}}.

  The script should be about 200-300 words. Start directly with the meditation, without any introductory phrases like "Here is a meditation on..." or "Welcome...".

  Use gentle language, include pauses, and guide the listener to focus on their breath and body sensations.
  `,
});

async function textToSpeech(text: string): Promise<string> {
  const {media} = await ai.generate({
    model: 'googleai/gemini-2.5-flash-preview-tts',
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {voiceName: 'Algenib'},
        },
      },
    },
    prompt: text,
  });

  if (!media) {
    throw new Error('No audio media returned from TTS model.');
  }

  const audioBuffer = Buffer.from(
    media.url.substring(media.url.indexOf(',') + 1),
    'base64'
  );
  const wavData = await toWav(audioBuffer);
  return `data:audio/wav;base64,${wavData}`;
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const generateMeditationFlow = ai.defineFlow(
  {
    name: 'generateMeditationFlow',
    inputSchema: GenerateMeditationInputSchema,
    outputSchema: GenerateMeditationOutputSchema,
  },
  async input => {
    const {
      output: {script},
    } = await scriptPrompt(input);
    if (!script) {
      throw new Error('Failed to generate meditation script.');
    }

    const audioDataUri = await textToSpeech(script);

    return {script, audioDataUri};
  }
);

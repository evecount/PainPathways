"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { PlusCircle, BookHeart, Trash2 } from "lucide-react";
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
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const journalEntrySchema = z.object({
  painLevel: z.number().min(0).max(10),
  notes: z.string().min(10, { message: "Please add a few more details." }).max(500),
});

type JournalEntry = z.infer<typeof journalEntrySchema> & {
  id: number;
  date: Date;
};

const initialEntries: JournalEntry[] = [
  {
    id: 1,
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    painLevel: 6,
    notes: "Woke up with a stiff back. The pain was a dull ache that got a bit better after some stretching.",
  },
  {
    id: 2,
    date: new Date(new Date().setDate(new Date().getDate() - 2)),
    painLevel: 4,
    notes: "Felt pretty good today. Went for a short walk in the afternoon which seemed to help.",
  },
];

export default function PainJournalClient() {
  const [entries, setEntries] = useState<JournalEntry[]>(initialEntries);
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const { control, register, handleSubmit, reset, formState: { errors } } = useForm<{painLevel: number[], notes: string}>({
    resolver: zodResolver(journalEntrySchema.extend({ painLevel: z.array(z.number())})),
    defaultValues: {
      painLevel: [5],
      notes: ""
    }
  });

  const onSubmit = (data: {painLevel: number[], notes: string}) => {
    const newEntry: JournalEntry = {
      id: Date.now(),
      date: new Date(),
      painLevel: data.painLevel[0],
      notes: data.notes,
    };
    setEntries([newEntry, ...entries]);
    toast({
      title: "Entry Added",
      description: "Your pain journal has been updated.",
    });
    reset({ painLevel: [5], notes: "" });
    setIsAdding(false);
  };

  const deleteEntry = (id: number) => {
    setEntries(entries.filter(entry => entry.id !== id));
    toast({
      title: "Entry Deleted",
      description: "The journal entry has been removed.",
      variant: 'destructive'
    });
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground font-headline">
            Pain Journal
          </h1>
          <p className="text-muted-foreground mt-2">
            A space to reflect on your physical and emotional state.
          </p>
        </div>
         {!isAdding && (
          <Button onClick={() => setIsAdding(true)}>
            <PlusCircle className="mr-2" />
            Add Entry
          </Button>
        )}
      </header>

      {isAdding && (
        <Card className="mb-8 animate-in fade-in-50 duration-500">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>New Journal Entry</CardTitle>
              <CardDescription>How are you feeling right now?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="space-y-2">
                 <Controller
                   name="painLevel"
                   control={control}
                   render={({ field }) => (
                     <>
                        <label className="text-sm font-medium">Pain Level: {field.value?.[0]}</label>
                        <Slider
                            min={0}
                            max={10}
                            step={1}
                            value={field.value}
                            onValueChange={field.onChange}
                        />
                     </>
                   )}
                 />
              </div>
              <div className="space-y-2">
                 <Textarea
                  {...register("notes")}
                  placeholder="Describe your pain, mood, activities, or anything else you'd like to note..."
                  className="resize-y min-h-[120px]"
                />
                {errors.notes && <p className="text-sm font-medium text-destructive">{errors.notes.message}</p>}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button type="submit">Save Entry</Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <div className="space-y-4">
        {entries.length > 0 ? (
          entries.map((entry) => (
            <Card key={entry.id} className="relative">
              <CardHeader>
                <CardTitle className="font-headline text-xl">
                  {format(entry.date, "MMMM d, yyyy")}
                </CardTitle>
                <CardDescription>
                  Pain Level: {entry.painLevel}/10
                </CardDescription>
                 <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="absolute top-4 right-4 text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this journal entry.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => deleteEntry(entry.id)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{entry.notes}</p>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <BookHeart className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-medium text-foreground">No entries yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">Click "Add Entry" to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}

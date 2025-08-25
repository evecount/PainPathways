import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function EducationPage() {
  const educationalContent = [
    {
      title: "Understanding Chronic Pain",
      content:
        "Chronic pain is pain that lasts for over three months. Unlike acute pain, which is a normal sensation that alerts us to possible injury, chronic pain persists. It can result from an initial injury, or there may be an ongoing cause, such as illness. However, sometimes there's no clear cause. The brain and nervous system play a significant role in how we experience chronic pain.",
    },
    {
      title: "Mindfulness for Pain Relief",
      content:
        "Mindfulness is the practice of paying attention to the present moment without judgment. For pain management, this means observing pain sensations as they are, rather than reacting to them. This practice can help reduce the emotional suffering associated with pain and can even decrease the intensity of the pain itself over time. Techniques include body scan meditations and mindful breathing.",
    },
    {
      title: "The Role of Diet and Exercise",
      content:
        "A healthy lifestyle can significantly impact pain levels. An anti-inflammatory diet, rich in fruits, vegetables, and omega-3 fatty acids, can help reduce inflammation that contributes to pain. Gentle exercise, such as walking, swimming, or yoga, can increase mobility, strengthen muscles that support joints, and release endorphins, which are the body's natural painkillers.",
    },
    {
      title: "Sleep and Pain",
      content:
        "Pain can disrupt sleep, and poor sleep can make pain worse. This creates a difficult cycle. Improving sleep hygiene is crucial for pain management. This includes maintaining a regular sleep schedule, creating a restful environment, and avoiding stimulants like caffeine before bed. Relaxation techniques before sleep can also be beneficial.",
    },
    {
      title: "Cognitive Behavioral Therapy (CBT)",
      content:
        "CBT is a type of talk therapy that can be very effective for chronic pain. It helps you identify and change negative thought patterns and behaviors related to your pain. By changing your thoughts about pain, you can change how you feel and cope with it. It often involves learning new skills for problem-solving and stress management.",
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
       <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground font-headline">
          Pain Education
        </h1>
        <p className="text-muted-foreground mt-2">
          Knowledge is a powerful tool in your pain management journey.
        </p>
      </header>
      
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6">
          <Accordion type="single" collapsible className="w-full">
            {educationalContent.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-lg font-semibold font-headline text-left">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}

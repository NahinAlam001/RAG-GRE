
import { BrainCircuit, Compass, LineChart, Calculator } from 'lucide-react';

const exampleTopics = [
    { icon: Calculator, text: "If x is an integer, what is the value of x? Given that x^2=36." },
    { icon: Compass, text: "What is the area of a circle with a radius of 5?" },
    { icon: LineChart, text: "Explain the difference between mean and median." },
]

export default function WorkspacePlaceholder() {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 text-center">
      <div className="mb-4 rounded-full bg-primary/10 p-4">
        <BrainCircuit className="h-12 w-12 text-primary" />
      </div>
      <h3 className="text-2xl font-semibold tracking-tight">Your Personal Quant Sage</h3>
      <p className="max-w-md text-muted-foreground">
        Ask any GRE quantitative question in the chat, and I'll provide a detailed explanation right here.
      </p>
      <div className="mt-8 w-full max-w-md">
        <p className="font-medium text-foreground mb-4">Example prompts:</p>
        <div className="space-y-3">
            {exampleTopics.map((topic, index) => (
                <div key={index} className="flex items-center gap-3 rounded-lg border bg-card p-3 text-left text-sm">
                    <topic.icon className="h-5 w-5 shrink-0 text-accent" />
                    <p className="flex-1 text-muted-foreground">{topic.text}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}

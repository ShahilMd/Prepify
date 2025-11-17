import { Card, CardContent } from "./ui/card";
import { Upload, Brain, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Your Resume",
    description: "Simply upload your resume in PDF or Word format. Our system supports all major file types.",
    step: "01",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Our advanced AI analyzes your resume against ATS requirements and industry standards.",
    step: "02",
  },
  {
    icon: CheckCircle,
    title: "Get Instant Feedback",
    description: "Receive detailed scoring, keyword optimization tips, and actionable improvement suggestions.",
    step: "03",
  },
  {
    icon: Rocket,
    title: "Apply with Confidence",
    description: "Use your optimized resume and practice with mock interviews to land your dream job.",
    step: "04",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="container mx-auto px-4 py-20 max-w-[1200px]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            How It{" "}
            <span className="text-gradient">
              Works
            </span>
          </h2>
          <p className="text-xl text-dark-200 max-w-2xl mx-auto">
            Get your resume analyzed and optimized in just a few simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/4 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-3" />
                )}
                <Card className="bg-white rounded-2xl border-2 border-border h-full hover:border-primary/50 transition-all hover:scale-105">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="w-14 h-14 rounded-2xl primary-gradient flex items-center justify-center">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <span className="text-5xl font-bold text-muted/20">{step.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-dark-200">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { FileText, Video, TrendingUp, Sparkles, Target, Shield } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "ATS Score Checker",
    description: "Get instant feedback on your resume's ATS compatibility with detailed scoring and suggestions.",
    color: "text-primary",
  },
  {
    icon: Video,
    title: "AI Mock Interviews",
    description: "Practice with AI-powered mock interviews tailored to your target role and industry.",
    color: "text-accent",
  },
  {
    icon: TrendingUp,
    title: "Career Analytics",
    description: "Track your application progress and optimize your job search strategy with data insights.",
    color: "text-primary",
  },
  {
    icon: Sparkles,
    title: "Smart Optimization",
    description: "AI-powered suggestions to improve your resume content and keyword optimization.",
    color: "text-accent",
  },
  {
    icon: Target,
    title: "Role Matching",
    description: "Get personalized recommendations based on your skills and career goals.",
    color: "text-primary",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data is encrypted and secure. We never share your information with third parties.",
    color: "text-accent",
  },
];

export const Features = () => {
  return (
    <section id="features" className="container mx-auto px-4 py-20 max-w-[1200px]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Powerful{" "}
            <span className="text-gradient">
              Features
            </span>
          </h2>
          <p className="text-xl text-dark-200 max-w-2xl mx-auto">
            Everything you need to ace your job search in one place
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <Card className="bg-white rounded-2xl border-2 border-border h-full hover:border-primary/50 transition-all hover:scale-105 hover:shadow-lg">
                  <CardContent className="p-8 space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#486faf] flex items-center justify-center">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold">{feature.title}</h3>
                    <p className="text-dark-200 leading-relaxed">{feature.description}</p>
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


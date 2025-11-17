import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { ArrowRight, ScanText, Upload, Video } from "lucide-react";
import { Highlighter } from "./ui/highlighter"

export const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="main-section container mx-auto  max-w-[1200px]">
      <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="inline-block">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-border text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6b8dc5] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6b8dc5]"></span>
            </span>
            AI-Powered Career Tools
          </span>
        </div>
        <div className="text-4xl md:text-5xl font-semibold max-w-4xl flex items-center justify-center leading-tight gap-2"> 
        <p>
          Boost Your Career with {" "}
          <Highlighter action="highlight" color="#6b8dc5">
           - AI
          </Highlighter>
          {" "}
        
          <Highlighter action="underline" color="#87CEFA">
            Resume Checker
          </Highlighter> 
            &nbsp;
            {"&"}
            &nbsp;
          <Highlighter action="underline" color="#FF9800">
             Mock Interviews
          </Highlighter>
        </p>
        </div>
        <p className="text-sm md:text-lg text-dark-200 max-w-3xl mx-auto">
          Review your submissions and check AI-powered feedback. Optimize your resume for ATS systems and practice with mock interviews.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button size="lg" onClick={()=>navigate('/home')} className="text-lg px-8 py-6 rounded-full bg-[#486faf] hover:bg-[#5a76a2] text-white shadow-lg hover:shadow-xl transition-all hover:scale-105">
            <ScanText className="mr-2 h-5 w-5" />
            Resume Checker
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full bg-white hover:bg-gray-50 hover:scale-105 transition-all border-2">
            <Video className="mr-2 h-5 w-5" />
            Try Mock Interview
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-3xl mx-auto">
          {[
            { value: "98%", label: "Accuracy Rate" },
            { value: "50K+", label: "Resumes Analyzed" },
            { value: "10K+", label: "Mock Interviews" },
            { value: "4.9/5", label: "User Rating" },
          ].map((stat, index) => (
            <div key={index} className="space-y-2 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-dark-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


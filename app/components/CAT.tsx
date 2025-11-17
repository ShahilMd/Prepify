import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { Card } from "./ui/card";

export const CTA = () => {
  return (
    <section className="container mx-auto px-4 py-20 max-w-[1200px]">
      <Card className="max-w-5xl mx-auto bg-white rounded-2xl border-2 border-border overflow-hidden animate-scale-in">
        <div className="p-12 md:p-16 text-center space-y-8 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-lightBlue-100/30 animate-float" />
          <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-lightBlue-200/50 rounded-full blur-3xl animate-float" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to{" "}
              <span className="text-gradient">
                Boost Your Career?
              </span>
            </h2>
            <p className="text-xl text-dark-200 max-w-2xl mx-auto">
              Join thousands of job seekers who have improved their resumes and interview skills with PREPIFY
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button size="lg" className="text-lg px-8 py-6 rounded-full bg-[#486faf] text-white shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full bg-white hover:bg-gray-50 hover:scale-105 transition-all border-2">
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
};

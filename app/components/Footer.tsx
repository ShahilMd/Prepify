import { Link } from "react-router";

export const Footer = () => {
 return (
    <footer className="border-t border-border bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 py-12 max-w-[1200px]">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
           <Link to={'/'}>
            <img className="w-30" src="./images/logo.png"/>
           </Link>
            <p className="text-dark-200 mt-3">
              AI-powered tools to help you land your dream job.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-dark-200">
              <li><a href="#" className="hover:text-foreground transition-colors">ATS Checker</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Mock Interview</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Resume Builder</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-dark-200">
              <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-dark-200">
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-dark-200">
          <p>&copy; 2024 PREPIFY. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};


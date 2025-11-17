import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { usePuterStore } from "~/lib/puter";
import Navbar from "./Navbar";
import { Link } from "react-router";

export const Header = () => {
  const {auth} = usePuterStore();

  const signinHandler = () => {
    auth.signIn();
  }
  return (

   <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 max-w-[1200px]">
          <div className="flex items-center justify-between h-20 px-6">
            <div className="flex items-center gap-8">
                <Link to="/">
                <img className="w-25" src="./images/logo.png"/>
                </Link>
              <nav className="hidden md:flex items-center gap-6">
                <a href="#features" className="text-dark-200 hover:text-foreground transition-colors">
                  Features
                </a>
                <a href="#how-it-works" className="text-dark-200 hover:text-foreground transition-colors">
                  How It Works
                </a>
                <a href="#pricing" className="text-dark-200 hover:text-foreground transition-colors">
                  Pricing
                </a>
              </nav>
            </div>
            
            {auth.isAuthenticated ? <div>
              <button onClick={() => auth.signOut()} className="logout-button">
                Logout
              </button>
            </div> : <div className="flex items-center gap-3">
              <Button onClick={signinHandler} variant="ghost" className="hidden md:inline-flex">
                Sign In
              </Button>
              <Button onClick={signinHandler} className="rounded-full bg-[#6b8dc5] hover:bg-[#4f668c] text-white">
                Login
              </Button>
            </div>}
          </div>
        </div>
  </header>
  );
};


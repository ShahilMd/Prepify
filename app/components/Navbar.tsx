import { useEffect } from "react";
import {Link, useNavigate} from "react-router";
import { usePuterStore } from "~/lib/puter";
import { Button } from "./ui/button";

const Navbar = () => {
     const { auth } = usePuterStore();
    const navigate = useNavigate();
     const logutHandler =async () => {
        await auth.signOut();
        navigate('/')
     }
    useEffect(() => {
        auth.checkAuthStatus();
    }, []);
    
    return (
        
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 max-w-[1200px]">
          <div className="flex items-center justify-between h-20 px-6">
            <div className="flex items-center gap-8">
                <Link to="/">
                <p className="text-2xl font-bold text-gradient">RESUMIND</p>
                </Link>
            </div>
            
             <div className="flex items-center gap-4 ">
                <button onClick={()=>navigate('/upload')} className="primary-button w-fit hover:shadow-lg transition-all">
                    Upload Resume
                </button>
              <button onClick={logutHandler} className="logout-button w-fit hover:shadow-lg transition-all">
                Logout
              </button>
            </div> 
          </div>
        </div>
  </header>

        
    )
}
export default Navbar

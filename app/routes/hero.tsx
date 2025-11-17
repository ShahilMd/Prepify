import { useEffect } from "react";
import { useNavigate } from "react-router";
import { CTA } from "~/components/CAT";
import { Features } from "~/components/Features";
import { Footer } from "~/components/Footer";
import { Header } from "~/components/Header";
import { Hero } from "~/components/Hero";
import { HowItWorks } from "~/components/HowItWorks";
import { usePuterStore } from "~/lib/puter";



const hero = () => {
  const navigate = useNavigate();
  const {auth} = usePuterStore()
  // useEffect(() => {
  //   if(auth.isAuthenticated) navigate('/home')
  // },[auth.isAuthenticated])
  return (

    <div className=" min-h-screen mt-20 flex flex-col gap-20">
      <Header />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
};

export default hero;

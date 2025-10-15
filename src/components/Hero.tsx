import { ChevronDown } from "lucide-react";
import profileImg from "@assets/stock_images/professional_medical_695e6f64.jpg";

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto max-w-4xl px-4 py-20 text-center">
        <div className="mb-8">
          <img
            src={profileImg}
            alt="Rahul Rajesh Mhatre"
            className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-border"
            data-testid="img-profile"
          />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight" data-testid="text-name">
          Rahul Rajesh Mhatre
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-3" data-testid="text-title">
          First Year MBBS Student
        </p>
        
        <p className="text-lg text-muted-foreground mb-8" data-testid="text-college">
          Seth G. S. Medical College and KEM Hospital, Mumbai
        </p>
        
        <p className="text-base max-w-2xl mx-auto text-muted-foreground mb-12" data-testid="text-tagline">
          Medicine is like solving a detective mystery—observing clues, thinking critically, and reaching the right conclusion to heal.
        </p>

        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover-elevate p-2 rounded-full"
          aria-label="Scroll to content"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </button>
      </div>
    </section>
  );
}

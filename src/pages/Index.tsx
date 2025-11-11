import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";

const Index = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      
      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <p className="text-muted-foreground text-lg font-light mb-2">
            © {currentYear} Avinash Balaji
          </p>
          <p className="gradient-text font-medium">
            Securing the digital world, one system at a time
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

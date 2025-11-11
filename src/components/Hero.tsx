import { Mail, Phone, Linkedin, MapPin, Shield, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const stats = [
    { icon: Shield, label: "Years Experience", value: "4+" },
    { icon: Award, label: "Certifications", value: "6+" },
    { icon: Users, label: "Incidents Analyzed", value: "3000+" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="max-w-6xl w-full relative z-10">
        <div className="glass-strong rounded-3xl p-8 md:p-16 border-gradient animate-fade-in">
          <div className="text-center space-y-8">
            {/* Avatar with enhanced styling */}
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-50 animate-float" />
              <div className="relative h-40 w-40 mx-auto mb-6 rounded-full glass-strong border-2 border-primary/30 overflow-hidden">
                <img 
                  src="/Avi Image.jpg" 
                  alt="Avinash Balaji" 
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
            </div>
            
            <div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-4 font-display">
                Avinash <span className="gradient-text">Balaji</span>
              </h1>
              
              <div className="flex items-center justify-center gap-3 text-xl md:text-2xl text-muted-foreground">
                <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
                <span className="font-medium">Cybersecurity Analyst</span>
                <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-light">
              Dedicated Security Operations Center (SOC) Analyst with expertise in <span className="text-primary font-medium">threat detection</span>, 
              <span className="text-primary font-medium"> incident response</span>, and <span className="text-primary font-medium">SIEM monitoring</span>. 
              Experienced in Splunk, Microsoft Sentinel, and security infrastructure management. Passionate about protecting digital assets and staying ahead of evolving cyber threats.
            </p>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass rounded-xl p-4 hover:glass-strong transition-all duration-300 group">
                  <stat.icon className="h-6 w-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl font-bold gradient-text font-display">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 pt-6">
              <a href="tel:+353899539820">
                <Button size="lg" className="glow-hover group">
                  <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform glow-accent" />
                  <span className="font-medium">Get in Touch</span>
                </Button>
              </a>
              <a href="tel:+353899539820">
                <Button size="lg" variant="outline" className="glass glow-hover group border-border/50">
                  <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform glow-accent" />
                  <span className="font-medium">Call Me</span>
                </Button>
              </a>
              <a href="https://www.linkedin.com/in/avinashbalaji" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="glass glow-hover group border-border/50">
                  <Linkedin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform glow-accent" />
                  <span className="font-medium">LinkedIn</span>
                </Button>
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 text-muted-foreground pt-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm">Ireland</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

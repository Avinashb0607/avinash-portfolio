import { Heart, Target, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Target,
      title: "Passionate Defender",
      description: "Dedicated to protecting digital infrastructure and staying ahead of evolving cyber threats with proactive threat intelligence and incident response."
    },
    {
      icon: Zap,
      title: "Technical Excellence",
      description: "Expert in SIEM platforms like Splunk and Microsoft Sentinel, with deep knowledge of security operations, network infrastructure, and system administration."
    },
    {
      icon: Heart,
      title: "Continuous Learner",
      description: "Committed to professional growth through certifications, real-world incident handling, and mentoring junior analysts to elevate team capabilities."
    }
  ];

  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-40 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <p className="text-primary font-semibold text-lg mb-4">WELCOME TO MY PROFILE</p>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Hi, I'm Avinash Balaji, a dedicated cybersecurity professional with 4+ years of hands-on experience in Security Operations Center (SOC) environments. 
            My journey in cybersecurity has been driven by a passion for protecting digital assets and understanding the ever-evolving threat landscape. 
            I specialize in threat detection, incident response, and security infrastructure management, with expertise in industry-leading SIEM platforms.
            <span className="text-primary font-semibold"> Currently, I'm actively doing threat hunting, IOC analysis, and security automation to keep my organization secure from emerging cyber threats.</span>
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="glass-strong rounded-2xl p-8 border-gradient hover:scale-[1.02] transition-all duration-500 animate-slide-in-right group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="glass rounded-xl p-4 w-fit mb-6 group-hover:glow-accent transition-all duration-500">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-foreground/80 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Key Facts */}
        <div className="glass-strong rounded-3xl p-8 md:p-12 border-gradient">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 font-display">My Journey</h3>
          
          <div className="space-y-6">
            <div className="flex gap-6 group">
              <div className="hidden md:flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">Career Path</h4>
                <p className="text-foreground/80 leading-relaxed font-light">
                  Started my career in IT network support and system administration, then transitioned into cybersecurity where I discovered my true passion. 
                  Over the years, I've progressed from entry-level support roles to specialized SOC analyst positions with increasing responsibilities in threat detection and incident response.
                </p>
              </div>
            </div>

            <div className="flex gap-6 group">
              <div className="hidden md:flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">Technical Expertise</h4>
                <p className="text-foreground/80 leading-relaxed font-light">
                  Proficient in SIEM platforms (Splunk, Microsoft Sentinel), network security, Active Directory administration, and security infrastructure management. 
                  I'm experienced in conducting threat hunting, vulnerability assessments, and developing security policies and procedures.
                </p>
              </div>
            </div>

            <div className="flex gap-6 group">
              <div className="hidden md:flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">What Drives Me</h4>
                <p className="text-foreground/80 leading-relaxed font-light">
                  I'm motivated by the challenge of staying ahead of cyber threats and the opportunity to make a real impact in protecting organizations. 
                  I believe in continuous learning, mentoring junior analysts, and contributing to a security culture that prioritizes both protection and innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

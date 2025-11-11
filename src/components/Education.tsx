import { GraduationCap, Award, BookOpen, Trophy } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "M.Sc in Cybersecurity",
      institution: "Atlantic Technological University",
      location: "Letterkenny, Ireland",
      period: "Sep 2022 - May 2023",
      score: "73%",
      grade: "First Class Honours",
      modules: [
        "Secure Infrastructure",
        "Threat Management",
        "Information Security Management",
        "Cryptographic and Forensic Analysis"
      ],
      projects: [
        "Risk Management Framework Implementation",
        "Compliance Report Analysis",
        "LAN Design with Packet Analysis",
        "Encryption Protocol Comparison Study"
      ]
    },
    {
      degree: "B.Tech in Information Technology",
      institution: "Hindusthan Institute of Technology",
      location: "Coimbatore, India",
      period: "Aug 2017 - May 2021",
      score: "81%",
      grade: "Distinction",
      modules: [
        "Operating System",
        "Cryptography & Network Security",
        "Database Management System",
        "Data Structures & Algorithms",
        "Software Development Lifecycle"
      ]
    }
  ];

  const certifications = [
    { name: "Microsoft Certified: Security Operations Analyst Associate (SC-200)", issuer: "Microsoft", featured: true },
    { name: "RedHat Certified System Administrator (RHCSA)", issuer: "RedHat", featured: true },
    { name: "Introduction to Cybersecurity Tools and Cyber Attacks", issuer: "Coursera" },
    { name: "Technical Support Fundamentals", issuer: "Google (Coursera)" },
    { name: "Networking Foundations: Networking Basics", issuer: "LinkedIn Learning" },
    { name: "Nmap for Ethical Hackers", issuer: "Udemy" }
  ];

  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            Education & <span className="gradient-text">Credentials</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-light">
            Academic excellence and professional certifications
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {education.map((edu, index) => (
            <div 
              key={index} 
              className="glass-strong rounded-3xl p-8 border-gradient hover:scale-[1.02] transition-all duration-500 animate-slide-in-right"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="glass rounded-2xl p-4 mt-1 glow-accent">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 font-display leading-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-primary font-semibold text-lg mb-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.location}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="glass px-4 py-2 rounded-full font-bold text-lg gradient-text">
                    {edu.score}
                  </div>
                  <span className="text-xs text-primary px-2 py-0.5 glass rounded-full">{edu.grade}</span>
                </div>
              </div>

              <div className="glass px-4 py-2 rounded-full text-sm font-medium mb-6 inline-flex items-center gap-2">
                <Trophy className="h-4 w-4 text-primary" />
                {edu.period}
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <h4 className="text-sm font-semibold">Key Modules</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {edu.modules.map((module, idx) => (
                      <span key={idx} className="text-xs glass px-3 py-2 rounded-lg border border-border/30 hover:border-primary/30 transition-colors">
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
                
                {edu.projects && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="h-4 w-4 text-primary" />
                      <h4 className="text-sm font-semibold">Academic Projects</h4>
                    </div>
                    <div className="space-y-2">
                      {edu.projects.map((project, idx) => (
                        <div key={idx} className="text-xs glass px-3 py-2 rounded-lg border border-border/30 hover:glass-strong transition-all">
                          • {project}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="glass-strong rounded-3xl p-8 md:p-12 border-gradient animate-fade-in">
          <div className="flex items-center gap-3 mb-8">
            <div className="glass rounded-2xl p-4 glow">
              <Award className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-3xl font-bold font-display">Professional Certifications</h3>
              <p className="text-muted-foreground text-sm mt-1">Industry-recognized credentials</p>
            </div>
          </div>
          
          <div className="space-y-3">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className={`flex items-center gap-4 glass-strong p-5 rounded-xl transition-all duration-300 group ${
                  cert.featured ? 'border border-primary/30 glow' : 'hover:glass'
                }`}
              >
                <div className={`${cert.featured ? 'text-primary' : 'text-muted-foreground'} group-hover:scale-110 transition-transform`}>
                  {cert.featured ? '🏆' : '✓'}
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${cert.featured ? 'text-primary' : ''}`}>
                    {cert.name}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</div>
                </div>
                {cert.featured && (
                  <span className="text-xs glass px-3 py-1 rounded-full text-primary border border-primary/30">
                    Featured
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

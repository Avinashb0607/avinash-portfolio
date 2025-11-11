import { Github, ExternalLink, Code2, Database, Shield, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "IOC Hunting & Threat Intelligence Platform",
      description: "Developed an automated IOC (Indicators of Compromise) hunting platform that correlates threat intelligence data with internal security logs to identify potential compromises and threats.",
      category: "Threat Intelligence",
      icon: Search,
      highlights: [
        "Automated IOC correlation across Microsoft Sentinel logs",
        "Real-time threat intelligence integration",
        "Machine learning-based anomaly detection",
        "KB article generation for rapid incident response"
      ],
      tags: ["Microsoft Sentinel", "Microsoft Defender", "Python", "Threat Intelligence"],
      status: "Active"
    },
    {
      title: "Security Incident Response Automation",
      description: "Created automation workflows for incident response processes, reducing MTTR (Mean Time To Respond) by 40% through intelligent alert routing and automated enrichment.",
      category: "Automation",
      icon: Code2,
      highlights: [
        "Automated alert enrichment and contextualization",
        "Intelligent ticket routing based on threat severity",
        "Playbook execution for containment procedures",
        "Metrics dashboard for incident tracking"
      ],
      tags: ["Python", "Splunk", "Incident Response", "Automation"],
      status: "Deployed"
    },
    {
      title: "Network Security Monitoring Dashboard",
      description: "Built a comprehensive security monitoring dashboard in Microsoft Sentinel that provides real-time visibility into network traffic, user behavior, and potential security threats.",
      category: "Monitoring",
      icon: Database,
      highlights: [
        "Real-time network traffic analysis",
        "User behavior analytics (UBA)",
        "Anomalous activity detection",
        "Compliance reporting and audit trails"
      ],
      tags: ["Microsoft Sentinel", "KQL", "Security Monitoring", "Analytics"],
      status: "Deployed"
    },
    {
      title: "Vulnerability Assessment Automation",
      description: "Developed an automated vulnerability scanning and remediation tracking system using Nessus and custom scripts to identify, track, and report on security vulnerabilities.",
      category: "Vulnerability Management",
      icon: Shield,
      highlights: [
        "Automated Nessus scan scheduling",
        "Vulnerability prioritization engine",
        "Remediation tracking and verification",
        "Executive reporting and risk scoring"
      ],
      tags: ["Nessus", "Python", "Vulnerability Management", "Reporting"],
      status: "Active"
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <p className="text-primary font-semibold text-lg mb-4">IOC HUNTING & SECURITY PROJECTS</p>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Showcasing real-world security projects including IOC hunting platforms, threat intelligence automation, 
            and incident response systems that have made a tangible impact on organizational security posture.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon;
            return (
              <article
                key={index}
                className="glass-strong rounded-2xl p-8 border-gradient hover:scale-[1.02] transition-all duration-500 animate-slide-in-right group flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="glass rounded-xl p-3 group-hover:glow-accent transition-all duration-500">
                    <ProjectIcon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="glass px-3 py-1 rounded-full text-xs font-semibold">
                    <span className={`${project.status === 'Active' ? 'text-green-400' : 'text-blue-400'}`}>
                      ● {project.status}
                    </span>
                  </span>
                </div>

                {/* Title and Category */}
                <h3 className="text-xl font-bold mb-2 font-display group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-primary/80 font-medium mb-3">{project.category}</p>

                {/* Description */}
                <p className="text-foreground/80 leading-relaxed font-light mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="mb-4">
                  <p className="text-sm font-semibold mb-2">Key Features:</p>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-foreground/70 flex items-start gap-2">
                        <span className="text-primary mt-1">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="glass px-3 py-1 rounded-full text-xs text-primary/90 border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-border/20">
                  <Button size="sm" className="flex-1 glass-strong glow-hover group/btn">
                    <Code2 className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                    View Code
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 glass">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Details
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="glass-strong rounded-2xl p-8 md:p-12 border-gradient text-center">
          <h3 className="text-2xl font-bold mb-4 font-display">Interested in collaborating?</h3>
          <p className="text-foreground/80 mb-6 max-w-2xl mx-auto">
            I'm always interested in discussing cybersecurity challenges and exploring new opportunities to improve security operations and threat detection.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:avinashb0607@gmail.com">
              <Button size="lg" className="glow-hover">
                Get In Touch
              </Button>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="glass">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

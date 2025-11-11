import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Skills = () => {
  const skillCategories = [
    {
      title: "Security Tools & SIEM",
      proficiency: 95,
      skills: ["Splunk", "Microsoft Sentinel", "Microsoft Defender XDR", "Nessus", "Wireshark", "Crowdstrike Falcon", "Cisco ISE", "Cisco Umbrella"],
      featured: true
    },
    {
      title: "Programming & Scripting",
      proficiency: 85,
      skills: ["Python", "PyCharm", "Bash Scripting", "PowerShell"]
    },
    {
      title: "Networking & Infrastructure",
      proficiency: 90,
      skills: ["Nmap", "Cisco Packet Tracer", "Spiceworks", "VMware", "Tetonika RMS", "OpenVPN", "DrayTek Routers", "DNS Management"]
    },
    {
      title: "ITSM & Ticketing",
      proficiency: 88,
      skills: ["Jira", "ServiceNow", "ITIL Framework"]
    },
    {
      title: "Threat Analysis & Intelligence",
      proficiency: 92,
      skills: ["BrowserLink", "Any.run", "IOC Hunting", "Forensic Analysis", "Threat Intelligence"]
    },
    {
      title: "Enterprise & Cloud Systems",
      proficiency: 87,
      skills: ["Active Directory", "Office 365 Admin", "Google Workspace Admin", "Salesforce", "Windows Server 2019", "Azure AD"]
    },
    {
      title: "Operating Systems",
      proficiency: 90,
      skills: ["Linux (RedHat, Ubuntu)", "Windows Server", "Windows 10/11"]
    },
    {
      title: "Additional Tools",
      proficiency: 82,
      skills: ["Elastic Stack", "VMware ESXi", "Git", "Visual Studio Code"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-light">
            Comprehensive arsenal of cybersecurity tools and technologies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title} 
              className={`glass rounded-2xl p-6 md:p-8 hover:glass-strong transition-all duration-500 group animate-slide-in-right ${
                category.featured ? 'lg:col-span-2 border-gradient' : ''
              }`}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 font-display group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <Progress value={category.proficiency} className="h-2 flex-1" />
                    <span className="text-sm font-semibold text-primary min-w-[3rem]">
                      {category.proficiency}%
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="glass hover:glass-strong hover:scale-105 transition-all duration-300 cursor-default px-4 py-2 text-sm border border-border/30 hover:border-primary/30"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>

              {category.featured && (
                <div className="mt-4 pt-4 border-t border-border/30">
                  <p className="text-sm text-muted-foreground font-light">
                    Primary toolkit for Security Operations Center (SOC) operations and threat detection
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Methodology Section */}
        <div className="mt-12 glass-strong rounded-2xl p-8 border-gradient">
          <h3 className="text-2xl font-bold mb-6 text-center font-display">
            Professional <span className="gradient-text">Methodology</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-xl p-6">
              <h4 className="font-semibold text-lg mb-3 text-primary">Development Approach</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Agile methodology with continuous integration and iterative improvement processes
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h4 className="font-semibold text-lg mb-3 text-primary">Service Management</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                ITIL best practices for incident, problem, and change management workflows
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

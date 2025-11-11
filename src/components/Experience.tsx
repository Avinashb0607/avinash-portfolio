import { Briefcase, TrendingUp, Shield, Clock } from "lucide-react";
import { useMemo } from "react";

const Experience = () => {
  const currentDate = useMemo(() => new Date(), []);

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : currentDate;
    
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    if (end.getDate() >= start.getDate()) {
      months++;
    }
    
    if (months >= 12) {
      years++;
      months -= 12;
    }
    
    if (years === 0) return `${months} month${months === 1 ? '' : 's'}`;
    if (months === 0) return `${years} year${years === 1 ? '' : 's'}`;
    return `${years} year${years === 1 ? '' : 's'} ${months} month${months === 1 ? '' : 's'}`;
  };

  const experiences = useMemo(() => [
    {
      title: "SOC Analyst",
      company: "Tata Consultancy Services",
      location: "Letterkenny, Ireland",
      period: "May 2024 – Present",
      startDate: "2024-05-01",
      endDate: null,
      type: "Full-time",
      highlights: [
        "Monitor security consoles including Splunk and Sentinel SIEM to identify threats and investigate security alerts",
        "Conduct IOC hunting and threat intelligence analysis, documenting findings in internal KB articles for rapid incident response",
        "Mentor and train L1 analysts using real-world IOC cases and lead simulation exercises to enhance team capabilities",
        "Follow ITIL framework practices for incident management, problem management, and change management processes"
      ],
      metrics: [
        { label: "Incidents Analyzed", value: "3000+" },
        { label: "KB Articles", value: "80+" },
        { label: "Team Training", value: "L1 Analyst" }
      ]
    },
    {
      title: "Level 2 IT Network Support Technician",
      company: "Kelsius",
      location: "Falcarragh, Ireland",
      period: "Oct 2023 – May 2024",
      startDate: "2023-10-01",
      endDate: "2024-05-03",
      type: "Full-time",
      highlights: [
        "Managed Active Directory administration including user accounts, group policies, and security settings across the organization",
        "Configured and maintained DrayTek routers, VPN connections, and OpenVPN infrastructure for secure remote access",
        "Implemented and maintained IoT solutions using Things Lab devices while ensuring robust data security measures",
        "Administered firewall rules, network security policies, and performed ongoing network optimization"
      ],
      metrics: [
        { label: "Tickets Resolved", value: "800+" },
        { label: "Network Uptime", value: "99.8%" },
        { label: "IoT Devices", value: "350+" }
      ]
    },
    {
      title: "ICT Technician",
      company: "Loreto Community School",
      location: "Milford, Ireland",
      period: "Feb 2023 – Oct 2023",
      startDate: "2023-02-01",
      endDate: "2023-10-02",
      type: "Contract",
      highlights: [
        "Maintained and administered Windows Server environments (2008-2022) ensuring system reliability and security",
        "Developed and deployed Group Policy Objects (GPOs) across multiple domains to enforce security policies",
        "Created and updated runbooks for incident handling procedures with comprehensive troubleshooting guides",
        "Provided technical support and system troubleshooting in high-pressure educational environments"
      ],
      metrics: [
        { label: "Systems Managed", value: "200+" },
        { label: "GPOs Created", value: "25+" },
        { label: "Users Supported", value: "500+" }
      ]
    },
    {
      title: "SOC Analyst",
      company: "Everflint E-Commerce",
      location: "Salem, India",
      period: "Jun 2021 – Aug 2022",
      startDate: "2021-06-01",
      endDate: "2022-08-31",
      type: "Full-time",
      highlights: [
        "Investigated and analyzed security alerts in Splunk SIEM to identify intrusions, DDoS attacks, and security incidents",
        "Performed comprehensive vulnerability assessments using Nessus and coordinated remediation programs",
        "Led incident response activities including identification, containment, eradication, and recovery phases",
        "Developed and documented standard operating procedures (SOPs) for security operations and incident handling"
      ],
      metrics: [
        { label: "Threats Analyzed", value: "1500+" },
        { label: "Vulnerabilities Fixed", value: "400+" },
        { label: "SOPs Created", value: "100+" }
      ]
    }
  ], []);

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-light">
            Building secure systems and protecting digital infrastructure
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <article 
              key={`${exp.company}-${exp.startDate}`}
              className="glass-strong rounded-3xl p-6 md:p-10 border-gradient hover:scale-[1.01] transition-all duration-500 animate-slide-in-right group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                <div className="flex items-start gap-4 flex-1">
                  <div className="glass rounded-2xl p-4 mt-1 group-hover:glow-accent transition-all duration-500">
                    <Briefcase className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2 font-display group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-primary font-semibold text-lg mb-1">{exp.company}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <span>{exp.location}</span>
                      <span>•</span>
                      <span className="glass px-2 py-0.5 rounded-full text-xs">{exp.type}</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col items-start lg:items-end gap-2">
                  <div className="glass px-5 py-2 rounded-full font-medium text-sm flex items-center gap-2 border border-primary/20">
                    <Clock className="h-4 w-4 text-primary" />
                    {exp.period}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {calculateDuration(exp.startDate, exp.endDate)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {exp.metrics.map((metric, idx) => (
                  <div key={idx} className="glass rounded-xl p-4 text-center hover:glass-strong transition-all duration-300">
                    <div className="text-2xl md:text-3xl font-bold gradient-text mb-1 font-display">
                      {metric.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{metric.label}</div>
                  </div>
                ))}
              </div>
              
              <ul className="space-y-3">
                {exp.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 group/item">
                    <TrendingUp className="h-4 w-4 text-primary mt-1.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                    <span className="text-foreground/90 leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 glass-strong rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold font-display">Career Progression</span>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            <span className="text-primary font-semibold">4+ years</span> of hands-on experience in cybersecurity operations, 
            progressing from network security to specialized SOC analyst roles with increasing responsibilities in 
            threat detection and incident response.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
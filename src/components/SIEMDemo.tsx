import { BarChart3, Activity, AlertTriangle, TrendingUp } from "lucide-react";

const SIEMDemo = () => {
  return (
    <section className="min-h-screen bg-black text-white p-8 relative overflow-hidden">
      {/* Grid background like a SIEM dashboard */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,100,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,100,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 border-b border-green-500/30 pb-8">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="h-8 w-8 text-green-400" />
            <span className="text-green-400 font-mono text-sm">SECURITY_OPERATIONS_CENTER_v2.1</span>
          </div>
          <h1 className="text-6xl font-bold mb-2 font-mono">
            <span className="text-green-400">Avinash Balaji</span>
            <span className="text-green-500"> // SOC_ANALYST</span>
          </h1>
          <p className="text-green-400/70 font-mono text-sm">
            $ Active Threat Hunting | IOC Analysis | Security Automation
          </p>
        </div>

        {/* Live Metrics */}
        <div className="grid grid-cols-4 gap-4 mb-12">
          {[
            { label: "INCIDENTS_ANALYZED", value: "3000+", status: "ACTIVE" },
            { label: "ALERTS_PROCESSED", value: "50K+", status: "ACTIVE" },
            { label: "THREATS_MITIGATED", value: "150+", status: "ACTIVE" },
            { label: "UPTIME", value: "99.8%", status: "ACTIVE" }
          ].map((metric) => (
            <div key={metric.label} className="border border-green-500/50 bg-black/50 p-4 backdrop-blur">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-xs font-mono">{metric.status}</span>
              </div>
              <div className="text-2xl font-bold font-mono text-white mb-1">{metric.value}</div>
              <div className="text-green-400/60 text-xs font-mono">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Main Dashboard */}
        <div className="grid grid-cols-2 gap-6 mb-12">
          {/* Console Window 1 */}
          <div className="border border-green-500/50 bg-black/50 backdrop-blur rounded">
            <div className="bg-green-500/10 border-b border-green-500/30 px-4 py-3 flex items-center gap-2">
              <Activity className="h-4 w-4 text-green-400" />
              <span className="text-green-400 font-mono text-sm">THREAT_INTELLIGENCE.log</span>
            </div>
            <div className="p-6 font-mono text-sm">
              <div className="text-green-400/70">
                <div>$ cat threat_hunting_status.sh</div>
                <div className="mt-4 text-green-400">
                  <div>→ IOC Hunting Platform: OPERATIONAL</div>
                  <div>→ Sentinel Integration: CONNECTED</div>
                  <div>→ Defender Sync: SYNCED</div>
                  <div>→ Last Threat Detected: 2 hours ago</div>
                  <div>→ Response Time: 4.2 minutes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Console Window 2 */}
          <div className="border border-green-500/50 bg-black/50 backdrop-blur rounded">
            <div className="bg-green-500/10 border-b border-green-500/30 px-4 py-3 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-green-400" />
              <span className="text-green-400 font-mono text-sm">SECURITY_ALERTS.log</span>
            </div>
            <div className="p-6 font-mono text-sm">
              <div className="text-green-400/70">
                <div>$ tail -f security_events.log</div>
                <div className="mt-4 space-y-2 text-green-400 text-xs">
                  <div>[2025-11-11 14:32:45] THREAT_DETECTED: Suspicious IP 192.168.x.x</div>
                  <div>[2025-11-11 14:31:22] ALERT_RESOLVED: Phishing attempt blocked</div>
                  <div>[2025-11-11 14:30:10] IOC_MATCHED: File hash identified</div>
                  <div>[2025-11-11 14:29:45] AUTOMATION_TRIGGERED: Incident playbook</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Projects as System Modules */}
        <div className="border border-green-500/50 bg-black/50 backdrop-blur rounded mb-12">
          <div className="bg-green-500/10 border-b border-green-500/30 px-4 py-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span className="text-green-400 font-mono text-sm">DEPLOYED_MODULES</span>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: "IOC_HUNTING_PLATFORM", status: "RUNNING", uptime: "45d" },
                { name: "INCIDENT_RESPONSE_AUTO", status: "RUNNING", uptime: "32d" },
                { name: "SENTINEL_DASHBOARD", status: "RUNNING", uptime: "60d" },
                { name: "VULN_ASSESSMENT", status: "RUNNING", uptime: "28d" }
              ].map((module) => (
                <div key={module.name} className="border border-green-500/30 p-4 bg-black/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-green-400">{module.name}</span>
                    <span className="flex items-center gap-1 text-xs">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-green-400">{module.status}</span>
                    </span>
                  </div>
                  <div className="text-xs text-green-400/60 font-mono">Uptime: {module.uptime}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Command */}
        <div className="border border-green-500/50 bg-black/50 backdrop-blur rounded p-6 text-center">
          <div className="text-green-400 font-mono text-sm">
            <div>$ connect_with_me --channel all</div>
            <div className="mt-4 text-green-400/70">
              <div>📞 Phone: +353 8995 39820</div>
              <div>💼 LinkedIn: /in/avinashbalaji</div>
              <div>📧 Email: avinashb0607@gmail.com</div>
              <div className="mt-4 text-xs">Connection established ✓</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SIEMDemo;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Cloud, 
  Cpu, 
  Database, 
  Shield, 
  Zap, 
  Download, 
  Moon, 
  Sun, 
  Layout, 
  Server, 
  Globe, 
  Bot, 
  ShoppingCart, 
  BarChart3, 
  Radio, 
  ChevronRight,
  Sparkles,
  Info,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import mermaid from 'mermaid';
import { jsPDF } from 'jspdf';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---

type AppType = 'web' | 'mobile' | 'ai' | 'iot' | 'enterprise';
type Traffic = 'low' | 'medium' | 'high';
type Provider = 'aws' | 'azure' | 'gcp' | 'multi';
type Budget = 'low' | 'medium' | 'high';
type Security = 'basic' | 'advanced' | 'enterprise';

interface ArchitectureData {
  title: string;
  diagram: string;
  explanation: string;
  services: { category: string; name: string; description: string }[];
  securityFeatures: string[];
}

// --- Constants & Templates ---

const TEMPLATES: Record<string, ArchitectureData> = {
  'ai': {
    title: 'AI Chatbot System',
    diagram: `graph TD
      User[User Client] --> LB[Load Balancer]
      LB --> App[API Gateway / Backend]
      App --> AI[AI Inference Service]
      AI --> LLM[LLM / Foundation Model]
      App --> DB[(Vector Database)]
      App --> Cache[Redis Cache]
      AI --> Storage[Object Storage - Training Data]`,
    explanation: 'A scalable AI chatbot architecture utilizing vector databases for RAG (Retrieval Augmented Generation) and high-performance inference endpoints.',
    services: [
      { category: 'Compute', name: 'Serverless Functions / Kubernetes', description: 'Handles API requests and orchestration.' },
      { category: 'AI/ML', name: 'Managed Inference Service', description: 'Hosts the LLM or AI models.' },
      { category: 'Database', name: 'Vector DB (Pinecone/Milvus)', description: 'Stores embeddings for semantic search.' }
    ],
    securityFeatures: ['API Key Management', 'Data Encryption at Rest', 'WAF Protection']
  },
  'web': {
    title: 'E-commerce Platform',
    diagram: `graph LR
      User[Customer] --> CDN[Global CDN]
      CDN --> LB[Load Balancer]
      LB --> Web[Web Servers]
      Web --> DB[(Relational DB)]
      Web --> S3[Object Storage]
      Web --> Pay[Payment Gateway]`,
    explanation: 'A robust e-commerce setup with global content delivery and high availability for transactional integrity.',
    services: [
      { category: 'Networking', name: 'CloudFront / Akamai', description: 'Global content delivery.' },
      { category: 'Compute', name: 'Auto-scaling Group', description: 'Dynamic scaling based on traffic.' },
      { category: 'Database', name: 'Managed SQL (RDS/Cloud SQL)', description: 'Relational data for orders and users.' }
    ],
    securityFeatures: ['SSL/TLS Encryption', 'PCI-DSS Compliance', 'DDoS Protection']
  },
  'iot': {
    title: 'Smart IoT Monitoring',
    diagram: `graph TD
      Devices[IoT Sensors] --> Hub[IoT Hub / Message Broker]
      Hub --> Stream[Stream Processor]
      Stream --> DB[(Time-Series DB)]
      Stream --> Alert[Alerting Service]
      DB --> Dash[Dashboard UI]`,
    explanation: 'Real-time telemetry processing architecture designed for high-velocity data ingestion and instant alerting.',
    services: [
      { category: 'IoT', name: 'IoT Core / Hub', description: 'Secure device connectivity.' },
      { category: 'Analytics', name: 'Stream Analytics', description: 'Real-time data processing.' },
      { category: 'Database', name: 'Time-Series DB (InfluxDB/Timestream)', description: 'Optimized for sensor data.' }
    ],
    securityFeatures: ['Device Certificates', 'Mutual TLS', 'IAM Policies']
  },
  'enterprise': {
    title: 'Big Data Analytics Pipeline',
    diagram: `graph LR
      Source[Data Sources] --> Ingest[Data Ingestion]
      Ingest --> Lake[Data Lake]
      Lake --> Warehouse[Data Warehouse]
      Warehouse --> BI[Business Intelligence]
      Lake --> Spark[Big Data Processing]`,
    explanation: 'Enterprise-grade data pipeline for processing massive datasets and generating actionable insights.',
    services: [
      { category: 'Storage', name: 'S3 / Data Lake Storage', description: 'Raw data persistence.' },
      { category: 'Warehouse', name: 'BigQuery / Snowflake / Redshift', description: 'Analytical querying.' },
      { category: 'Compute', name: 'Managed Spark/Hadoop', description: 'Distributed processing.' }
    ],
    securityFeatures: ['VPC Isolation', 'Role-based Access Control', 'Audit Logging']
  }
};

// --- Components ---

const Mermaid = ({ chart }: { chart: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && chart) {
      mermaid.initialize({ 
        startOnLoad: true, 
        theme: 'dark',
        securityLevel: 'loose',
        fontFamily: 'Inter'
      });
      mermaid.render('mermaid-svg', chart).then(({ svg }) => {
        if (ref.current) ref.current.innerHTML = svg;
      });
    }
  }, [chart]);

  return <div ref={ref} className="w-full flex justify-center overflow-x-auto py-8" />;
};

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [appType, setAppType] = useState<AppType>('web');
  const [traffic, setTraffic] = useState<Traffic>('medium');
  const [provider, setProvider] = useState<Provider>('aws');
  const [budget, setBudget] = useState<Budget>('medium');
  const [security, setSecurity] = useState<Security>('advanced');
  const [result, setResult] = useState<ArchitectureData | null>(null);

  // Toggle dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const generateArchitecture = () => {
    setLoading(true);
    // Simulate AI logic processing
    setTimeout(() => {
      // Simple logic to pick or modify a template based on inputs
      const base = TEMPLATES[appType] || TEMPLATES['web'];
      
      // Mock "AI" logic to customize the result
      const customized: ArchitectureData = {
        ...base,
        title: `${provider.toUpperCase()} ${base.title} (${security} Security)`,
        explanation: `${base.explanation} This architecture is optimized for ${traffic} traffic and a ${budget} budget on ${provider === 'multi' ? 'multiple cloud providers' : provider.toUpperCase()}.`
      };
      
      setResult(customized);
      setLoading(false);
      
      // Scroll to results
      window.scrollTo({ top: document.getElementById('results')?.offsetTop, behavior: 'smooth' });
    }, 1500);
  };

  const downloadReport = (format: 'pdf' | 'json') => {
    if (!result) return;

    if (format === 'json') {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", "architecture_report.json");
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
    } else {
      const doc = new jsPDF();
      doc.setFontSize(20);
      doc.text(result.title, 10, 20);
      doc.setFontSize(12);
      doc.text("Explanation:", 10, 35);
      doc.text(doc.splitTextToSize(result.explanation, 180), 10, 45);
      doc.text("Services:", 10, 80);
      result.services.forEach((s, i) => {
        doc.text(`- ${s.category}: ${s.name} (${s.description})`, 10, 90 + (i * 10));
      });
      doc.save("architecture_report.pdf");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-purple-500/30">
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-20" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b-0 rounded-none">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Cloud className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight hidden sm:block">
              Arch<span className="text-gradient">Gen AI</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <a 
              href="#generator" 
              className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="py-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-3 h-3" />
              Next-Gen Cloud Design
            </div>
            <h2 className="text-5xl sm:text-7xl font-display font-bold mb-6 leading-tight">
              Generate Your <br />
              <span className="text-gradient">Cloud Architecture</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
              Design enterprise-grade cloud systems in seconds. Our AI-driven engine suggests the best services, security patterns, and cost-effective layouts for your specific needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Multi-Cloud Ready
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Security First
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Cost Optimized
              </div>
            </div>
          </motion.div>
        </section>

        {/* Input Form Section */}
        <section id="generator" className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 sm:p-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <Layout className="w-4 h-4 text-blue-500" /> Application Type
                    </label>
                    <select 
                      value={appType} 
                      onChange={(e) => setAppType(e.target.value as AppType)}
                      className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      <option value="web">Web Application</option>
                      <option value="mobile">Mobile App Backend</option>
                      <option value="ai">AI / ML Project</option>
                      <option value="iot">IoT Monitoring System</option>
                      <option value="enterprise">Enterprise Data Pipeline</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-500" /> Expected Traffic
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['low', 'medium', 'high'] as Traffic[]).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTraffic(t)}
                          className={cn(
                            "py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                            traffic === t 
                              ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20" 
                              : "bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-cyan-500" /> Cloud Provider
                    </label>
                    <select 
                      value={provider} 
                      onChange={(e) => setProvider(e.target.value as Provider)}
                      className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      <option value="aws">Amazon Web Services (AWS)</option>
                      <option value="azure">Microsoft Azure</option>
                      <option value="gcp">Google Cloud Platform (GCP)</option>
                      <option value="multi">Multi-Cloud Strategy</option>
                    </select>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-purple-500" /> Budget Level
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['low', 'medium', 'high'] as Budget[]).map((b) => (
                        <button
                          key={b}
                          onClick={() => setBudget(b)}
                          className={cn(
                            "py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                            budget === b 
                              ? "bg-purple-500 text-white shadow-lg shadow-purple-500/20" 
                              : "bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800"
                          )}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-emerald-500" /> Security Level
                    </label>
                    <select 
                      value={security} 
                      onChange={(e) => setSecurity(e.target.value as Security)}
                      className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      <option value="basic">Basic (Standard Protection)</option>
                      <option value="advanced">Advanced (Compliance & WAF)</option>
                      <option value="enterprise">Enterprise (Zero Trust & SIEM)</option>
                    </select>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={generateArchitecture}
                      disabled={loading}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Analyzing Requirements...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Generate Architecture
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.section 
              id="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="py-20 px-4"
            >
              <div className="max-w-6xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="text-3xl font-display font-bold">{result.title}</h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => downloadReport('pdf')}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Download className="w-4 h-4" /> PDF
                    </button>
                    <button 
                      onClick={() => downloadReport('json')}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Download className="w-4 h-4" /> JSON
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Diagram Card */}
                  <div className="lg:col-span-2 glass-card rounded-3xl p-6 overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Architecture Diagram</span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-red-500/50" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                        <div className="w-2 h-2 rounded-full bg-green-500/50" />
                      </div>
                    </div>
                    <div className="bg-slate-900/50 dark:bg-black/40 rounded-2xl border border-white/5">
                      <Mermaid chart={result.diagram} />
                    </div>
                  </div>

                  {/* Sidebar Info */}
                  <div className="space-y-6">
                    <div className="glass-card rounded-3xl p-6">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <Info className="w-4 h-4" /> Explanation
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {result.explanation}
                      </p>
                    </div>

                    <div className="glass-card rounded-3xl p-6">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <Shield className="w-4 h-4" /> Security Patterns
                      </h4>
                      <div className="space-y-2">
                        {result.securityFeatures.map((f, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs font-medium text-emerald-500">
                            <CheckCircle2 className="w-3 h-3" /> {f}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Recommendations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {result.services.map((service, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass-card rounded-2xl p-6 hover:border-blue-500/50 transition-colors group"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
                          {service.category === 'Compute' && <Cpu className="w-5 h-5" />}
                          {service.category === 'Database' && <Database className="w-5 h-5" />}
                          {service.category === 'Networking' && <Globe className="w-5 h-5" />}
                          {service.category === 'Storage' && <Server className="w-5 h-5" />}
                          {service.category === 'AI/ML' && <Bot className="w-5 h-5" />}
                          {service.category === 'IoT' && <Radio className="w-5 h-5" />}
                          {service.category === 'Analytics' && <BarChart3 className="w-5 h-5" />}
                          {service.category === 'Warehouse' && <Database className="w-5 h-5" />}
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase">{service.category}</span>
                      </div>
                      <h5 className="font-bold mb-1">{service.name}</h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{service.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Templates Section */}
        <section className="py-20 px-4 bg-slate-100/50 dark:bg-slate-900/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-display font-bold mb-4">Sample Architectures</h3>
              <p className="text-slate-500">Quickly explore proven patterns for common use cases.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(TEMPLATES).map(([key, template]) => (
                <button
                  key={key}
                  onClick={() => {
                    setAppType(key as AppType);
                    generateArchitecture();
                  }}
                  className="glass-card rounded-2xl p-6 text-left hover:scale-[1.02] transition-transform group"
                >
                  <div className="mb-4 text-blue-500 group-hover:scale-110 transition-transform">
                    {key === 'ai' && <Bot className="w-8 h-8" />}
                    {key === 'web' && <ShoppingCart className="w-8 h-8" />}
                    {key === 'iot' && <Radio className="w-8 h-8" />}
                    {key === 'enterprise' && <BarChart3 className="w-8 h-8" />}
                  </div>
                  <h5 className="font-bold mb-2">{template.title}</h5>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-4">{template.explanation}</p>
                  <div className="flex items-center text-xs font-bold text-blue-500">
                    Try Template <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-900 dark:bg-white rounded-lg">
              <Cloud className="w-4 h-4 text-white dark:text-slate-900" />
            </div>
            <span className="font-display font-bold">ArchGen AI</span>
          </div>
          
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-blue-500 transition-colors">Documentation</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a>
          </div>

          <div className="text-xs text-slate-500">
            © 2026 ArchGen AI. Built for the future of cloud.
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { MapPin, DollarSign, Briefcase, ArrowRight, Code } from "lucide-react";

const jobs = [
    {
        title: "Senior Full Stack Developer",
        location: "100% Remote (Global)",
        salary: "Highly Competitive",
        type: "Full-time",
        stack: ["Svelte 5", "Node.js", "PostgreSQL", "Docker"],
        accent: "from-primary/20 to-secondary/20",
    },
    {
        title: "QA Automation Engineer",
        location: "Remote / Hybrid",
        salary: "Market Standard",
        type: "Contract",
        stack: ["Playwright", "Cypress", "TypeScript", "CI/CD"],
        accent: "from-secondary/20 to-accent/20",
    },
    {
        title: "Cloud Architect (AWS/GCP)",
        location: "USA / Europe (Remote)",
        salary: "Six Figures",
        type: "Full-time",
        stack: ["AWS", "Terraform", "Kubernetes", "Python"],
        accent: "from-accent/20 to-primary/20",
    },
    {
        title: "Data Engineer (Global)",
        location: "UAE / Philippines",
        salary: "Tax-Free Options",
        type: "Full-time",
        stack: ["Spark", "Airflow", "Snowflake", "Python"],
        accent: "from-primary/20 to-accent/20",
    },
];

export default function Jobs() {
    return (
        <section id="jobs" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-space font-bold mb-4"
                    >
                        Active <span className="text-primary">Search</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {jobs.map((job, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`flex-shrink-0 relative glass border border-white/10 rounded-[32px] p-8 overflow-hidden group`}
                        >
                            {/* Decorative Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${job.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

                            <div className="flex flex-col h-full">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <Briefcase size={24} />
                                    </div>
                                    <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border border-accent/30 text-accent">
                                        {job.type}
                                    </span>
                                </div>

                                <h3 className="text-xl font-space font-bold mb-4 group-hover:text-white transition-colors">
                                    {job.title}
                                </h3>

                                <div className="space-y-3 mb-8">
                                    <div className="flex items-center gap-2 text-sm text-gray-400">
                                        <MapPin size={16} className="text-secondary" />
                                        {job.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-400">
                                        <DollarSign size={16} className="text-accent" />
                                        {job.salary}
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {job.stack.map((tech, j) => (
                                            <span key={j} className="text-[10px] font-mono px-2 py-1 rounded bg-white/5 border border-white/5 text-gray-500 group-hover:text-white transition-colors">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <a
                                        href="https://www.linkedin.com/in/francis-albert-mercado-857233170/"
                                        target="_blank"
                                        className="w-full py-3 rounded-2xl glass border border-white/10 text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
                                    >
                                        Apply via LinkedIn
                                        <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="https://www.linkedin.com/in/francis-albert-mercado-857233170/"
                        target="_blank"
                        className="inline-block px-10 py-4 rounded-full bg-primary text-white font-bold hover:scale-105 transition-all shadow-lg"
                    >
                        View All Positions on LinkedIn
                    </a>
                </div>
            </div>
        </section>
    );
}

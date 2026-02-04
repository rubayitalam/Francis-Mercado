"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Star, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const timeline = [
    {
        company: "Freelance",
        period: "Sep 2023 - Present",
        role: "Senior IT Recruitment Specialist",
        location: "United States (Remote)",
        desc: "Specializing in Global Talent Acquisition, Headhunting, and IT Recruitment.",
    },
    {
        company: "ProSource Partners",
        period: "Dec 2023 - Jun 2024",
        role: "Technology Recruiter",
        location: "Dubai, UAE (Remote)",
        desc: "Executive Search, Technical Recruiting, and Global Strategic Sourcing.",
    },
    {
        company: "ManpowerGroup",
        period: "Feb 2022 - Jun 2023",
        role: "Recruiter",
        location: "Manila, Philippines",
        desc: "End-to-End Recruitment, Technical Recruiting, and Global Strategic Sourcing.",
    },
    {
        company: "Jaguar Land Rover",
        period: "Feb 2022 - Nov 2022",
        role: "Strategic Sourcing Specialist",
        location: "Gaydon, United Kingdom",
        desc: "Managed strategic sourcing initiatives and optimized procurement processes.",
    },
    {
        company: "UpRush Social Geekers",
        period: "Sep 2021 - Oct 2021",
        role: "Business Development Manager",
        location: "Makati, Philippines",
        desc: "Strategic business development and market expansion initiatives.",
    },
    {
        company: "iQor",
        period: "Mar 2019 - May 2021",
        role: "Specialist",
        location: "Philippines",
        desc: "Technical Recruiting, Strategic Sourcing, and Sales Support.",
    },
    {
        company: "Zendesk",
        period: "Oct 2018 - Mar 2019",
        role: "Recruiter (Freelance)",
        location: "Remote",
        desc: "Technical Recruiting and Strategic Sourcing for global tech teams.",
    },
    {
        company: "24HRPO",
        period: "Mar 2018 - Oct 2018",
        role: "US Certified HR Specialist II",
        location: "Philippines",
        desc: "Technical/IT Recruitment and Business Development.",
    },
    {
        company: "Concentrix",
        period: "2006 - 2017",
        role: "Healthcare & Technical Support Specialist",
        location: "Philippines",
        desc: "Multi-role progression from CSR to CSAT & Sales Coach.",
    },
    {
        company: "Bank of America",
        period: "Mar 2013 - Aug 2014",
        role: "Junior/Senior Banker",
        location: "Philippines",
        desc: "Financial services, customer relations, and sales excellence.",
    },
];

const achievements = [
    { icon: CheckCircle2, text: "Placed 1000+ Technical Professionals" },
    { icon: Award, text: "Worked with Fortune 500 Companies" },
    { icon: Star, text: "Top Rated Technical Header Hunter" },
];

export default function About() {
    return (
        <section id="about" className="py-24 relative bg-background/50">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto space-y-16">
                    {/* Bio */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-space font-bold mb-8">
                            Bridging the Gap Between <span className="text-primary">Vision</span> and <span className="text-secondary">Talent</span>
                        </h2>
                        <div className="space-y-6 text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
                            <p>
                                With over two decades of experience in Technical and IT Recruitment, I bring unparalleled expertise in global talent acquisition. Having worked for some of the world&apos;s largest recruitment firms, I have a proven track record of filling challenging roles globally.
                            </p>
                            <p>
                                From Software Developers to Cloud Architects, I excel in sourcing elite technical talent, ensuring a perfect match for visionary organizations.
                            </p>
                        </div>
                    </motion.div>

                    {/* Achievements Summary */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {achievements.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-4 p-6 glass rounded-2xl border border-white/5 hover:border-primary/30 transition-all"
                            >
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                                    <item.icon size={24} />
                                </div>
                                <span className="font-medium text-sm text-gray-300">{item.text}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Timeline */}
                    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/50 before:via-secondary/50 before:to-transparent">
                        {timeline.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                            >
                                {/* Dot */}
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-background group-hover:border-primary transition-all duration-500 z-10 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    <Briefcase size={16} className="text-primary" />
                                </div>
                                {/* Card */}
                                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] glass p-4 md:p-6 rounded-2xl border border-white/5 hover:border-primary/20 transition-all duration-500">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-1 sm:gap-0">
                                        <time className="font-mono text-[10px] text-primary uppercase tracking-widest">{item.period}</time>
                                        <span className="text-[10px] text-gray-500 uppercase">{item.location}</span>
                                    </div>
                                    <div className="font-space font-bold text-base md:text-lg mb-1">{item.company}</div>
                                    <div className="text-xs md:text-sm text-secondary font-medium mb-3">{item.role}</div>
                                    <p className="text-[11px] md:text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Education */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="p-6 glass rounded-3xl border border-white/5 flex items-center gap-6 group"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                            <GraduationCap size={32} />
                        </div>
                        <div>
                            <h4 className="text-xl font-space font-bold">Computer Engineering</h4>
                            <p className="text-gray-400 text-sm">Don Bosco Technical College, Mandaluyong</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

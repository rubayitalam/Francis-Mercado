"use client";

import { motion } from "framer-motion";
import { Code2, Crown, Globe2, Building2, Zap, ShieldCheck, Target, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
    {
        title: "IT & Technical Recruitment",
        description: "Expert sourcing for high-demand technical roles across all modern tech stacks.",
        icon: Code2,
        iconColor: "text-primary",
    },
    {
        title: "Executive Search",
        description: "Finding visionary leaders (CTO, VP Eng, Directors) for global organizations.",
        icon: Crown,
        iconColor: "text-secondary",
    },
    {
        title: "Global Talent Pool",
        description: "Access to elite talent in USA, UAE, UK, and APAC regions.",
        icon: Globe2,
        iconColor: "text-accent",
    },
    {
        title: "Strategic Sourcing",
        description: "Optimizing recruitment workflows and vendor management.",
        icon: Target,
        iconColor: "text-white",
    },
];

export default function Expertise() {
    return (
        <section id="expertise" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-space font-bold mb-16 text-center"
                    >
                        Recruitment <span className="text-primary">Specializations</span>
                    </motion.h2>

                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                        {items.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group"
                            >
                                <div className="flex items-start gap-6 border-b border-white/5 pb-8 group-hover:border-primary/30 transition-colors">
                                    <div className={cn("w-12 h-12 rounded-2xl glass flex items-center justify-center shrink-0", item.iconColor)}>
                                        <item.icon size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-space font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

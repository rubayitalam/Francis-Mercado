"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { Phone, ArrowRight, CheckCircle, Users, Briefcase, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Animation */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-secondary/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.05)_0%,transparent_70%)]" />

                {/* Particle Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "radial-gradient(#8B5CF6 0.5px, transparent 0.5px)", backgroundSize: "30px 30px" }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-space font-bold leading-tight mb-6 mt-4 md:mt-0">
                            <span className="text-gradient">Your Next-Generation</span>
                            <br />
                            <span className="text-secondary text-4xl sm:text-5xl md:text-7xl">
                                <Typewriter
                                    options={{
                                        strings: ["Career Catalyst", "Talent Architect", "Executive Search Specialist"],
                                        autoStart: true,
                                        loop: true,
                                        delay: 75,
                                    }}
                                />
                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 mb-8 max-w-xl leading-relaxed font-medium">
                            Connecting Top-Tier Tech Talent with Leading Companies Worldwide.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-12">
                            <a
                                href="https://www.linkedin.com/in/francis-albert-mercado-857233170/"
                                target="_blank"
                                className="px-8 py-4 rounded-full bg-primary text-white font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-[0_0_20px_rgba(139,92,246,0.5)] group"
                            >
                                Hire Top Talent
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-4 rounded-full glass border border-white/10 text-white font-bold hover:bg-white/5 transition-all"
                            >
                                Book a Consultation
                            </a>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { label: "Experience", value: "20+", suffix: "Years", icon: Briefcase, color: "text-primary" },
                                { label: "Followers", value: "3,420+", suffix: "LinkedIn", icon: Users, color: "text-secondary" },
                                { label: "Countries", value: "100+", suffix: "Served", icon: Globe, color: "text-accent" },
                                { label: "Success Rate", value: "98%", suffix: "Placements", icon: CheckCircle, color: "text-white" },
                            ].map((stat, i) => (
                                <div key={i} className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <stat.icon className={cn("w-4 h-4", stat.color)} />
                                        <span className="text-2xl font-bold font-space">{stat.value}</span>
                                    </div>
                                    <span className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Image (Moves below text on mobile) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative order-first lg:order-last"
                    >
                        <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[450px] md:h-[450px] mx-auto">
                            {/* Outer Glows */}
                            <div className="absolute inset-0 rounded-full bg-primary/20 blur-[60px] animate-pulse" />

                            {/* DP Container */}
                            <div className="relative w-full h-full rounded-[30px] md:rounded-[40px] overflow-hidden border-2 border-primary/30 shadow-2xl glass transition-transform duration-500 group">
                                <Image
                                    src="/profile.jpg"
                                    alt="Francis Albert Mercado"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating Socials (Fixed Bottom Right) */}
            <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
                <a
                    href="https://wa.me/639458549018"
                    target="_blank"
                    className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all hover:shadow-[0_0_20px_#25D366]"
                >
                    <Phone size={28} />
                </a>
            </div>
        </section>
    );
}

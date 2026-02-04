"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
    { name: "Expertise", href: "#expertise" },
    { name: "About", href: "#about" },
    { name: "Jobs", href: "#jobs" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5",
                isScrolled ? "glass-dark py-3" : "bg-background/80 backdrop-blur-md py-5"
            )}
        >
            <div className="w-full flex items-center justify-between px-6 md:px-12">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                        F
                    </div>
                    <div className="flex flex-col">
                        <span className="font-space font-bold text-base sm:text-lg leading-tight tracking-tight">
                            Francis Albert <span className="text-secondary">Mercado</span>
                        </span>
                        <span className="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-widest font-mono">
                            Technical Recruiter
                        </span>
                    </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-300 hover:text-primary transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                        </Link>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <Link
                        href="#contact"
                        className="px-6 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/80 transition-all hover:scale-105 shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                    >
                        Hire Top Talent
                    </Link>
                </div>
                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-full left-0 right-0 glass-dark flex flex-col gap-6 md:hidden z-40 border-b border-white/10 px-6 py-8 overflow-hidden"
                    >
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-2xl font-space font-bold text-white hover:text-primary transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <hr className="border-white/10" />
                        <div className="flex gap-6 justify-center">
                            <a href="tel:+639458549018" className="p-3 rounded-full bg-white/5 text-primary hover:bg-white/10 transition-all">
                                <Phone size={24} />
                            </a>
                            <a href="mailto:hrfrancismercado@gmail.com" className="p-3 rounded-full bg-white/5 text-secondary hover:bg-white/10 transition-all">
                                <Mail size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/francis-albert-mercado-857233170/" target="_blank" className="p-3 rounded-full bg-white/5 text-accent hover:bg-white/10 transition-all">
                                <Linkedin size={24} />
                            </a>
                        </div>
                        <Link
                            href="#contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="w-full py-4 rounded-2xl bg-primary text-white text-center font-bold text-lg shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                        >
                            Hire Elite Talent
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

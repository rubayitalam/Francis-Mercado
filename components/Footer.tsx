"use client";

import Link from "next/link";
import { Linkedin, Mail, Phone, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative pt-24 pb-12 overflow-hidden border-t border-white/5 bg-[#0a0f1d]">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2 space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">
                                F
                            </div>
                            <div className="flex flex-col">
                                <span className="font-space font-bold text-lg leading-tight tracking-tight">
                                    Francis <span className="text-secondary">Mercado</span>
                                </span>
                                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">
                                    Elite IT Recruitment
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-400 max-w-sm leading-relaxed">
                            With 20+ years of experience in global talent acquisition, I help companies build elite engineering teams and leaders find their next career milestone.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.linkedin.com/in/francis-albert-mercado-857233170/" target="_blank" className="p-3 rounded-xl glass border border-white/5 hover:border-primary text-gray-400 hover:text-white transition-all">
                                <Linkedin size={20} />
                            </a>
                            <a href="mailto:hrfrancismercado@gmail.com" className="p-3 rounded-xl glass border border-white/5 hover:border-secondary text-gray-400 hover:text-white transition-all">
                                <Mail size={20} />
                            </a>
                            <a href="tel:+639458549018" className="p-3 rounded-xl glass border border-white/5 hover:border-accent text-gray-400 hover:text-white transition-all">
                                <Phone size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-space font-bold text-lg mb-6\">Quick Links</h4>
                        <ul className="space-y-4\">
                            {["Expertise", "About", "Services", "Jobs", "Contact"].map((link) => (
                                <li key={link}>
                                    <Link href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-primary transition-colors text-sm\">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative\">
                        <h4 className="font-space font-bold text-lg mb-6\">Availability</h4>
                        <div className="space-y-4\">
                            <div className="flex items-center gap-3\">
                                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                <span className="text-sm text-gray-400\">Available for Global Projects</span>
                            </div>
                            <p className="text-sm text-gray-500\">Available 24/7 for clients across USA, UAE, UK, and Philippines.</p>
                        </div>

                        <button
                            onClick={scrollToTop}
                            className="absolute bottom-0 right-0 p-4 rounded-2xl glass border border-white/5 hover:border-primary transition-all text-primary hover:text-white group"
                        >
                            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4\">
                    <p className="text-xs text-gray-500 tracking-wider uppercase font-mono\">
                        © 2025 Francis Albert Mercado. All Rights Reserved.
                    </p>
                    <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em]\">
                        Designed for Excellence
                    </p>
                </div>
            </div>
        </footer>
    );
}

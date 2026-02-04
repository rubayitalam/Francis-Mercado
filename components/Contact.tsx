"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Linkedin, MapPin, Send, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `Consultation Booking: ${formData.name}`;
        const body = `
Full Name: ${formData.name}
Email Address: ${formData.email}
Phone Number: ${formData.phone || "Not provided"}
Service Type: ${formData.service}
Preferred Date: ${formData.date}
Preferred Time Slot: ${formData.time}
Message / Additional Details: ${formData.message || "None"}
    `.trim();

        window.location.href = `mailto:hrfrancismercado@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    const contactInfo = [
        { icon: Phone, label: "Call / Viber / WhatsApp", value: "+63 945 854 9018", href: "tel:+639458549018" },
        { icon: Mail, label: "Email Address", value: "hrfrancismercado@gmail.com", href: "mailto:hrfrancismercado@gmail.com" },
        { icon: Linkedin, label: "LinkedIn Profile", value: "Francis Albert Mercado", href: "https://www.linkedin.com/in/francis-albert-mercado-857233170/" },
        { icon: MapPin, label: "Location", value: "Laguna, Philippines 🇵🇭", href: "#" },
    ];

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="space-y-12"
                    >
                        <div>
                            <h2 className="text-4xl md:text-5xl font-space font-bold mb-6">
                                Professional <span className="text-primary">Consultation</span>
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
                                Ready to scale your technical team or optimize your recruitment strategy? Let&apos;s schedule a session.
                            </p>
                        </div>

                        <div className="grid gap-8">
                            {contactInfo.map((item, i) => (
                                <motion.a
                                    key={i}
                                    href={item.href}
                                    target={item.href.startsWith("http") ? "_blank" : undefined}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-6 group"
                                >
                                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-lg shrink-0">
                                        <item.icon size={22} className="md:w-[26px] md:h-[26px]" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">{item.label}</p>
                                        <p className="text-lg md:text-xl font-space font-bold text-white group-hover:text-primary transition-colors">{item.value}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="relative"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-secondary/50 rounded-[40px] blur opacity-20" />

                        <div className="relative glass-dark p-6 md:p-12 rounded-[32px] md:rounded-[40px] border border-white/10">
                            <h3 className="text-xl md:text-2xl font-space font-bold mb-2">Consultation Booking Form</h3>
                            <p className="text-gray-400 text-xs md:text-sm mb-8">This form will prepare an email with your details</p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase text-gray-400 ml-2">Full Name *</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white"
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase text-gray-400 ml-2">Email Address *</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white"
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase text-gray-400 ml-2">Phone Number (Optional)</label>
                                        <input
                                            type="tel"
                                            placeholder="+1 (555) 123-4567"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white"
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase text-gray-400 ml-2">Service Type *</label>
                                        <select
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white appearance-none"
                                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        >
                                            <option value="" className="bg-background">Select a service...</option>
                                            <option className="bg-background">IT/Technical Recruitment</option>
                                            <option className="bg-background">Executive Search</option>
                                            <option className="bg-background">Strategic Sourcing</option>
                                            <option className="bg-background">Other Consultation</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase text-gray-400 ml-2">Preferred Date *</label>
                                        <input
                                            required
                                            type="date"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white [color-scheme:dark]"
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase text-gray-400 ml-2">Preferred Time Slot *</label>
                                        <select
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white appearance-none"
                                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                        >
                                            <option value="" className="bg-background">Select a time...</option>
                                            <option className="bg-background">Morning (9AM - 12PM)</option>
                                            <option className="bg-background">Afternoon (1PM - 5PM)</option>
                                            <option className="bg-background">Evening (6PM - 9PM)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-mono uppercase text-gray-400 ml-2">Message / Additional Details (Optional)</label>
                                    <textarea
                                        rows={3}
                                        placeholder="Any specific requirements or topics you'd like to discuss?"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white resize-none"
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full py-5 rounded-2xl bg-primary text-white font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
                                    >
                                        Book Now
                                        <Send size={20} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

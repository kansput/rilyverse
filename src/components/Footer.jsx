"use client";

import { useState } from "react";
import {
    Heart,
    Sparkles,
    Star,
    Instagram,
    Wand2,
    Gift,
    AtSign, // Logo untuk Threads
} from "lucide-react";

export default function Footer() {
    const [hoveredSocial, setHoveredSocial] = useState(null);

    // --- Social Links (Correct handle: @ririlily_) ---
    const socialLinks = [
        {
            name: "Instagram",
            icon: Instagram,
            href: "https://www.instagram.com/ririlily_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
            hoverClass: "hover:text-[#E4405F] hover:border-[#E4405F]/50 hover:bg-[#E4405F]/10",
        },
        {
            name: "Threads",
            icon: AtSign,
            href: "https://www.threads.net/@ririlily_",
            hoverClass: "hover:text-white hover:border-white/50 hover:bg-white/10",
        },
    ];

    // --- Floating elements (Strict 1:1 positions) ---
    const floatingElements = [
        { id: 0, delay: 0, left: "10%", top: "20%", duration: 4, size: 8 },
        { id: 1, delay: 0.5, left: "80%", top: "15%", duration: 5, size: 5 },
        { id: 2, delay: 1, left: "90%", top: "70%", duration: 3.5, size: 10 },
        { id: 3, delay: 1.5, left: "15%", top: "80%", duration: 4.5, size: 6 },
        { id: 4, delay: 2, left: "50%", top: "50%", duration: 3, size: 12 },
        { id: 5, delay: 2.5, left: "30%", top: "5%", duration: 5.5, size: 7 },
    ];

    return (
        <footer className="relative mt-20 overflow-hidden bg-bg">
            {/* 1. Background Visuals (SSR Safe) */}
            <div className="pointer-events-none absolute inset-0">
                {floatingElements.map((el) => (
                    <div
                        key={el.id}
                        className="absolute animate-float opacity-20"
                        style={{
                            left: el.left,
                            top: el.top,
                            animationDelay: `${el.delay}s`,
                            animationDuration: `${el.duration}s`,
                        }}
                    >
                        {el.id % 3 === 0 && (
                            <Heart className="text-neon-pink" style={{ width: el.size, height: el.size }} />
                        )}
                        {el.id % 3 === 1 && (
                            <Sparkles className="text-purple-400" style={{ width: el.size, height: el.size }} />
                        )}
                        {el.id % 3 === 2 && (
                            <Star className="text-blue-400" style={{ width: el.size, height: el.size }} />
                        )}
                    </div>
                ))}
            </div>

            <div className="relative mx-auto max-w-6xl px-4 pb-12">
                {/* 2. Main Footer Card - Strict weight & 1:1 Shadows */}
                <div className="group relative rounded-3xl border border-white/20 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 text-center shadow-[0_0_40px_rgba(255,96,195,0.25)] backdrop-blur-xl transition-all duration-500 hover:shadow-[0_0_60px_rgba(255,96,195,0.35)] md:p-12">

                    {/* Corner Decorations */}
                    <div className="absolute left-4 top-4 opacity-60 transition-opacity group-hover:opacity-100">
                        <Sparkles className="h-6 w-6 animate-pulse text-neon-pink" />
                    </div>
                    <div className="absolute right-4 top-4 opacity-60 transition-opacity group-hover:opacity-100">
                        <Star className="h-6 w-6 animate-spin-slow text-purple-400" />
                    </div>
                    <div className="absolute bottom-4 left-4 opacity-60 transition-opacity group-hover:opacity-100">
                        <Heart className="h-6 w-6 animate-bounce text-pink-400" />
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-60 transition-opacity group-hover:opacity-100">
                        <Gift className="h-6 w-6 animate-pulse text-yellow-400" />
                    </div>

                    <div className="relative z-10">
                        {/* Header - Native English (Exploring > Stopping) */}
                        <div className="mb-6">
                            <h3 className="font-display mb-3 text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-105 text-white">
                                Thanks for exploring{" "}
                                <span className="relative inline-block">
                                    <span className="animate-gradient-x bg-gradient-to-r from-neon-pink via-purple-400 to-pink-400 bg-clip-text text-transparent font-bold">
                                        Rilyverse
                                    </span>
                                    <Heart className="absolute -right-6 -top-2 h-4 w-4 animate-bounce text-neon-pink opacity-80" />
                                </span>{" "}
                                <span className="inline-block animate-bounce" style={{ animationDelay: "0.5s" }}>
                                    ✨
                                </span>
                            </h3>
                            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80">
                                Catch my latest cosplays and creative highlights on socials! Stay sparkly! 💕
                            </p>
                        </div>

                        {/* Social Media Section */}
                        <div className="mb-8">
                            <div className="mb-6 flex justify-center gap-4">
                                {socialLinks.map((social, index) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`group/social relative rounded-full border border-white/20 bg-white/5 p-3 backdrop-blur-sm transition-all duration-300 hover:scale-110 ${social.hoverClass}`}
                                            onMouseEnter={() => setHoveredSocial(social.name)}
                                            onMouseLeave={() => setHoveredSocial(null)}
                                            style={{ animationDelay: `${index * 100}ms` }}
                                            aria-label={`${social.name} @ririlily_`}
                                        >
                                            <div className="absolute inset-0 rounded-full bg-current/10 opacity-0 blur-sm transition-opacity group-hover/social:opacity-100" />
                                            <Icon className="relative z-10 h-6 w-6 transition-transform group-hover/social:scale-110" />
                                            {/* Correct Tooltip Handle */}
                                            {hoveredSocial === social.name && (
                                                <div className="animate-fade-in absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black/80 px-3 py-1 text-xs text-white">
                                                    @ririlily_
                                                    <div className="absolute left-1/2 top-full -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80" />
                                                </div>
                                            )}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Copyright & Credit - Proper font weights */}
                        <div className="relative">
                            <div className="inline-flex flex-col items-center gap-4 rounded-2xl border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-6 py-3 shadow-lg backdrop-blur-sm sm:flex-row">
                                <div className="flex items-center gap-2 text-sm text-white/80">
                                    <Star className="h-4 w-4 animate-spin-slow text-neon-pink" />
                                    <span>© {new Date().getFullYear()} Rilyverse</span>
                                </div>

                                <div className="hidden h-4 w-px bg-white/30 sm:block" />

                                <a
                                    href="https://github.com/kansput"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                                >
                                    <Wand2 className="h-4 w-4 text-purple-400" />
                                    <span>Website by</span>
                                    <span className="bg-gradient-to-r from-purple-400 to-neon-pink bg-clip-text font-semibold text-transparent hover:brightness-125">
                                        kansput
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Animations Block (1:1 with .tsx) */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
                .animate-float { animation: float 4s ease-in-out infinite; }
                @keyframes spin-slow { to { transform: rotate(360deg); } }
                .animate-spin-slow { animation: spin-slow 6s linear infinite; }
                @keyframes fade-in {
                    from { opacity: 0; transform: translate(-50%, -6px); }
                    to { opacity: 1; transform: translate(-50%, 0); }
                }
                .animate-fade-in { animation: fade-in 160ms ease-out both; }
            `}</style>
        </footer>
    );
}
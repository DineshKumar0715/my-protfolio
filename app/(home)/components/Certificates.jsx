"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    HiAcademicCap, 
    HiArrowRight, 
    HiCalendar, 
    HiChevronLeft, 
    HiChevronRight, 
    HiEye, 
    HiGlobeAlt, 
    HiSparkles, 
    HiX 
} from 'react-icons/hi';
import { Badge } from "@/components/ui/badge";
import { cn } from '@/lib/utils';
import { config } from '@/config';

const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.23, 1, 0.32, 1]
        }
    }
};

const CertificatesSection = () => {
    const certificates = config.certifications || [];
    const [activeCertIdx, setActiveCertIdx] = useState(null);

    // Escape key listener for the modal close
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setActiveCertIdx(null);
            } else if (e.key === 'ArrowRight' && activeCertIdx !== null) {
                handleNext();
            } else if (e.key === 'ArrowLeft' && activeCertIdx !== null) {
                handlePrev();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeCertIdx]);

    const handleNext = () => {
        if (activeCertIdx === null) return;
        setActiveCertIdx((prev) => (prev + 1) % certificates.length);
    };

    const handlePrev = () => {
        if (activeCertIdx === null) return;
        setActiveCertIdx((prev) => (prev - 1 + certificates.length) % certificates.length);
    };

    if (certificates.length === 0) return null;

    return (
        <section className="py-24 relative overflow-hidden" id="certifications">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full filter blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6">
                <motion.div
                    variants={containerAnimation}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-16"
                >
                    {/* Header */}
                    <div className="max-w-2xl mx-auto text-center space-y-6">
                        <motion.div
                            variants={itemAnimation}
                            className="inline-flex items-center space-x-2 bg-secondary/10 border-[1.8px] border-zinc-900/70 px-4 py-2 rounded-full text-primary backdrop-blur-sm"
                        >
                            <HiAcademicCap className="w-5 h-5 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                Credentials & Achievements
                            </span>
                        </motion.div>

                        <motion.div variants={itemAnimation} className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
                                Certifications
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                Verified professional credentials, security bootcamps, and technical foundation certifications.
                            </p>
                        </motion.div>
                    </div>

                    {/* Certificates Grid */}
                    <motion.div
                        variants={containerAnimation}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {certificates.map((cert, index) => {
                            const isGold = cert.badge?.toLowerCase().includes('gold');
                            return (
                                <motion.div
                                    key={cert.id}
                                    variants={itemAnimation}
                                    className="group flex flex-col h-full cursor-pointer"
                                    onClick={() => setActiveCertIdx(index)}
                                >
                                    <div className="flex flex-col h-full rounded-2xl border border-zinc-800/50 bg-zinc-950/40 hover:bg-zinc-900/20 backdrop-blur-md hover:border-zinc-700/80 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 overflow-hidden relative">
                                        
                                        {/* Certificate Image Preview */}
                                        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-800/50 bg-zinc-900/40">
                                            <img
                                                src={cert.image}
                                                alt={cert.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                            {/* Hover overlay with button */}
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                                <div className="px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                    <HiEye className="w-4 h-4" />
                                                    <span>View Certificate</span>
                                                </div>
                                            </div>

                                            {/* Gold / Top Badges */}
                                            {cert.badge && (
                                                <div className="absolute top-3 right-3 z-10">
                                                    <Badge className={cn(
                                                        "border-none shadow px-2.5 py-0.5 text-xs font-semibold flex items-center gap-1",
                                                        isGold 
                                                            ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black" 
                                                            : "bg-primary text-primary-foreground"
                                                    )}>
                                                        <HiSparkles className="w-3.5 h-3.5" />
                                                        {cert.badge}
                                                    </Badge>
                                                </div>
                                            )}
                                        </div>

                                        {/* Card content */}
                                        <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
                                                    <div className="flex items-center gap-1.5">
                                                        <HiGlobeAlt className="w-4 h-4 text-primary" />
                                                        <span>{cert.issuer}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <HiCalendar className="w-3.5 h-3.5" />
                                                        <span>{cert.issueDate}</span>
                                                    </div>
                                                </div>

                                                <h3 className="text-lg font-semibold text-primary/95 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                                                    {cert.title}
                                                </h3>

                                                {cert.partner && (
                                                    <p className="text-xs text-muted-foreground">
                                                        Partner: <span className="text-zinc-400 font-medium">{cert.partner}</span>
                                                    </p>
                                                )}
                                            </div>

                                            {/* Tags and Action */}
                                            <div className="space-y-4 pt-2">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {cert.tags.map((tag, idx) => (
                                                        <span 
                                                            key={idx} 
                                                            className="px-2 py-0.5 text-[10px] rounded bg-zinc-900 border border-zinc-800/60 text-zinc-400 hover:text-zinc-200 transition-colors"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex items-center gap-1 text-xs font-semibold text-primary/80 group-hover:text-primary transition-colors duration-300">
                                                    <span>Inspect Credential</span>
                                                    <HiArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </motion.div>
            </div>

            {/* Interactive Lightbox Modal */}
            <AnimatePresence>
                {activeCertIdx !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveCertIdx(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
                    >
                        <button
                            onClick={() => setActiveCertIdx(null)}
                            className="absolute top-6 right-6 z-50 p-3 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-white transition-all focus:outline-none"
                            aria-label="Close modal"
                        >
                            <HiX className="w-6 h-6" />
                        </button>

                        {/* Navigation controls */}
                        <div className="absolute inset-x-4 md:inset-x-12 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-40">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handlePrev();
                                }}
                                className="p-3 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-white transition-all focus:outline-none pointer-events-auto shadow-xl"
                                aria-label="Previous certificate"
                            >
                                <HiChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleNext();
                                }}
                                className="p-3 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-white transition-all focus:outline-none pointer-events-auto shadow-xl"
                                aria-label="Next certificate"
                            >
                                <HiChevronRight className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Modal Content container */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 15 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 15 }}
                            transition={{ type: "spring", damping: 25, stiffness: 220 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-5xl w-full flex flex-col items-center justify-center space-y-4"
                        >
                            {/* Certificate Image View */}
                            <div className="relative max-h-[70vh] md:max-h-[78vh] w-full flex justify-center overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 shadow-2xl">
                                <img
                                    src={certificates[activeCertIdx].image}
                                    alt={certificates[activeCertIdx].title}
                                    className="object-contain max-h-[70vh] md:max-h-[78vh] w-auto h-auto rounded-xl"
                                />
                            </div>

                            {/* Certificate metadata panel */}
                            <div className="text-center space-y-2 px-6 max-w-2xl">
                                <h3 className="text-lg md:text-xl font-bold text-white leading-tight">
                                    {certificates[activeCertIdx].title}
                                </h3>
                                <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-400">
                                    <span className="font-semibold text-primary">{certificates[activeCertIdx].issuer}</span>
                                    {certificates[activeCertIdx].partner && (
                                        <>
                                            <span className="text-zinc-600">•</span>
                                            <span>Partner: {certificates[activeCertIdx].partner}</span>
                                        </>
                                    )}
                                    <span className="text-zinc-600">•</span>
                                    <span>Issued: {certificates[activeCertIdx].issueDate}</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default CertificatesSection;

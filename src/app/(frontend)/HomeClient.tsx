"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    Book,
    UserPlus,
    Mail,
    Phone,
    Clock,
    Globe,
    ShieldCheck,
    Calendar,
    MessageCircle
} from 'lucide-react'

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
};

const academicPaths = [
    {
        title: "Quran Mastery",
        icon: <BookOpen className="w-8 h-8" />,
        description: "Personalized Tajweed, Hifz, and Nazra programs with vetted certified scholars.",
        color: "primary",
        features: ["1-on-1 Sessions", "Kids & Adults", "Ijazah Certification"]
    },
    {
        title: "Sacred Sciences",
        icon: <GraduationCap className="w-8 h-8" />,
        description: "Deep academic diplomas in Aqeedah, Fiqh, Hadith, and Seerah for deep understanding.",
        color: "secondary",
        features: ["Structured Syllabus", "Live Q&A", "Verified Content"]
    },
    {
        title: "Language Hub",
        icon: <Book className="w-8 h-8" />,
        description: "Master Quranic Arabic and conversational skills to unlock classical texts directly.",
        color: "primary",
        features: ["Grammar Focus", "Vocabulary Building", "Modern Techniques"]
    },
    {
        title: "Youth Academy",
        icon: <UserPlus className="w-8 h-8" />,
        description: "Nurturing the next generation with authentic values, character building, and basic Deen.",
        color: "secondary",
        features: ["Interactive Media", "Safe Environment", "Progress Tracking"]
    }
];

export default function HomeClient({ initialCourses, initialBooks, initialPosts }: any) {
    const [inquiryName, setInquiryName] = useState('')
    const [inquiryEmail, setInquiryEmail] = useState('')
    const [inquiryPath, setInquiryPath] = useState('quran')
    const [inquiryCourse, setInquiryCourse] = useState('')
    const [inquiryTimings, setInquiryTimings] = useState('Morning (GMT+0)')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            const resp = await fetch('/api/inquiries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: inquiryName,
                    email: inquiryEmail,
                    pathMapping: inquiryPath,
                    courseName: inquiryCourse,
                    timings: inquiryTimings,
                })
            })
            if (resp.ok) setSubmitted(true)
        } catch (err) {
            console.error(err)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Navigation */}
            <nav className="bg-white border-b border-slate-100">
                <div className="flex items-center justify-between px-8 py-8 max-w-7xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative h-14 w-48"
                    >
                        <Link href="/">
                            <Image
                                src="/branding/logo2.svg"
                                alt="Ejlals Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </Link>
                    </motion.div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
                        <Link href="/courses" className="hover:text-primary transition-colors">Academic Paths</Link>
                        <Link href="/books" className="hover:text-primary transition-colors">Library</Link>
                        <Link href="/blog" className="hover:text-primary transition-colors">Resources</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link
                            href="#enroll"
                            className="bg-secondary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-secondary/30 transition-all active:scale-95"
                        >
                            Free Assessment
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-1">
                <section className="relative min-h-[90vh] flex items-center pt-16 pb-32 overflow-hidden bg-slate-50">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[160px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 blur-[140px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

                    <div className="max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
                        <motion.div
                            initial="initial"
                            animate="animate"
                            className="flex flex-col gap-8"
                        >
                            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm w-fit text-sm font-bold text-accent">
                                <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
                                Enrollment Open for Spring 2026
                            </motion.div>
                            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.05] tracking-tight">
                                Empowering the Ummah with <span className="text-primary italic">Divine Wisdom</span>
                            </motion.h1>
                            <motion.p variants={fadeUp} className="text-xl text-slate-600 leading-relaxed max-w-xl">
                                A sanctuary for traditional learning in a digital world. Join a global community of seekers on a journey of spiritual and intellectual growth.
                            </motion.p>
                            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-4">
                                <Link
                                    href="#enroll"
                                    className="flex items-center justify-center gap-3 bg-secondary text-white px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-secondary/40 transition-all active:scale-95"
                                >
                                    Book Free Trial
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link
                                    href="/courses"
                                    className="flex items-center justify-center gap-3 bg-white text-primary border-2 border-primary/20 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all active:scale-95"
                                >
                                    Explore Programs
                                </Link>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative"
                        >
                            <div className="aspect-[4/5] rounded-[48px] bg-gradient-to-br from-slate-200 to-slate-100 overflow-hidden shadow-2xl relative border-4 border-white">
                                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
                                <div className="absolute inset-0 flex items-center justify-center p-12 opacity-40">
                                    <Image src="/branding/logo2.svg" alt="Ejlals Logo" width={400} height={400} className="grayscale" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Academic Paths Grid */}
                <section className="px-8 py-32 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-20">
                            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-6">Structured Excellence</h2>
                            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight">Academic Learning Paths</h3>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {academicPaths.map((path, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -12 }}
                                    className="group relative p-8 rounded-[32px] bg-slate-50 border border-transparent hover:border-slate-200 hover:bg-white hover:shadow-2xl transition-all duration-500"
                                >
                                    <div className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center transition-all duration-500 ${path.color === 'primary'
                                        ? 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30'
                                        : 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white group-hover:shadow-lg group-hover:shadow-secondary/30'
                                        }`}>
                                        {path.icon}
                                    </div>
                                    <h4 className="text-2xl font-bold text-slate-900 mb-4">{path.title}</h4>
                                    <p className="text-slate-600 leading-relaxed mb-6 group-hover:text-slate-900 transition-colors">
                                        {path.description}
                                    </p>
                                    <ul className="space-y-3">
                                        {path.features.map((feat, fi) => (
                                            <li key={fi} className="flex items-center gap-3 text-sm font-semibold text-slate-500 group-hover:text-slate-700">
                                                <span className={`w-1.5 h-1.5 rounded-full ${path.color === 'primary' ? 'bg-primary' : 'bg-secondary'}`}></span>
                                                {feat}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-20 text-center">
                            <Link href="/courses" className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all">
                                View All Programs <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Featured Content from CMS */}
                <section className="px-8 py-32 bg-slate-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex justify-between items-end mb-16">
                            <div>
                                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Latest Access</h2>
                                <h3 className="text-4xl md:text-5xl font-bold text-slate-900">Featured Resources</h3>
                            </div>
                            <Link href="/books" className="text-primary font-bold hover:gap-3 flex items-center gap-2 transition-all">
                                Visit Library <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {Array.isArray(initialBooks) && initialBooks.slice(0, 3).map((book: any) => (
                                <div key={book.id} className="bg-white p-6 rounded-[32px] border border-slate-200 group">
                                    <div className="aspect-[3/4] relative rounded-2xl overflow-hidden mb-6 bg-slate-100">
                                        {book.coverImage && <Image src={book.coverImage.url} alt={book.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />}
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">{book.title}</h4>
                                    <p className="text-slate-500 text-sm mb-6">by {book.author}</p>
                                    <Link href={`/books/${book.slug}`} className="text-primary font-bold text-sm border-b-2 border-primary/10 hover:border-primary transition-all pb-1">Read More</Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* The Learning Journey */}
                <section className="px-8 py-32 bg-slate-900 text-white overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')]"></div>
                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="grid lg:grid-cols-2 gap-20 items-center">
                            <div>
                                <h2 className="text-secondary font-bold uppercase tracking-[0.2em] text-sm mb-6">Simple Process</h2>
                                <h3 className="text-4xl md:text-6xl font-bold mb-10 leading-tight">Start Your Journey of Character & Knowledge</h3>

                                <div className="space-y-12">
                                    {[
                                        { title: "Register Instantly", desc: "Create your student profile in less than 2 minutes to join our global portal.", icon: "01" },
                                        { title: "Complimentary Assessment", desc: "Meet a scholar for a free session to determine your level and goals.", icon: "02" },
                                        { title: "Embark on Wisdom", desc: "Choose your path and begin learning with structured guidance.", icon: "03" }
                                    ].map((step, k) => (
                                        <div key={k} className="flex gap-8 group">
                                            <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center text-xl font-bold text-secondary bg-white/5 group-hover:bg-secondary group-hover:text-white group-hover:border-secondary transition-all">
                                                {step.icon}
                                            </div>
                                            <div>
                                                <h4 className="text-2xl font-bold mb-2">{step.title}</h4>
                                                <p className="text-white/60 leading-relaxed text-lg">{step.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="relative">
                                <div className="aspect-square bg-white/5 backdrop-blur-3xl rounded-full absolute -top-10 -right-10 w-64 h-64 border border-white/10"></div>
                                <div className="relative z-10 p-1 rounded-[48px] bg-gradient-to-br from-primary to-secondary">
                                    <div className="bg-slate-900 rounded-[44px] p-12">
                                        <h4 className="text-3xl font-bold mb-6">"Verily, with hardship comes ease."</h4>
                                        <p className="text-white/70 italic text-xl mb-8">Islamic education is a journey of lifetime. We provide the tools to make it consistent, authentic, and beautiful.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Enrollment Inquiry */}
                <section id="enroll" className="px-8 py-32 bg-white">
                    <div className="max-w-4xl mx-auto bg-slate-50 rounded-[48px] p-12 md:p-20 shadow-sm border border-slate-100">
                        {submitted ? (
                            <div className="text-center py-20">
                                <ShieldCheck className="w-20 h-20 text-primary mx-auto mb-6" />
                                <h3 className="text-3xl font-bold mb-4">Inquiry Received</h3>
                                <p className="text-slate-600">Our academic advisors will reach out to you within 24 hours.</p>
                            </div>
                        ) : (
                            <>
                                <div className="text-center mb-16">
                                    <h3 className="text-4xl font-bold text-slate-900 mb-6">Begin Your Path Today</h3>
                                    <p className="text-slate-600 text-lg">Speak with our academic advisors to find the perfect course for you or your child.</p>
                                </div>

                                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Your Full Name</label>
                                        <input value={inquiryName} onChange={e => setInquiryName(e.target.value)} required type="text" placeholder="Ibrahim Ahmad" className="w-full p-5 rounded-2xl bg-white border border-slate-200 focus:ring-2 ring-primary outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                                        <input value={inquiryEmail} onChange={e => setInquiryEmail(e.target.value)} required type="email" placeholder="hello@example.com" className="w-full p-5 rounded-2xl bg-white border border-slate-200 focus:ring-2 ring-primary outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Interested Path</label>
                                        <select value={inquiryPath} onChange={e => setInquiryPath(e.target.value)} className="w-full p-5 rounded-2xl bg-white border border-slate-200 focus:ring-2 ring-primary outline-none transition-all appearance-none cursor-pointer">
                                            <option value="quran">Quran Mastery (1-on-1)</option>
                                            <option value="sacred">Sacred Sciences Diploma</option>
                                            <option value="youth">Youth Tarbiyah Program</option>
                                            <option value="language">Arabic Language Hub</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Specific Course</label>
                                        <input value={inquiryCourse} onChange={e => setInquiryCourse(e.target.value)} placeholder="e.g. Tajweed Level 1" className="w-full p-5 rounded-2xl bg-white border border-slate-200 focus:ring-2 ring-primary outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Preferred Timings</label>
                                        <select value={inquiryTimings} onChange={e => setInquiryTimings(e.target.value)} className="w-full p-5 rounded-2xl bg-white border border-slate-200 focus:ring-2 ring-primary outline-none transition-all appearance-none cursor-pointer">
                                            <option>Morning (GMT+0)</option>
                                            <option>Afternoon (GMT+0)</option>
                                            <option>Evening (GMT+0)</option>
                                            <option>Weekends Only</option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2">
                                        <button disabled={isSubmitting} type="submit" className="w-full bg-secondary text-white py-6 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-secondary/30 transition-all active:scale-[0.98] disabled:opacity-50">
                                            {isSubmitting ? 'Sending...' : 'Start Free Assessment'}
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>
                </section>

                {/* Global Footer */}
                <footer className="px-8 py-20 bg-slate-50 border-t border-slate-200">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
                        <div className="md:col-span-1">
                            <div className="relative h-14 w-48 mb-6">
                                <Image src="/branding/logo2.svg" alt="Ejlals" fill className="object-contain" />
                            </div>
                            <p className="text-slate-500 leading-relaxed">
                                Nurturing the generation of knowledge and character through authentic Islamic education for the global community.
                            </p>
                        </div>
                        <div>
                            <h5 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-widest">Programs</h5>
                            <ul className="space-y-4 text-slate-600">
                                <li><Link href="/courses" className="hover:text-primary transition-colors">Tajweed Mastery</Link></li>
                                <li><Link href="/courses" className="hover:text-primary transition-colors">Arabic Language</Link></li>
                                <li><Link href="/courses" className="hover:text-primary transition-colors">Islamic History</Link></li>
                                <li><Link href="/courses" className="hover:text-primary transition-colors">Youth Programs</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-widest">Academy</h5>
                            <ul className="space-y-4 text-slate-600">
                                <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                                <li><Link href="/blog" className="hover:text-primary transition-colors">Journal</Link></li>
                                <li><Link href="/admin" className="hover:text-primary transition-colors">Admin Login</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-widest">Connect</h5>
                            <p className="text-slate-600 mb-4">Contact@ejlals.com</p>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:text-primary cursor-pointer transition-all"><Mail className="w-5 h-5" /></div>
                                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:text-primary cursor-pointer transition-all"><Phone className="w-5 h-5" /></div>
                            </div>
                        </div>
                    </div>
                    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm font-medium">
                        © {new Date().getFullYear()} Ejlals Islamic Academy. Registered Global UK Charity.
                    </div>
                </footer>
            </main>
        </div>
    )
}

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Play, ArrowRight } from 'lucide-react';
import ParticleBackground from '../common/ParticleBackground';

const TextReveal = ({ children, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.8,
                delay,
                ease: [0.6, -0.05, 0.01, 0.99],
            }}
        >
            {children}
        </motion.div>
    );
};

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

    return (
        <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Particle Background */}
            <div className="absolute inset-0">
                <ParticleBackground />
            </div>

            {/* Animated Gradient Blobs */}
            <motion.div style={{ y, opacity }} className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob" />
                <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
                <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
            </motion.div>

            <motion.div style={{ scale }} className="relative z-10 max-w-7xl mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    {/* Badge with Reveal */}
                    <TextReveal delay={0}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-sm font-medium text-gray-300 hover:bg-white/10 transition-all cursor-pointer group">
                            <Sparkles className="w-4 h-4 text-purple-400 group-hover:rotate-180 transition-transform duration-500" />
                            December 17th, 2025
                        </div>
                    </TextReveal>

                    {/* Main Heading with Stagger */}
                    <div className="overflow-hidden mb-6">
                        <TextReveal delay={0.1}>
                            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-none tracking-tight">
                                <motion.span
                                    className="block text-white"
                                    initial={{ y: 100, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                >
                                    Eistein's
                                </motion.span>
                                <motion.span
                                    className="gradient-text inline-block"
                                    initial={{ y: 100, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                >
                                    Big Day
                                </motion.span>
                            </h1>
                        </TextReveal>
                    </div>

                    {/* Subtitle */}
                    <TextReveal delay={0.6}>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                            An immersive celebration experience crafted with care.
                            <span className="block mt-2 text-gray-500">Games • Memories • Surprises</span>
                        </p>
                    </TextReveal>

                    {/* CTA Buttons */}
                    <TextReveal delay={0.8}>
                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(168, 85, 247, 0.4)' }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold text-lg text-white overflow-hidden"
                            >
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700"
                                    initial={{ x: '-100%' }}
                                    whileHover={{ x: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <span className="relative flex items-center gap-2">
                                    Let's Celebrate
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-8 py-4 glass-card hover:bg-white/10 rounded-2xl font-semibold text-lg text-white transition-all"
                            >
                                <span className="flex items-center gap-2">
                                    <Play className="w-5 h-5 fill-purple-400 group-hover:scale-125 transition-transform" />
                                    Watch Video
                                </span>
                            </motion.button>
                        </div>
                    </TextReveal>
                </div>

                {/* Bento Grid with Enhanced Animations */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto"
                >
                    {/* Large Card */}
                    <motion.div
                        whileHover={{ scale: 1.02, rotate: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="md:col-span-2 lg:row-span-2 glass-card p-8 group hover:bg-white/10 transition-all cursor-pointer relative overflow-hidden"
                    >
                        <motion.div
                            className="absolute top-4 right-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"
                            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        />
                        <img
                            src="/memories/m1.jpeg"
                            alt="Featured"
                            className="w-full h-64 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => (e.target.src = 'https://placehold.co/800x600?text=Memory')}
                        />
                        <h3 className="text-2xl font-bold text-white mb-2">Featured Memory</h3>
                        <p className="text-gray-400">The moment that started it all</p>
                    </motion.div>

                    {/* Small Cards */}
                    {[
                        { emoji: '🎂', title: 'Countdown', desc: 'Days remaining', value: '357' },
                        { emoji: '📸', title: 'Memories', desc: 'Captured moments', value: '100+' },
                        { emoji: '💝', title: 'Wishes', desc: 'Messages from friends', value: '43' },
                        { emoji: '🎮', title: 'Games', desc: 'Fun activities', value: '12' },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2 + index * 0.1 }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: '0 0 40px rgba(168, 85, 247, 0.6)',
                            }}
                            className="glass-card p-6 hover:bg-white/10 transition-all cursor-pointer group"
                        >
                            <motion.div
                                className="text-4xl mb-4"
                                whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
                                transition={{ duration: 0.5 }}
                            >
                                {item.emoji}
                            </motion.div>
                            <div className="text-3xl font-bold text-white mb-1">{item.value}</div>
                            <div className="text-sm font-semibold text-gray-300 mb-1">{item.title}</div>
                            <div className="text-xs text-gray-500">{item.desc}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
}

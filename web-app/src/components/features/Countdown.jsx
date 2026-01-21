import { useCountdown } from '../../hooks/useCountdown';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { useRef } from 'react';

export default function Countdown() {
    const targetDate = new Date('2025-12-17T00:00:00');
    const { days, hours, minutes, seconds } = useCountdown(targetDate);
    const ref = useRef(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['100px', '-100px']);

    const timeUnits = [
        { label: 'Days', value: days, icon: Calendar, color: 'from-purple-500 to-pink-500' },
        { label: 'Hours', value: hours, icon: Clock, color: 'from-pink-500 to-rose-500' },
        { label: 'Minutes', value: minutes, icon: Clock, color: 'from-blue-500 to-cyan-500' },
        { label: 'Seconds', value: seconds, icon: Clock, color: 'from-indigo-500 to-purple-500' },
    ];

    return (
        <section ref={ref} id="countdown" className="py-32 px-4 relative">
            <motion.div style={{ y }} className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
                        Time Until <span className="gradient-text">The Big Day</span>
                    </h2>
                    <p className="text-gray-400 text-lg">December 17, 2025 • The celebration begins</p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {timeUnits.map((unit, index) => (
                        <motion.div
                            key={unit.label}
                            initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.6,
                                type: 'spring',
                                stiffness: 100,
                            }}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 10,
                                boxShadow: '0 0 40px rgba(168, 85, 247, 0.6)',
                            }}
                            className="glass-card p-8 text-center group transition-all cursor-pointer relative overflow-hidden perspective-1000"
                        >
                            <motion.div
                                className={`absolute inset-0 bg-gradient-to-br ${unit.color} opacity-0 group-hover:opacity-20`}
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 90, 0],
                                }}
                                transition={{ duration: 4, repeat: Infinity }}
                            />
                            <div className="relative">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.3 }}
                                    transition={{ duration: 0.6 }}
                                >
                                    <unit.icon className="w-6 h-6 text-purple-400 mx-auto mb-4" />
                                </motion.div>
                                <motion.div
                                    className="text-5xl md:text-6xl font-black text-white mb-2 font-mono tabular-nums"
                                    key={unit.value}
                                    initial={{ scale: 1.2, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {String(unit.value).padStart(2, '0')}
                                </motion.div>
                                <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                                    {unit.label}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 text-center"
                >
                    <motion.p
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-gray-500 text-sm"
                    >
                        🎂 Every second brings us closer to an unforgettable celebration
                    </motion.p>
                </motion.div>
            </motion.div>
        </section>
    );
}

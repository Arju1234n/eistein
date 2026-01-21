import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const initialWishes = [
    "Chase those dreams! ✨",
    "You've got this! 🌟",
    "Good vibes only! 🎉",
    "Stay awesome! 💫",
    "Adventure awaits! 🚀",
    "Shine bright! ⭐",
    "You are loved! ❤️",
    "Make a wish! 🎂"
];

export default function WishWall() {
    const [revealed, setRevealed] = useState({});

    const toggleWish = (index) => {
        setRevealed(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <section id="wishes" className="py-32 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
                        Wish <span className="gradient-text">Wall</span>
                    </h2>
                    <p className="text-gray-400 text-lg flex items-center justify-center gap-2">
                        <Heart className="w-5 h-5 text-pink-400" />
                        Tap a heart to reveal a message
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {initialWishes.map((wish, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => toggleWish(index)}
                            className={`glass-card aspect-square p-6 flex items-center justify-center text-center cursor-pointer transition-all hover:scale-105 ${revealed[index]
                                    ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 glow-pink'
                                    : 'hover:bg-white/10'
                                }`}
                        >
                            <AnimatePresence mode="wait">
                                {revealed[index] ? (
                                    <motion.div
                                        key="text"
                                        initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                        exit={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-white font-bold text-lg"
                                    >
                                        {wish}
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="icon"
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.5 }}
                                        className="flex flex-col items-center gap-2"
                                    >
                                        <Heart size={48} className="text-pink-400 fill-pink-400 animate-pulse" />
                                        <Sparkles size={16} className="text-purple-400" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 text-center"
                >
                    <button className="px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold rounded-2xl hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/50 transition-all">
                        Add Your Own Wish 💖
                    </button>
                </motion.div>
            </div>
        </section>
    );
}

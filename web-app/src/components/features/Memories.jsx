import { motion } from 'framer-motion';
import { Image } from 'lucide-react';

const memories = [
    { id: 1, src: '/memories/m1.jpeg', caption: 'Golden Hour Giggles', date: 'Summer 2024', color: 'from-yellow-500/20 to-orange-500/20' },
    { id: 2, src: '/memories/m2.jpeg', caption: 'Street Chic', date: 'Sept 2024', color: 'from-purple-500/20 to-pink-500/20' },
    { id: 3, src: '/memories/m3.jpeg', caption: 'Dance Floor Royalty', date: 'Oct 2024', color: 'from-blue-500/20 to-cyan-500/20' },
    { id: 4, src: '/memories/m4.jpeg', caption: 'Calm & Cozy', date: 'Nov 2024', color: 'from-green-500/20 to-emerald-500/20' },
    { id: 5, src: '/memories/m5.jpeg', caption: 'Special Moment', date: 'Dec 2024', color: 'from-pink-500/20 to-rose-500/20' },
    { id: 6, src: '/images/memory6.svg', caption: 'Dancing under stars', date: 'July 2024', color: 'from-indigo-500/20 to-purple-500/20' },
];

export default function Memories() {
    return (
        <section id="memories" className="py-32 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
                        <span className="gradient-text">Captured Moments</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        A collection of beautiful memories that tell your story
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {memories.map((memory, index) => (
                        <motion.div
                            key={memory.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative glass-card overflow-hidden hover:bg-white/10 transition-all cursor-pointer"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${memory.color} opacity-0 group-hover:opacity-100 transition-opacity`} />

                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={memory.src}
                                    alt={memory.caption}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => e.target.src = 'https://placehold.co/600x400?text=Memory'}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                                    {memory.caption}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                    <Image className="w-4 h-4" />
                                    <span>{memory.date}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

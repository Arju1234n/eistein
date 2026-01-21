import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function IntroOverlay() {
    const [isVisible, setIsVisible] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setIsVisible(false), 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 40);

        return () => clearInterval(timer);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gray-900 text-white overflow-hidden"
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    {/* Animated Background */}
                    <div className="absolute inset-0 z-0 opacity-20">
                        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-purple-600 rounded-full blur-[150px] animate-pulse" />
                        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-indigo-600 rounded-full blur-[150px] animate-pulse delay-1000" />
                    </div>

                    <div className="relative z-10 text-center space-y-8">
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="mb-8"
                        >
                            <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl animate-spin-slow">
                                <Sparkles size={48} className="text-white" />
                            </div>
                        </motion.div>

                        <h1 className="text-4xl md:text-6xl font-black tracking-tight">
                            <span className="inline-block animate-bounce delay-100">H</span>
                            <span className="inline-block animate-bounce delay-200">a</span>
                            <span className="inline-block animate-bounce delay-300">p</span>
                            <span className="inline-block animate-bounce delay-100">p</span>
                            <span className="inline-block animate-bounce delay-200">y</span>
                            <span className="inline-block w-4"></span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                Birthday!
                            </span>
                        </h1>

                        <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden mx-auto mt-8 border border-gray-700">
                            <motion.div
                                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ ease: "linear" }}
                            />
                        </div>

                        <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">
                            Initializing Celebration Module... {progress}%
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

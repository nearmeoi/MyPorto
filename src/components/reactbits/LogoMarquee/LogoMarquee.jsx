import React from 'react';
import { motion } from 'framer-motion';

const LogoMarquee = ({ speed = 20, items = [] }) => {
    // Duplicate items to ensure smooth infinite scroll
    const marqueeItems = [...items, ...items, ...items, ...items];

    return (
        <div className="w-full overflow-hidden relative fade-mask-x">
            {/* Gradient Masks */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background-light dark:from-background-dark to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background-light dark:from-background-dark to-transparent z-10"></div>

            <motion.div
                className="flex gap-12 px-8 shrink-0 items-center justify-around min-w-full"
                initial={{ x: 0 }}
                animate={{ x: '-100%' }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop"
                }}
                style={{ width: "fit-content" }}
            >
                {marqueeItems.map((item, index) => (
                    <div key={index} className="flex flex-col items-center gap-2 group cursor-pointer shrink-0">
                        <div className="text-4xl md:text-5xl text-gray-400 group-hover:text-primary transition-colors duration-300 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100">
                            {item.icon}
                        </div>
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">
                            {item.name}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default LogoMarquee;

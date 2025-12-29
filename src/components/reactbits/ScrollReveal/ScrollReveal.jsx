import React from 'react';
import { motion } from 'framer-motion';

const ScrollReveal = ({
    children,
    className = "",
    y = 30,
    rotation = 0,
    delay = 0,
    duration = 0.6
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: y, rotate: rotation }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: duration,
                delay: delay,
                ease: "easeOut"
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default ScrollReveal;

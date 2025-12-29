import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Magnet = ({ children, padding = 100, disabled = false, magnetStrength = 2, ...props }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const magnetRef = useRef(null);

    useEffect(() => {
        if (disabled) {
            setPosition({ x: 0, y: 0 });
            return;
        }

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = magnetRef.current.getBoundingClientRect();

            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const dist = Math.sqrt(Math.pow(centerX - clientX, 2) + Math.pow(centerY - clientY, 2));

            if (dist < padding) {
                const x = (clientX - centerX) / magnetStrength;
                const y = (clientY - centerY) / magnetStrength;
                setPosition({ x, y });
            } else {
                setPosition({ x: 0, y: 0 });
            }
        };

        const handleMouseLeave = () => {
            setPosition({ x: 0, y: 0 });
        };

        window.addEventListener('mousemove', handleMouseMove);
        // Clean up
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [padding, disabled, magnetStrength]);

    const transitionStyle = "transform 0.3s ease-out"; // smooth return

    return (
        <div ref={magnetRef} {...props} style={{ display: "inline-block" }}>
            <motion.div
                animate={{ x: position.x, y: position.y }}
                transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
                style={{ display: "inline-block" }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default Magnet;

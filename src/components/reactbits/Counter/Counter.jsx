import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import './Counter.css';
// Simple Counter implementation using Framer Motion

function NumberColumn({ digit, height = 40 }) {
    const y = useSpring(0, { stiffness: 100, damping: 20 });

    useEffect(() => {
        y.set(-digit * height);
    }, [digit, height, y]);

    return (
        <div className="counter-column" style={{ height, overflow: 'hidden' }}>
            <motion.div style={{ y, display: 'flex', flexDirection: 'column' }}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <span key={num} className="counter-digit" style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {num}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}

const Counter = ({ value, label, className = "" }) => {
    const [digits, setDigits] = useState([]);

    useEffect(() => {
        const digitsArray = value.toString().split('').map(Number);
        setDigits(digitsArray);
    }, [value]);

    return (
        <div className={`flex flex-col items-center ${className}`}>
            <div className="flex items-end gap-1 font-bold text-4xl md:text-5xl text-primary overflow-hidden h-[40px] md:h-[50px]">
                {digits.map((digit, index) => (
                    <NumberColumn key={index} digit={digit} height={50} />
                ))}
                <span className="text-2xl md:text-3xl mb-1 ml-1 text-gray-400">+</span>
            </div>
            {label && <span className="text-gray-600 dark:text-gray-400 font-medium text-sm mt-2">{label}</span>}
        </div>
    );
};

export default Counter;

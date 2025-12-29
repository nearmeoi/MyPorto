import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CardStack = ({ items, offset = 10, scaleFactor = 0.06 }) => {
    const [cards, setCards] = useState(items);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards((prevCards) => {
                const newArray = [...prevCards];
                const first = newArray.shift();
                if (first) newArray.push(first);
                return newArray;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-60 w-full md:w-96 md:h-60 mx-auto">
            {cards.map((card, index) => {
                // limit to showing only first 3
                if (index > 2) return null;

                return (
                    <motion.div
                        key={card.id}
                        className="absolute bg-white dark:bg-gray-800 h-60 w-full md:w-96 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col justify-between"
                        style={{
                            transformOrigin: "top center",
                        }}
                        animate={{
                            top: index * -offset,
                            scale: 1 - index * scaleFactor,
                            zIndex: cards.length - index,
                            opacity: index === 0 ? 1 : 1 - index * 0.2
                        }}
                        transition={{
                            duration: 0.5
                        }}
                    >
                        <div className="font-normal text-gray-700 dark:text-gray-300">
                            {card.content}
                        </div>
                        <div>
                            <p className="text-gray-900 dark:text-white font-bold text-lg">
                                {card.name}
                            </p>
                            <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">
                                {card.designation}
                            </p>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
};

export default CardStack;

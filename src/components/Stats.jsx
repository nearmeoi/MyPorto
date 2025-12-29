import React from 'react';
import ScrollReveal from './reactbits/ScrollReveal/ScrollReveal';
import Counter from './reactbits/Counter/Counter';

const Stats = () => {
    const stats = [
        { value: 5, label: 'Years Exp.', suffix: '+' },
        { value: 20, label: 'Projects', suffix: '+' },
        { value: 100, label: 'Satisfied', suffix: '%' },
    ];

    return (
        <div className="px-4 md:px-8 py-6 md:py-12 max-w-5xl mx-auto w-full">
            <ScrollReveal
                className="grid grid-cols-3 gap-3 md:flex md:justify-center md:gap-12"
            >
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-center rounded-2xl bg-white dark:bg-gray-800/50 p-4 border border-gray-100 dark:border-gray-700/50 text-center shadow-sm md:w-40 md:h-32 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                        <div className="flex items-center text-primary text-2xl md:text-4xl font-bold">
                            <Counter
                                value={stat.value}
                                fontSize={36}
                                places={stat.value >= 100 ? [100, 10, 1] : [10, 1]}
                            />
                            <span>{stat.suffix}</span>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wide mt-1 md:mt-2">
                            {stat.label}
                        </p>
                    </div>
                ))}
            </ScrollReveal>
        </div>
    );
};

export default Stats;

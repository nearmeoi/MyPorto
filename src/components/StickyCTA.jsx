import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const StickyCTA = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            // Show button after scrolling down 300px (past the main hero area)
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const handleContactClick = () => {
        if (location.pathname !== '/') {
            navigate('/', { state: { targetId: 'contact' } });
            setTimeout(() => {
                const element = document.getElementById('contact');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            const element = document.getElementById('contact');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                    {/* Placeholder spacer to prevent content from being hidden behind fixed CTA on mobile */}
                    <div className="h-24 md:hidden"></div>

                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-6 left-0 right-0 px-4 z-40 md:hidden"
                    >
                        <button
                            onClick={handleContactClick}
                            className="w-full h-14 rounded-full bg-white dark:bg-[#1e2933] border border-gray-200 dark:border-gray-700 shadow-2xl flex items-center justify-between pl-6 pr-2 hover:bg-gray-50 dark:hover:bg-[#25323d] transition-colors group"
                        >
                            <div className="flex flex-col items-start">
                                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Have a project in mind?</span>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">Let&apos;s build something great</span>
                            </div>
                            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 group-active:scale-95 transition-transform">
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </div>
                        </button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default StickyCTA;

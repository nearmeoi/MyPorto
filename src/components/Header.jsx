import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

import { useNavigate, useLocation } from 'react-router-dom';

const Header = ({ showBackButton = false, title = null, rightAction = null }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', id: 'hero' },
        { name: 'About', id: 'about' },
        { name: 'Projects', id: 'projects' },
        { name: 'Contact', id: 'contact' },
    ];

    const handleNavigation = (id) => {
        setIsMenuOpen(false);
        if (location.pathname !== '/') {
            navigate('/', { state: { targetId: id } });
            // You might need a useEffect in Home.jsx to handle scrolling after navigation
            // For now, simple navigation
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    const headerOffset = 80;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }
            }, 100);
        } else {
            const element = document.getElementById(id);
            if (element) {
                const headerOffset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        }
    };

    return (
        <header className="sticky top-0 z-50">
            {/* Main navbar area with fixed height */}
            <div className={`transition-all duration-300 ${isScrolled ? 'py-2' : 'py-0'}`}>
                <div className={`transition-all duration-300 ${isScrolled
                    ? 'max-w-3xl mx-auto px-2'
                    : 'w-full'
                    }`}>
                    {/* Navbar pill/bar */}
                    <div className={`relative backdrop-blur-md ${isScrolled
                        ? `bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-lg shadow-black/5 dark:shadow-black/20 ${isMenuOpen ? 'rounded-t-[28px] border-b-0' : 'rounded-full'}`
                        : 'bg-background-light/80 dark:bg-background-dark/80 border-b border-gray-200 dark:border-gray-800'
                        }`}>
                        {/* Nav bar row */}
                        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled
                            ? 'max-w-3xl mx-auto px-4 h-14'
                            : 'max-w-7xl mx-auto px-4 md:px-8 h-16'
                            }`}>
                            {/* Left Section */}
                            <div className="flex items-center gap-3">
                                {showBackButton ? (
                                    <button onClick={() => navigate('/')} className="flex items-center gap-2 group">
                                        <div className={`flex shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300 ${isScrolled ? 'h-8 w-8' : 'h-10 w-10'}`}>
                                            <span className={`material-symbols-outlined transition-all duration-300 ${isScrolled ? 'text-[18px]' : 'text-[24px]'}`}>arrow_back</span>
                                        </div>
                                        <span className={`font-bold tracking-tight text-gray-900 dark:text-white transition-all duration-300 group-hover:text-primary ${isScrolled ? 'text-sm' : 'text-lg'}`}>
                                            Back
                                        </span>
                                    </button>
                                ) : (
                                    <button onClick={() => handleNavigation('hero')} className="flex items-center gap-2">
                                        <div className={`flex shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 ${isScrolled ? 'h-8 w-8' : 'h-10 w-10'}`}>
                                            <span className={`material-symbols-outlined transition-all duration-300 ${isScrolled ? 'text-[18px]' : 'text-[24px]'}`}>code</span>
                                        </div>
                                        <span className={`font-bold tracking-tight text-gray-900 dark:text-white transition-all duration-300 ${isScrolled ? 'text-sm' : 'text-lg'}`}>Akmal.dev</span>
                                    </button>
                                )}
                            </div>

                            {/* Center - Desktop Navigation */}
                            <nav className="hidden md:flex items-center gap-1">
                                {navLinks.map((link) => (
                                    <button
                                        key={link.name}
                                        onClick={() => handleNavigation(link.id)}
                                        className="relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 text-gray-600 dark:text-gray-300 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800"
                                    >
                                        {link.name}
                                    </button>
                                ))}
                            </nav>

                            {/* Right Section */}
                            <div className="flex items-center gap-1">
                                {rightAction}

                                {/* Dark Mode Toggle */}
                                <button
                                    onClick={toggleTheme}
                                    className={`flex items-center justify-center rounded-full text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 transition-all duration-300 ${isScrolled ? 'h-8 w-8' : 'h-10 w-10'}`}
                                    aria-label="Toggle Dark Mode"
                                >
                                    <span className={`material-symbols-outlined transition-all duration-300 ${isScrolled ? 'text-[18px]' : 'text-[24px]'}`}>
                                        {isDark ? 'light_mode' : 'dark_mode'}
                                    </span>
                                </button>

                                {/* Mobile Menu Button */}
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className={`md:hidden flex items-center justify-center rounded-full text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 transition-all duration-300 ${isScrolled ? 'h-8 w-8' : 'h-10 w-10'}`}
                                >
                                    <span className={`material-symbols-outlined transition-all duration-300 ${isScrolled ? 'text-[18px]' : 'text-[24px]'}`}>{isMenuOpen ? 'close' : 'menu'}</span>
                                </button>
                            </div>
                        </div>

                        {/* Mobile Menu - Absolute positioned, seamlessly connected */}
                        <div className={`md:hidden absolute left-0 right-0 top-full -mt-px overflow-hidden transition-all duration-300 ease-out z-50 ${isScrolled
                            ? 'bg-white dark:bg-gray-900 backdrop-blur-md border border-t-0 border-gray-200 dark:border-gray-700 rounded-b-[28px] shadow-lg'
                            : 'bg-white dark:bg-gray-900 backdrop-blur-md shadow-lg'
                            } ${isMenuOpen
                                ? 'max-h-60 opacity-100'
                                : 'max-h-0 opacity-0 pointer-events-none'
                            }`}
                        >
                            <nav className="px-4 py-3 flex flex-col gap-1">
                                {navLinks.map((link) => (
                                    <button
                                        key={link.name}
                                        onClick={() => handleNavigation(link.id)}
                                        className="w-full text-left px-4 py-2 rounded-xl text-sm font-semibold transition-colors text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                                    >
                                        {link.name}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

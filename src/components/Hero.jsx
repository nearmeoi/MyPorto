import { motion } from 'framer-motion';
import Typewriter from './Typewriter';
import RotatingText from './reactbits/RotatingText/RotatingText';
import Magnet from './reactbits/Magnet/Magnet';

import { SiGithub, SiInstagram, SiWhatsapp, SiFacebook } from "react-icons/si";

const Hero = () => {
    const socialLinks = [
        { icon: <SiGithub />, url: 'https://github.com/nearmeoi', label: 'GitHub', color: 'hover:text-gray-900 dark:hover:text-white' },
        { icon: <SiInstagram />, url: 'https://instagram.com/nearmeoi', label: 'Instagram', color: 'hover:text-pink-500' },
        { icon: <SiWhatsapp />, url: 'https://wa.me/6289517153324', label: 'WhatsApp', color: 'hover:text-green-500' },
        { icon: <SiFacebook />, url: 'https://facebook.com/ezzpezee', label: 'Facebook', color: 'hover:text-blue-600' },
    ];

    return (
        <div className="flex flex-col items-center justify-start md:justify-start px-4 pt-16 pb-32 md:px-8 md:pt-4 gap-8 md:gap-4 max-w-5xl mx-auto w-full min-h-[calc(100vh-80px)] text-center relative">
            {/* Avatar Section - Centered */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative flex-shrink-0"
            >
                {/* Dark Mode Glow Effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full bg-primary/20 blur-[100px] opacity-0 dark:opacity-100 transition-all duration-500 -z-10"></div>

                <div className="relative w-80 h-80 max-w-full md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] rounded-full p-4 bg-yellow-400/20 backdrop-blur-sm border-2 border-yellow-400/50">
                    <div className="w-full h-full rounded-full overflow-hidden shadow-2xl bg-yellow-400">
                        <video
                            src="/MeV.mp4"
                            className="w-full h-full object-cover bg-yellow-400"
                            autoPlay
                            muted
                            playsInline
                            preload="auto"
                            webkit-playsinline="true"
                            onEnded={(e) => {
                                e.target.currentTime = 0;
                                e.target.play();
                            }}
                        />
                    </div>
                </div>
            </motion.div>

            {/* Text Section */}
            <div className="flex flex-col gap-4 md:gap-6 items-center justify-center max-w-3xl">
                <div className="flex flex-col gap-2 items-center">
                    <div className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white flex flex-wrap items-center justify-center gap-2">
                        <Typewriter
                            prefix="Hi, I'm "
                            names={["Akmal", "Al", "Faizal", "Akmal Al Faizal"]}
                            typingSpeed={80}
                            deletingSpeed={40}
                            pauseTime={1500}
                            className="text-gray-900 dark:text-white"
                        />
                    </div>

                    <div className="text-gray-600 dark:text-gray-400 text-base md:text-2xl font-medium leading-relaxed flex flex-wrap items-center justify-center gap-2">
                        <span>I am a</span>
                        <div className="h-8 md:h-10 overflow-hidden flex items-center min-w-[140px] md:min-w-[180px] justify-center">
                            <RotatingText
                                texts={['Full Stack Web', 'Android Developer', 'UI/UX Designer']}
                                mainClassName="px-2 py-0.5 bg-primary/10 text-primary rounded-lg font-bold truncate"
                                staggerFrom="last"
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                exit={{ y: "-120%" }}
                                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                                rotationInterval={3000}
                            />
                        </div>
                    </div>


                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2 items-center justify-center">
                    <Magnet padding={50} magnetStrength={3}>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                                const contactSection = document.getElementById('contact');
                                if (contactSection) {
                                    contactSection.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className="w-full sm:w-auto h-10 md:h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm md:text-base shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 px-6 md:px-8"
                        >
                            <span className="material-symbols-outlined text-[18px] md:text-[20px]">waving_hand</span>
                            Hire Me!
                        </motion.button>
                    </Magnet>

                    <Magnet padding={50} magnetStrength={3}>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full sm:w-auto h-10 md:h-12 rounded-xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-primary text-gray-900 dark:text-white font-bold text-sm md:text-base transition-all flex items-center justify-center gap-2 px-6 md:px-8"
                            aria-label="Download Resume"
                        >
                            <span className="material-symbols-outlined text-[18px] md:text-[20px]">download</span>
                            Download CV
                        </motion.button>
                    </Magnet>
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-6 mt-4">
                    {socialLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-2xl text-gray-500 dark:text-gray-400 transition-all duration-300 transform hover:scale-110 ${link.color}`}
                            aria-label={link.label}
                        >
                            {link.icon}
                        </a>
                    ))}
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-20 left-0 w-full flex flex-row items-center justify-center gap-2 cursor-pointer z-50 pointer-events-auto"
                onClick={() => {
                    const aboutSection = document.getElementById('about');
                    if (aboutSection) {
                        aboutSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }}
            >
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Scroll Down</span>
                <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center justify-center text-gray-400"
                >
                    <span className="material-symbols-outlined text-xl">keyboard_arrow_down</span>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Hero;

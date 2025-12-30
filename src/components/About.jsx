import { motion } from 'framer-motion';


const About = () => {


    return (
        <div className="px-3 md:px-8 pt-6 pb-2 md:pt-16 md:pb-2 max-w-7xl mx-auto w-full">
            <div className="flex flex-col items-center text-center space-y-3 md:space-y-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white"
                >
                    About <span className="text-primary">Me</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-600 dark:text-gray-400 text-sm md:text-lg leading-relaxed mx-auto text-justify md:text-center"
                >
                    Fresh graduate in Informatics Engineering (Software Engineering) from Universitas Dipa Makassar with a GPA of 3.80/4.00 (Cum Laude). <br className="hidden md:block" />
                    Experienced in both backend and frontend development as well as database management through academic projects. <br className="hidden md:block" />
                    Developed a school information system web application for SMPN 34 Makassar as a final project. <br className="hidden md:block" />
                    Strong interest in software development and information technology, with solid skills in <br className="hidden md:block" />
                    programming, web application development, and information system management.
                </motion.p>
                <div className="flex flex-wrap gap-2 md:gap-4 justify-center mt-3 md:mt-4">
                    <span className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium text-xs md:text-sm">Problem Solver</span>
                    <span className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium text-xs md:text-sm">Creative Thinker</span>
                    <span className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium text-xs md:text-sm">Fast Learner</span>
                </div>
            </div>
        </div>
    );
};

export default About;

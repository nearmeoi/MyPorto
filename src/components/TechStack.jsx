import React from 'react';
import ScrollReveal from './reactbits/ScrollReveal/ScrollReveal';
import LogoMarquee from './reactbits/LogoMarquee/LogoMarquee';
import { SiJavascript, SiReact, SiTypescript, SiTailwindcss, SiNodedotjs, SiGit, SiNextdotjs, SiAndroid, SiFigma, SiFirebase, SiPython, SiDocker, SiPostgresql, SiMongodb, SiVuedotjs, SiFlutter, SiPhp, SiLaravel } from "react-icons/si";

const TechStack = () => {
    const techs = [
        { name: 'JavaScript', icon: <SiJavascript />, color: 'text-yellow-400' },
        { name: 'React', icon: <SiReact />, color: 'text-[#61DAFB]' },
        { name: 'TypeScript', icon: <SiTypescript />, color: 'text-[#3178C6]' },
        { name: 'Tailwind', icon: <SiTailwindcss />, color: 'text-[#38BDF8]' },
        { name: 'Node.js', icon: <SiNodedotjs />, color: 'text-green-500' },
        { name: 'Git', icon: <SiGit />, color: 'text-orange-500' },
        { name: 'Next.js', icon: <SiNextdotjs />, color: 'text-white' },
        { name: 'Android', icon: <SiAndroid />, color: 'text-green-400' },
        { name: 'Figma', icon: <SiFigma />, color: 'text-pink-500' },
        { name: 'Firebase', icon: <SiFirebase />, color: 'text-yellow-500' },
        { name: 'Python', icon: <SiPython />, color: 'text-blue-500' },
        { name: 'Docker', icon: <SiDocker />, color: 'text-blue-400' },
        { name: 'PostgreSQL', icon: <SiPostgresql />, color: 'text-blue-300' },
        { name: 'MongoDB', icon: <SiMongodb />, color: 'text-green-500' },
        { name: 'Vue', icon: <SiVuedotjs />, color: 'text-green-400' },
        { name: 'Flutter', icon: <SiFlutter />, color: 'text-cyan-400' },
        { name: 'PHP', icon: <SiPhp />, color: 'text-indigo-400' },
        { name: 'Laravel', icon: <SiLaravel />, color: 'text-red-600' },
    ];

    return (
        <ScrollReveal className="flex flex-col gap-4 pt-2 pb-6 md:pt-2 md:pb-12 px-0 max-w-4xl mx-auto w-full overflow-hidden">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center mb-4">
                Tech Stack & Skills
            </h3>

            <LogoMarquee items={techs} speed={40} />

        </ScrollReveal>
    );
};

export default TechStack;

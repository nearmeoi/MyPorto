import Layout from '../components/Layout';
import Hero from '../components/Hero';

import TechStack from '../components/TechStack';
import Projects from '../components/Projects';
import StickyCTA from '../components/StickyCTA';
import About from '../components/About';
import Contact from '../pages/Contact'; // Using the page component as a section
import Particles from '../components/reactbits/Particles/Particles';

import { useTheme } from '../context/ThemeContext';
import { useEffect } from 'react';

function Home() {
    const { isDark } = useTheme();

    useEffect(() => {
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
    }, []);

    return (
        <Layout>
            <div className="fixed inset-0 z-[0] pointer-events-none">
                <Particles
                    particleCount={70}
                    particleColor={isDark ? "#ffffff" : "#000000"}
                    speed={0.3}
                    size={2}
                    className="opacity-20 dark:opacity-40"
                />
            </div>

            <div className="relative z-10">
                <section id="hero">
                    <Hero />
                </section>



                <section id="about">
                    <About />
                </section>

                <section id="tech">
                    <TechStack />
                </section>

                <section id="projects">
                    <Projects />
                </section>

                <section id="contact">
                    <Contact />
                    <StickyCTA />
                </section>
            </div>
        </Layout>
    );
}

export default Home;

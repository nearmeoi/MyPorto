import { Link } from 'react-router-dom';
import ScrollReveal from './reactbits/ScrollReveal/ScrollReveal';
import StarBorder from './custom/StarBorder/StarBorder';

const Projects = () => {
    const projects = [
        {
            title: 'Project Alpha',
            description: 'A cutting-edge web application built with React and Node.js.',
            tags: ['React', 'Node.js', 'MongoDB'],
            link: '#',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
        },
        {
            title: 'Beta Mobile',
            description: 'Native mobile experience for efficient task management.',
            tags: ['React Native', 'Firebase'],
            link: '#',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2340&auto=format&fit=crop'
        },
        {
            title: 'Gamma Dashboard',
            description: 'Analytics dashboard with real-time data visualization.',
            tags: ['Next.js', 'Chart.js', 'Tailwind'],
            link: '#',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop'
        }
    ];

    return (
        <div className="px-3 md:px-8 py-4 md:py-12 max-w-5xl mx-auto w-full">
            <ScrollReveal className="flex flex-col gap-3 md:gap-8">
                <div className="text-center mb-2 md:mb-8">
                    <h2 className="text-xl md:text-4xl font-bold text-gray-900 dark:text-white">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-xs md:text-base text-gray-600 dark:text-gray-400 mt-1 md:mt-2">
                        A selection of my recent work
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                    {projects.map((project, index) => (
                        <div key={index} className="h-full">
                            <StarBorder
                                as="div"
                                className="h-full bg-white dark:bg-gray-800 p-0 shadow-lg hover:shadow-xl transition-shadow flex flex-col"
                                color="white"
                                speed="6s"
                            >
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="block relative h-32 md:h-48 overflow-hidden group">
                                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                                        <span className="bg-white/90 dark:bg-black/90 text-gray-900 dark:text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                            View Demo
                                        </span>
                                    </div>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </a>

                                <div className="p-3 md:p-6 flex flex-col flex-1">
                                    <h3 className="text-sm md:text-xl font-bold text-gray-900 dark:text-white mb-0.5 md:mb-2">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-2 md:mb-4 line-clamp-2 text-[11px] md:text-sm">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-1 md:gap-2 mb-auto">
                                        {project.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="px-1.5 py-0.5 md:px-2 md:py-1 text-[10px] md:text-xs font-medium rounded bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-3 md:mt-6 pt-2 md:pt-4 border-t border-gray-100 dark:border-gray-700/50">
                                        <a
                                            href={project.link}
                                            className="inline-flex items-center text-primary font-semibold hover:underline text-xs md:text-sm"
                                        >
                                            View Project <span className="material-symbols-outlined text-xs md:text-sm ml-1">arrow_forward</span>
                                        </a>
                                    </div>
                                </div>
                            </StarBorder>
                        </div>
                    ))}
                </div>
            </ScrollReveal>

            <div className="flex justify-center mt-8 md:mt-12">
                <Link to="/projects" className="inline-block">
                    <button
                        className="flex items-center gap-2 px-5 py-2.5 md:px-8 md:py-4 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group"
                    >
                        <span className="font-bold text-sm md:text-base text-gray-900 dark:text-white group-hover:text-primary transition-colors">View All Projects</span>
                        <span className="material-symbols-outlined text-sm md:text-base text-gray-400 group-hover:text-primary transition-colors group-hover:translate-x-1 duration-300">arrow_forward</span>
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default Projects;

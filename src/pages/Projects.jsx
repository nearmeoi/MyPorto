import React, { useState } from 'react';
import Layout from '../components/Layout';

const Projects = () => {
    const [filter, setFilter] = useState('All');

    const projects = [
        {
            id: 1,
            title: "E-Commerce Dashboard",
            year: "2023",
            description: "A comprehensive admin panel for managing inventory, tracking orders, and visualizing sales data in real-time.",
            tags: ["React", "Redux", "AntDesign"],
            status: "Completed",
            statusColor: "green",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYX6qlGzzzWwkcjXPiJbUVJma4Ju4l4poPvxvm1SQerIFINk2TP_e7pIA4uCFkTiY3EtoEOJIE3fLzTBHZ2XUZsx1ff6_UcVHtlZCGspXF6Cpw2ouTPWylHwTPVzqIgrxY4Gm8j5jXk0ySHROJNTJN5hK3yM_FmfUeSUif01rbpTUyDphaPGiXoMGuM_wY2IBU7gkNAjPmrjHUBBw_Edn1ClcaADYe69nHammGB8I5MKR-JsGrcCdp42Phu-CDaX3rI2Z4gNVE_ti3",
            category: "React"
        },
        {
            id: 2,
            title: "Crypto Wallet App",
            year: "2024",
            description: "Real-time cryptocurrency tracker utilizing the CoinGecko API for live price updates and portfolio management.",
            tags: ["Vue.js", "Tailwind", "Chart.js"],
            status: "In Progress",
            statusColor: "yellow",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARV-8zg5pfXz5dINeqR-qybMUz6c9J0IMH-mE_QK4UTr6Z2EDtj0QL8IT6g88pP3-d7JckQwfJHvsj6vdJw_Ga7xKZ3bFWEDIvX8uWzVoN9-0FYjTn_rbxmsOss46QxshjsGGiLeSAXNWggN6Hm509IJWzAGiK1bf9jsD38ZD49pylhze_maBiXqDA3oab2f4Mme8l_Qjh1fACKSmdwmuHh_z-aFzh4Yrj3o-iDBcti2GtaUOKCrSMOmU4jaNVL69jDVRdK1ot-iU_",
            category: "Vue"
        },
        {
            id: 3,
            title: "High-Perf Blog",
            year: "2023",
            description: "A statically generated personal blog focused on web vitals, accessibility, and SEO optimization.",
            tags: ["Next.js", "MDX", "Vercel"],
            status: null,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRCP7_lHTOFH-QyNH_wkIBzj9J7x0BtZZHr3krn3VxVJAsycuCmc-ZduRf0XkCS8cfA2neJ8liclLD-ObAX6xmdnpikFKzoVxP3-A_2P2oaUDG6MCf9-qATURwX1k-aFAJpgU-_IL0GLkNmP6Cqij21Dn3g6NZ4itwny80M0wSqqPLKuQNOP4YAavtKGnAsESbyiQn63YCvK1dFVKvT34lddCipXU4KgU2YxX1-fQAm6XoBE0ickHRTnQA6P_RvWTJ-zzVXagvPW0Q",
            category: "Next.js"
        }
    ];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => p.category === filter || p.tags.some(t => t.includes(filter)));

    const filters = ["All", "React", "Vue", "Next.js", "Mobile"];

    return (
        <Layout showBackButton={true}>
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
                {/* Page Title & Description */}
                <div className="mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">Daftar Proyek</h1>
                    <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg max-w-2xl">
                        Koleksi proyek-proyek yang telah saya kerjakan, mulai dari web apps hingga mobile applications.
                    </p>
                </div>

                {/* Filter Chips */}
                <div className="mb-8">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                        {filters.map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`flex h-10 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-semibold transition-all ${filter === f
                                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {filteredProjects.map((project) => (
                        <article
                            key={project.id}
                            className="group flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-gray-800/50 shadow-sm border border-gray-100 dark:border-gray-700/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                        >
                            <div
                                className="relative w-full aspect-video bg-gray-200 dark:bg-gray-800 bg-cover bg-center overflow-hidden"
                                style={{ backgroundImage: `url('${project.image}')` }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                                {/* Status Badge */}
                                {project.status && (
                                    <div className="absolute bottom-3 left-3">
                                        <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-inset backdrop-blur-sm ${project.statusColor === 'green'
                                            ? 'bg-green-500/20 text-green-400 ring-green-500/30'
                                            : 'bg-yellow-500/20 text-yellow-400 ring-yellow-500/30'
                                            }`}>
                                            {project.status}
                                        </span>
                                    </div>
                                )}

                                {/* Arrow Icon */}
                                <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                    <span className="material-symbols-outlined text-white text-sm">arrow_outward</span>
                                </div>
                            </div>

                            <div className="flex flex-col p-5 gap-4 flex-1">
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight group-hover:text-primary transition-colors">{project.title}</h3>
                                        <span className="text-xs text-gray-500 font-medium bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md">{project.year}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                                        {project.description}
                                    </p>
                                </div>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="inline-flex items-center rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{tag}</span>
                                    ))}
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 pt-3 border-t border-gray-100 dark:border-gray-700/50">
                                    <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary h-11 px-4 text-sm font-semibold text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                                        <span className="material-symbols-outlined text-[18px]">visibility</span>
                                        Demo
                                    </button>
                                    <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-100 dark:bg-gray-700 h-11 px-4 text-sm font-semibold text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                        <span className="material-symbols-outlined text-[18px]">code</span>
                                        Code
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Projects;

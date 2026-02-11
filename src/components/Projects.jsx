import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        title: "E-Tracker",
        desc: "Full-stack expense tracking web app with authentication and dashboard.",
        tech: ["Django", "Python", "PostgreSQL", "Bootstrap"],
        featured: true,
        github: "#",
        live: "#"
    },
    {
        title: "MovieMate",
        desc: "JavaScript movie browsing app with dynamic rendering and API integration.",
        tech: ["JavaScript", "API", "HTML/CSS"],
        github: "#",
        live: "#"
    },
    {
        title: "Split Bill",
        desc: "PHP-based expense splitting system with financial calculation logic.",
        tech: ["PHP", "MySQL", "Logic"],
        github: "#",
        live: "#"
    },
    {
        title: "Currency Converter",
        desc: "Java-based conversion application demonstrating OOP principles.",
        tech: ["Java", "OOP"],
        github: "#",
        live: "#"
    },
    {
        title: "EcoBuilders",
        desc: "Static HTML multi-page website with semantic structure.",
        tech: ["HTML", "CSS", "UI Design"],
        github: "#",
        live: "#"
    }
];

const Projects = () => {
    return (
        <section id="portfolio" className="py-20 bg-secondary relative">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-16">
                    Featured <span className="text-primary">Projects</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative group overflow-hidden rounded-xl bg-[#112240] border ${project.featured ? 'border-accent' : 'border-gray-800'} hover:border-primary transition-all duration-300 shadow-lg`}
                        >
                            <div className="p-8 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    {project.featured && <span className="text-xs bg-accent text-secondary px-2 py-1 rounded font-bold">Featured</span>}
                                </div>

                                <p className="text-gray-400 mb-6 flex-grow">{project.desc}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex space-x-4 mt-auto">
                                    <a href={project.github} className="flex items-center text-gray-300 hover:text-white transition-colors">
                                        <FaGithub className="mr-2" /> Code
                                    </a>
                                    {project.live && (
                                        <a href={project.live} className="flex items-center text-gray-300 hover:text-white transition-colors">
                                            <FaExternalLinkAlt className="mr-2" /> Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

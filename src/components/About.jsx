import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaBriefcase, FaAws } from 'react-icons/fa';

const About = () => {
    return (
        <section id="about" className="py-20 bg-secondary relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl font-bold text-center mb-12">
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">About Me</span>
                    </h2>

                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 shadow-2xl relative">
                        {/* Glow effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-20 blur-lg rounded-2xl -z-10"></div>

                        <p className="text-gray-300 text-lg leading-relaxed mb-8 text-justify">
                            <span className="text-primary font-semibold">Muhammed Mubarak V P</span> is a detail-oriented Software Engineer based in Dubai, UAE, with a Master’s in Computer Applications and expertise in Python, Django, AWS, and full-stack web development. He specializes in building secure, scalable web applications, RESTful APIs, and cloud-ready solutions. With certifications in Data Science, AI, Machine Learning, and Cloud Computing, his passion lies in leveraging emerging technologies to solve real-world problems. His goal is to advance into senior AI-driven engineering roles contributing to cutting-edge projects.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="flex items-center space-x-3 bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-accent transition-colors">
                                <FaMapMarkerAlt className="text-accent text-2xl" />
                                <div>
                                    <h4 className="text-gray-400 text-sm">Location</h4>
                                    <p className="font-semibold">Dubai, UAE</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3 bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-accent transition-colors">
                                <FaBriefcase className="text-accent text-2xl" />
                                <div>
                                    <h4 className="text-gray-400 text-sm">Experience</h4>
                                    <p className="font-semibold">2024–Present (Freelance)</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3 bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-accent transition-colors group">
                                <FaAws className="text-[#FF9900] text-3xl group-hover:scale-110 transition-transform" />
                                <div>
                                    <h4 className="text-gray-400 text-sm">Certification</h4>
                                    <p className="font-semibold">AWS Certified Developer</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;

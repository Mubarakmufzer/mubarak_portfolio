import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-[#0a192f] relative">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-16">
                    Experience & <span className="text-accent">Education</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Experience Column */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center text-primary">
                            <FaBriefcase className="mr-3" /> Professional Experience
                        </h3>

                        <div className="border-l-2 border-gray-700 pl-8 ml-3 space-y-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] bg-secondary border-2 border-accent w-5 h-5 rounded-full"></span>
                                <h4 className="text-xl font-bold text-white">Freelance Software Developer</h4>
                                <p className="text-accent text-sm mb-2">Dubai, UAE | 2024–2025</p>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Designed and developed full-stack web applications. Implemented authentication, RBAC, RESTful APIs. Optimized database queries for performance. Deployed scalable solutions using AWS. Used GitHub for version control and collaboration.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center text-primary">
                            <FaGraduationCap className="mr-3" /> Education
                        </h3>

                        <div className="border-l-2 border-gray-700 pl-8 ml-3 space-y-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] bg-secondary border-2 border-accent w-5 h-5 rounded-full"></span>
                                <h4 className="text-xl font-bold text-white">Master of Computer Applications (MCA)</h4>
                                <p className="text-accent text-sm mb-2">MG University – 2024</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] bg-secondary border-2 border-accent w-5 h-5 rounded-full"></span>
                                <h4 className="text-xl font-bold text-white">Bachelor of Computer Applications (BCA)</h4>
                                <p className="text-accent text-sm mb-2">University of Calicut – 2022</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;

import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "Languages",
        skills: ["Python", "PHP", "SQL", "JavaScript"]
    },
    {
        category: "Frameworks",
        skills: ["Django", "Laravel", "React.js"]
    },
    {
        category: "Cloud & DB",
        skills: ["AWS", "MySQL", "SQL Server"]
    },
    {
        category: "Expertise",
        skills: ["Restful APIs", "AI/ML Integration", "System Architecture", "Security"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-[#0a192f] relative">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold text-center mb-16"
                >
                    Skills & <span className="text-accent">Expertise</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-[#112240] p-6 rounded-xl border-l-4 border-primary hover:border-accent transition-all duration-300 hover:-translate-y-2 shadow-lg group"
                        >
                            <h3 className="text-xl font-bold mb-6 text-white group-hover:text-primary transition-colors">
                                {category.category}
                            </h3>
                            <div className="space-y-4">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-base font-medium text-gray-300">{skill}</span>
                                        </div>
                                        <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '85%' }} // Simulated progress
                                                transition={{ duration: 1, delay: 0.5 }}
                                                className="bg-gradient-to-r from-primary to-accent h-2.5 rounded-full"
                                            ></motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;

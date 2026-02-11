import { motion } from 'framer-motion';
import { FaCode, FaServer, FaCloud, FaBrain } from 'react-icons/fa';

const services = [
    {
        icon: <FaCode />,
        title: "Web Development",
        desc: "Design and build secure, scalable full-stack applications using Django, Laravel, React.js, HTML, and CSS."
    },
    {
        icon: <FaServer />,
        title: "API Development",
        desc: "Develop RESTful APIs with authentication, authorization (RBAC), and optimized database performance."
    },
    {
        icon: <FaCloud />,
        title: "Cloud Deployment",
        desc: "Deploy and manage scalable cloud-ready applications on AWS following security best practices."
    },
    {
        icon: <FaBrain />,
        title: "AI Solutions",
        desc: "Build predictive models, intelligent systems, and AI-driven features tailored to business requirements."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-secondary relative">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-16">
                    My <span className="text-primary">Services</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                            className="bg-[#112240] p-8 rounded-2xl border border-gray-800 hover:border-accent shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.2)] transition-all group"
                        >
                            <div className="text-4xl text-primary mb-6 group-hover:text-accent transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

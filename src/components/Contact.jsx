import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const Contact = () => {
    return (
        <footer id="contact" className="bg-[#0a192f] border-t border-gray-800 relative overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 blur-sm"></div>

            <div className="container mx-auto px-6 py-20">
                <div className="grid md:grid-cols-2 gap-12 mb-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl font-bold mb-6">Get In <span className="text-primary">Touch</span></h2>
                        <p className="text-gray-400 text-lg mb-8">
                            I'm currently looking for new opportunities as a Software Engineer.
                            Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-4 text-gray-300 hover:text-white transition-colors">
                                <div w-12 h-12 className="bg-gray-800 p-3 rounded-full text-primary">
                                    <FaPhone />
                                </div>
                                <span>+971 58 886 8554</span>
                            </div>
                            <div className="flex items-center space-x-4 text-gray-300 hover:text-white transition-colors">
                                <div w-12 h-12 className="bg-gray-800 p-3 rounded-full text-primary">
                                    <FaEnvelope />
                                </div>
                                <span>muhammedmubarak204@gmail.com</span>
                            </div>
                            <div className="flex items-center space-x-4 text-gray-300 hover:text-white transition-colors">
                                <div w-12 h-12 className="bg-gray-800 p-3 rounded-full text-primary">
                                    <FaMapMarkerAlt />
                                </div>
                                <span>Dubai, United Arab Emirates</span>
                            </div>
                        </div>

                        <div className="flex space-x-6 mt-8">
                            <a href="http://www.linkedin.com/in/muhammed-mubarak" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary text-2xl transition-colors">
                                <FaLinkedin />
                            </a>
                            <a href="https://github.com/Mubarakmufzer" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary text-2xl transition-colors">
                                <FaGithub />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary text-2xl transition-colors">
                                <FaInstagram />
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="bg-[#112240] p-8 rounded-2xl border border-gray-800 shadow-xl"
                    >
                        <div className="space-y-6">
                            <div>
                                <label className="block text-gray-400 mb-2 text-sm">Your Name</label>
                                <input type="text" className="w-full bg-[#0a192f] border border-gray-700 rounded-lg p-3 text-white focus:border-primary focus:outline-none transition-colors" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-gray-400 mb-2 text-sm">Your Email</label>
                                <input type="email" className="w-full bg-[#0a192f] border border-gray-700 rounded-lg p-3 text-white focus:border-primary focus:outline-none transition-colors" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-gray-400 mb-2 text-sm">Message</label>
                                <textarea rows="4" className="w-full bg-[#0a192f] border border-gray-700 rounded-lg p-3 text-white focus:border-primary focus:outline-none transition-colors" placeholder="Hello, I'd like to discuss..."></textarea>
                            </div>
                            <button className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(0,123,255,0.5)] transition-all transform hover:-translate-y-1">
                                Send Message
                            </button>
                        </div>
                    </motion.form>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; 2026 Muhammed Mubarak V P. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Contact;

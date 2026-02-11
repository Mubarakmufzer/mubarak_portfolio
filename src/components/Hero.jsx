import { motion } from 'framer-motion';
import profileImg from '../assets/profile_screenshot.png';
import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const Hero = () => {
    const particlesInit = useCallback(async engine => {
        await loadSlim(engine);
    }, []);

    return (
        <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-secondary">
            {/* Particle Background */}
            <Particles
                id="tsparticles"
                init={particlesInit}
                options={{
                    background: { color: { value: "transparent" } },
                    fpsLimit: 120,
                    interactivity: {
                        events: {
                            onClick: { enable: true, mode: "push" },
                            onHover: { enable: true, mode: "repulse" },
                            resize: true,
                        },
                        modes: {
                            push: { quantity: 4 },
                            repulse: { distance: 200, duration: 0.4 },
                        },
                    },
                    particles: {
                        color: { value: "#007BFF" },
                        links: {
                            color: "#00f3ff",
                            distance: 150,
                            enable: true,
                            opacity: 0.5,
                            width: 1,
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: { default: "bounce" },
                            random: false,
                            speed: 2,
                            straight: false,
                        },
                        number: { density: { enable: true, area: 800 }, value: 80 },
                        opacity: { value: 0.5 },
                        shape: { type: "circle" },
                        size: { value: { min: 1, max: 3 } },
                    },
                    detectRetina: true,
                }}
                className="absolute inset-0 z-0"
            />

            <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-accent font-bold text-xl mb-2 tracking-wide">HELLO, I'M</h2>
                    <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-4 leading-tight">
                        Muhammed <br /> Mubarak V P
                    </h1>
                    <h3 className="text-2xl md:text-3xl text-gray-300 font-medium mb-6">
                        <span className="text-primary font-bold">Software Engineer</span> | Full-Stack & AI Specialist
                    </h3>
                    <p className="text-gray-400 max-w-lg mb-8 text-lg leading-relaxed">
                        Crafting scalable web applications and intelligent solutions with Python, Django, and React. AWS Certified & Future-Ready.
                    </p>

                    <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
                        <a href="#portfolio" className="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-[0_0_15px_rgba(0,123,255,0.5)] hover:shadow-[0_0_25px_rgba(0,123,255,0.8)]">
                            View My Work
                        </a>
                        <a href="#contact" className="border border-accent text-accent hover:bg-accent hover:text-secondary px-8 py-3 rounded-full font-semibold transition-all shadow-[0_0_10px_rgba(0,243,255,0.3)]">
                            Hire Me
                        </a>
                        <a href="/resume.pdf" download className="flex items-center text-gray-400 hover:text-white transition-colors">
                            Download Resume
                        </a>
                    </div>
                </motion.div>

                {/* Profile Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-80 h-80 md:w-96 md:h-96">
                        {/* Geometric Glow Decoration */}
                        <div className="absolute inset-0 border-2 border-dashed border-accent rounded-full animate-[spin_10s_linear_infinite] opacity-30"></div>
                        <div className="absolute -inset-4 border border-primary rounded-full opacity-20 animate-pulse"></div>

                        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-secondary shadow-[0_0_50px_rgba(0,123,255,0.4)] bg-gray-800">
                            <img
                                src={profileImg}
                                alt="Muhammed Mubarak"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>
            </div >
        </section >
    );
};

export default Hero;

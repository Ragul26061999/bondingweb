'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TimeBackground from '../components/TimeBackground';
import HeroScrollSequence from '../components/HeroScrollSequence';

export default function Home() {
  const [currentCard, setCurrentCard] = useState(0);

  const whyChooseCards = [
    {
      title: "Client-Centric Collaboration",
      text: "We don't just work for you; we work with you. We build strong bonds to understand your vision deeply through daily standups, sprint reviews, and transparent communication channels.",
      icon: "🤝",
      color: "from-blue-200 to-blue-300",
      features: ["Daily Communication", "Sprint Reviews", "Transparent Process", "Shared Goals"]
    },
    {
      title: "Scalable Architecture",
      text: "Future-proof code designed to grow as your business expands. We implement microservices, cloud-native solutions, and load balancing for seamless scalability.",
      icon: "🏗️",
      color: "from-purple-200 to-purple-300",
      features: ["Microservices", "Cloud Native", "Load Balancing", "Auto-Scaling"]
    },
    {
      title: "Agile Delivery",
      text: "Fast iterations and transparent communication ensure you see progress every step of the way. Two-week sprints with continuous integration and deployment.",
      icon: "🚀",
      color: "from-green-200 to-green-300",
      features: ["2-Week Sprints", "CI/CD Pipeline", "Continuous Testing", "Rapid Deployment"]
    },
    {
      title: "Expert Team",
      text: "Seasoned professionals with deep expertise across modern technologies and industries. Our team averages 8+ years of experience in enterprise software development.",
      icon: "👥",
      color: "from-orange-200 to-orange-300",
      features: ["8+ Years Experience", "Full-Stack Experts", "Industry Certified", "Cross-Domain Knowledge"]
    },
    {
      title: "Quality Assurance",
      text: "Rigorous testing and code reviews ensure robust, bug-free applications. 95%+ code coverage with automated testing suites and manual QA processes.",
      icon: "🔍",
      color: "from-cyan-200 to-cyan-300",
      features: ["95%+ Code Coverage", "Automated Testing", "Code Reviews", "Performance Testing"]
    },
    {
      title: "24/7 Support",
      text: "Round-the-clock technical support and maintenance for complete peace of mind. SLA-backed support with 99.9% uptime guarantee and emergency response.",
      icon: "🛡️",
      color: "from-indigo-200 to-indigo-300",
      features: ["99.9% Uptime SLA", "Emergency Response", "Proactive Monitoring", "Regular Updates"]
    }
  ];

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % whyChooseCards.length);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + whyChooseCards.length) % whyChooseCards.length);
  };

  useEffect(() => {
    const cardInterval = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % whyChooseCards.length);
    }, 4000); // Auto-advance every 4 seconds
    return () => clearInterval(cardInterval);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerChildren = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="relative min-h-screen text-gray-900">
      <TimeBackground />
      
      <HeroScrollSequence />

      {/* Trust Strip */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="py-8 bg-gray-50/60 backdrop-blur-sm border-y border-blue-200/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <p className="text-gray-600 text-lg">Trusted by innovative companies worldwide</p>
          </div>
          <div className="flex flex-wrap justify-center gap-12 items-center opacity-60">
            {['AWS', 'Google Cloud', 'Microsoft Azure', 'Docker', 'React', 'Node.js'].map((tech) => (
              <div key={tech} className="text-gray-600 font-medium">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Value Proposition Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Why Choose <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Timeperpro</span>?
          </motion.h2>

          {/* Carousel Container */}
          <div className="relative max-w-4xl mx-auto">
            {/* Left Arrow */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevCard}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            {/* Right Arrow */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextCard}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>

            {/* Cards Carousel */}
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-700 ease-out" 
                style={{ transform: `translateX(-${currentCard * 100}%)` }}
              >
                {whyChooseCards.map((card, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      whileHover={{ 
                        scale: 1.01, 
                        y: -3,
                        boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
                      }}
                      className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
                    >
                      {/* Icon with pastel gradient background */}
                      <div className="relative mb-4">
                        <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center text-4xl shadow-md transform hover:scale-105 transition-transform duration-300`}>
                          {card.icon}
                        </div>
                        {/* Light decorative elements */}
                        <div className={`absolute top-0 right-1/4 w-12 h-12 bg-gradient-to-br ${card.color} rounded-full opacity-10 blur-lg`}></div>
                        <div className={`absolute bottom-0 left-1/4 w-8 h-8 bg-gradient-to-br ${card.color} rounded-full opacity-15 blur-md`}></div>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-2xl md:text-3xl font-bold mb-3 text-gray-800 text-center">
                        {card.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-base text-gray-600 leading-relaxed mb-4 text-center max-w-2xl mx-auto">
                        {card.text}
                      </p>
                      
                      {/* Features Grid */}
                      <div className="grid grid-cols-2 gap-2 max-w-xl mx-auto mb-4">
                        {card.features.map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.05 * featureIndex }}
                            whileHover={{ scale: 1.02 }}
                            className={`bg-gradient-to-r ${card.color} bg-opacity-20 p-2 rounded-lg border border-opacity-30 hover:bg-opacity-30 transition-all duration-300`}
                          >
                            <div className="flex items-center space-x-1">
                              <div className={`w-1.5 h-1.5 bg-gradient-to-r ${card.color} rounded-full flex-shrink-0`}></div>
                              <span className="text-xs font-medium text-gray-600">{feature}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      {/* Bottom accent line */}
                      <div className={`h-0.5 bg-gradient-to-r ${card.color} rounded-full opacity-40`}></div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {whyChooseCards.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setCurrentCard(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentCard === index 
                      ? 'bg-blue-600 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Project Showcase Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-white/40 backdrop-blur-[2px] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Featured <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Projects</span>
          </motion.h2>

          {/* Animated Cards Container */}
          <div className="relative">
            <div className="flex space-x-6 animate-scroll">
              {/* First set of cards */}
              {[
                {
                  title: "FinTech Dashboard",
                  description: "Real-time financial analytics platform with advanced reporting",
                  tech: ["React", "Node.js", "PostgreSQL"],
                  icon: "📊",
                  color: "from-blue-500 to-indigo-600"
                },
                {
                  title: "E-Commerce Platform",
                  description: "Scalable online marketplace with payment integration",
                  tech: ["Next.js", "Stripe", "MongoDB"],
                  icon: "🛍️",
                  color: "from-purple-500 to-pink-600"
                },
                {
                  title: "Healthcare Portal",
                  description: "Patient management system with telemedicine features",
                  tech: ["Vue.js", "Python", "AWS"],
                  icon: "🏥",
                  color: "from-green-500 to-teal-600"
                },
                {
                  title: "Social Media App",
                  description: "Mobile-first social platform with real-time messaging",
                  tech: ["React Native", "Firebase", "Redux"],
                  icon: "📱",
                  color: "from-orange-500 to-red-600"
                },
                {
                  title: "AI Analytics Tool",
                  description: "Machine learning powered business intelligence dashboard",
                  tech: ["Python", "TensorFlow", "React"],
                  icon: "🤖",
                  color: "from-cyan-500 to-blue-600"
                },
                {
                  title: "Education Platform",
                  description: "Online learning management system with video streaming",
                  tech: ["Angular", "Node.js", "MySQL"],
                  icon: "🎓",
                  color: "from-indigo-500 to-purple-600"
                }
              ].map((project, index) => (
                <motion.div
                  key={`first-${index}`}
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -10,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                  }}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className={`h-48 bg-gradient-to-br ${project.color} rounded-t-2xl flex items-center justify-center`}>
                    <div className="text-6xl">{project.icon}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-900">{project.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {/* Duplicate set for seamless loop */}
              {[
                {
                  title: "FinTech Dashboard",
                  description: "Real-time financial analytics platform with advanced reporting",
                  tech: ["React", "Node.js", "PostgreSQL"],
                  icon: "📊",
                  color: "from-blue-500 to-indigo-600"
                },
                {
                  title: "E-Commerce Platform",
                  description: "Scalable online marketplace with payment integration",
                  tech: ["Next.js", "Stripe", "MongoDB"],
                  icon: "🛍️",
                  color: "from-purple-500 to-pink-600"
                },
                {
                  title: "Healthcare Portal",
                  description: "Patient management system with telemedicine features",
                  tech: ["Vue.js", "Python", "AWS"],
                  icon: "🏥",
                  color: "from-green-500 to-teal-600"
                },
                {
                  title: "Social Media App",
                  description: "Mobile-first social platform with real-time messaging",
                  tech: ["React Native", "Firebase", "Redux"],
                  icon: "📱",
                  color: "from-orange-500 to-red-600"
                },
                {
                  title: "AI Analytics Tool",
                  description: "Machine learning powered business intelligence dashboard",
                  tech: ["Python", "TensorFlow", "React"],
                  icon: "🤖",
                  color: "from-cyan-500 to-blue-600"
                },
                {
                  title: "Education Platform",
                  description: "Online learning management system with video streaming",
                  tech: ["Angular", "Node.js", "MySQL"],
                  icon: "🎓",
                  color: "from-indigo-500 to-purple-600"
                }
              ].map((project, index) => (
                <motion.div
                  key={`second-${index}`}
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -10,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                  }}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className={`h-48 bg-gradient-to-br ${project.color} rounded-t-2xl flex items-center justify-center`}>
                    <div className="text-6xl">{project.icon}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-900">{project.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Technology Stack Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-50/40 backdrop-blur-[2px]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Technologies <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">We Master</span>
          </motion.h2>
          
          <div className="relative">
            {/* Connection Lines Container */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
              {/* Top to Bottom Lines */}
              <motion.line
                x1="12.5%"
                y1="25%"
                x2="37.5%"
                y2="75%"
                stroke="#3B82F6"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.line
                x1="37.5%"
                y1="25%"
                x2="62.5%"
                y2="75%"
                stroke="#3B82F6"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.7 }}
              />
              <motion.line
                x1="62.5%"
                y1="25%"
                x2="87.5%"
                y2="75%"
                stroke="#3B82F6"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.9 }}
              />
              
              {/* Bottom to Top Lines */}
              <motion.line
                x1="12.5%"
                y1="75%"
                x2="37.5%"
                y2="25%"
                stroke="#10B981"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.6 }}
              />
              <motion.line
                x1="37.5%"
                y1="75%"
                x2="62.5%"
                y2="25%"
                stroke="#10B981"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.8 }}
              />
              <motion.line
                x1="62.5%"
                y1="75%"
                x2="87.5%"
                y2="25%"
                stroke="#10B981"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 1.0 }}
              />
              
              {/* Horizontal Connections */}
              <motion.line
                x1="12.5%"
                y1="25%"
                x2="87.5%"
                y2="25%"
                stroke="#F59E0B"
                strokeWidth="1"
                strokeDasharray="3,3"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.2 }}
              />
              <motion.line
                x1="12.5%"
                y1="75%"
                x2="87.5%"
                y2="75%"
                stroke="#F59E0B"
                strokeWidth="1"
                strokeDasharray="3,3"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.4 }}
              />
            </svg>

            {/* Technology Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 relative" style={{ zIndex: 2 }}>
              {/* Top Row */}
              {[
                { name: "React", icon: "⚛️", delay: 0.1 },
                { name: "Next.js", icon: "▲", delay: 0.2 },
                { name: "Node.js", icon: "🟢", delay: 0.3 },
                { name: "TypeScript", icon: "📘", delay: 0.4 },
                { name: "Python", icon: "🐍", delay: 0.5 },
                { name: "AWS", icon: "☁️", delay: 0.6 }
              ].map((tech, index) => (
                <motion.div
                  key={`top-${index}`}
                  initial={{ opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: tech.delay }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -5,
                    boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)"
                  }}
                  className="bg-white p-6 rounded-xl border-2 border-gray-200 text-center hover:border-blue-400 hover:shadow-xl transition-all duration-300 relative"
                >
                  <div className="text-3xl mb-3">{tech.icon}</div>
                  <div className="text-gray-700 font-semibold">{tech.name}</div>
                  {/* Connection Point */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                </motion.div>
              ))}
              
              {/* Bottom Row */}
              {[
                { name: "Docker", icon: "🐳", delay: 0.7 },
                { name: "Kubernetes", icon: "☸️", delay: 0.8 },
                { name: "MongoDB", icon: "🍃", delay: 0.9 },
                { name: "PostgreSQL", icon: "🐘", delay: 1.0 },
                { name: "Redis", icon: "💾", delay: 1.1 },
                { name: "GraphQL", icon: "🔗", delay: 1.2 }
              ].map((tech, index) => (
                <motion.div
                  key={`bottom-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: tech.delay }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -5,
                    boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)"
                  }}
                  className="bg-white p-6 rounded-xl border-2 border-gray-200 text-center hover:border-green-400 hover:shadow-xl transition-all duration-300 relative mt-16"
                >
                  <div className="text-3xl mb-3">{tech.icon}</div>
                  <div className="text-gray-700 font-semibold">{tech.name}</div>
                  {/* Connection Point */}
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer Placeholder */}
      {/* Footer is now shared component in layout */}
    </div>
  );
}

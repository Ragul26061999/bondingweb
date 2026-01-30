'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const [counts, setCounts] = useState({
    projects: 0,
    satisfaction: 0,
    experience: 0
  });

  const finalCounts = {
    projects: 50,
    satisfaction: 100,
    experience: 5
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setCounts(finalCounts);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { number: counts.projects, label: "Projects Delivered", suffix: "+" },
    { number: counts.satisfaction, label: "Client Satisfaction", suffix: "%" },
    { number: counts.experience, label: "Years Experience", suffix: "+" }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            More Than Just <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Code</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We Build Relationships
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            <motion.div variants={item}>
              <p className="text-xl text-gray-600 leading-relaxed">
                "At Bonding Web, our name says it all. We believe the strongest software is built on the strongest connections—between technologies, between systems, and most importantly, between people."
              </p>
            </motion.div>
            
            <motion.div variants={item}>
              <p className="text-lg text-gray-600 leading-relaxed">
                Founded by a team of passionate developers, we set out to create a software company that values transparency and technical excellence equally. Our approach combines cutting-edge technology with human-centered design to deliver solutions that truly make a difference.
              </p>
            </motion.div>
            
            <motion.div variants={item}>
              <p className="text-lg text-gray-600 leading-relaxed">
                We don't just write code—we architect digital experiences that solve real business problems and create lasting value for our clients and their customers.
              </p>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop&crop=entropy&auto=format"
                  alt="Team collaboration"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="text-3xl">💡</div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-indigo-500/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="text-2xl">🚀</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={item}
                className="text-center bg-gray-50 p-8 rounded-2xl border border-gray-200"
              >
                <div className="text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-gray-600 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Meet Our <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The talented individuals behind Bonding Web who bring your visions to life
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Alex Chen",
                role: "Founder & CEO",
                photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face&auto=format",
                poem: "Building bridges between code and creativity, one project at a time."
              },
              {
                name: "Sarah Johnson",
                role: "Lead Developer",
                photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face&auto=format",
                poem: "Turning complex problems into elegant solutions with clean code."
              },
              {
                name: "Michael Park",
                role: "UI/UX Designer",
                photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face&auto=format",
                poem: "Designing experiences that delight users and drive business success."
              },
              {
                name: "Emily Rodriguez",
                role: "Project Manager",
                photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face&auto=format",
                poem: "Connecting teams and timelines to deliver excellence on schedule."
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + index * 0.1, duration: 0.6 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="text-center group"
              >
                <div className="relative mb-6 mx-auto w-32 h-32">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-0 group-hover:opacity-40 transition duration-300"></div>
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <img 
                      src={member.photo} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <motion.h3 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 + index * 0.1, duration: 0.4 }}
                  className="text-xl font-bold text-gray-900 mb-2"
                >
                  {member.name}
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 + index * 0.1, duration: 0.4 }}
                  className="text-blue-600 font-medium mb-3"
                >
                  {member.role}
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 + index * 0.1, duration: 0.4 }}
                  className="text-gray-600 text-sm italic leading-relaxed px-4"
                >
                  "{member.poem}"
                </motion.p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-gray-50 p-12 rounded-2xl border border-gray-200"
        >
          <h2 className="text-3xl font-bold text-center mb-16 text-blue-600">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="text-center group"
            >
              <div className="relative inline-block mb-4">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
                <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 text-6xl p-6 rounded-2xl shadow-2xl transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 border-4 border-white">
                  🤝
                </div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-blue-400 rounded-full opacity-60 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="absolute -top-2 -left-2 w-3 h-3 bg-blue-300 rounded-full opacity-40 group-hover:scale-150 transition-transform duration-300"></div>
              </div>
              <h3 className="text-xl font-bold mb-3">Collaboration</h3>
              <p className="text-gray-600">We work hand-in-hand with our clients as true partners in their success.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="text-center group"
            >
              <div className="relative inline-block mb-4">
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
                <div className="relative bg-gradient-to-br from-purple-500 to-purple-600 text-6xl p-6 rounded-2xl shadow-2xl transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 border-4 border-white">
                  🚀
                </div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-purple-400 rounded-full opacity-60 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="absolute -top-2 -left-2 w-3 h-3 bg-purple-300 rounded-full opacity-40 group-hover:scale-150 transition-transform duration-300"></div>
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-600">We stay ahead of technology trends to deliver cutting-edge solutions.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="text-center group"
            >
              <div className="relative inline-block mb-4">
                <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
                <div className="relative bg-gradient-to-br from-yellow-400 to-orange-500 text-6xl p-6 rounded-2xl shadow-2xl transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 border-4 border-white">
                  ⭐
                </div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full opacity-60 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="absolute -top-2 -left-2 w-3 h-3 bg-orange-300 rounded-full opacity-40 group-hover:scale-150 transition-transform duration-300"></div>
              </div>
              <h3 className="text-xl font-bold mb-3">Excellence</h3>
              <p className="text-gray-600">We never compromise on quality and attention to detail.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
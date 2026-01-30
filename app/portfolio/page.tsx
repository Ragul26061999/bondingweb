'use client';

import { motion } from 'framer-motion';

export default function PortfolioPage() {
  const projects = [
    {
      name: "FinTech Dashboard Redesign",
      industry: "Finance / Banking",
      challenge: "[Client] needed to process thousands of transactions in real-time without latency.",
      solution: "Bonding Web architected a microservices backend using Node.js and a real-time React frontend.",
      result: "40% increase in processing speed and improved user retention.",
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&h=600&fit=crop&crop=entropy&auto=format"
    },
    {
      name: "E-Commerce Platform Migration",
      industry: "Retail / E-commerce",
      challenge: "Legacy system couldn't handle traffic spikes during sales events.",
      solution: "Built scalable cloud infrastructure with auto-scaling and implemented progressive web app features.",
      result: "99.9% uptime during peak traffic and 60% reduction in bounce rate.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&crop=entropy&auto=format"
    },
    {
      name: "Healthcare Management System",
      industry: "Healthcare / Medical",
      challenge: "Fragmented patient data across multiple systems needed integration.",
      solution: "Developed HIPAA-compliant platform with secure APIs connecting all healthcare systems.",
      result: "30% improvement in patient care coordination and reduced administrative overhead.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop&crop=entropy&auto=format"
    },
    {
      name: "Social Media Analytics Tool",
      industry: "Technology / Social Media",
      challenge: "Marketers needed real-time insights from multiple social platforms.",
      solution: "Created dashboard aggregating data from 15+ platforms with AI-powered analytics.",
      result: "Saved clients 20+ hours weekly and increased campaign ROI by 35%.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&crop=entropy&auto=format"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    show: { 
      opacity: 1, 
      scale: 1, 
      rotate: 0
    }
  };

  const getTextVariants = (index: number) => ({
    hidden: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
    show: { 
      opacity: 1, 
      x: 0
    }
  });

  return (
    <div className="min-h-screen bg-white text-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our Recent <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Success Stories</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real projects that demonstrate our commitment to excellence and innovation.
          </p>
        </motion.div>

        {/* Projects Showcase */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.8, staggerChildren: 0.4 }}
          className="space-y-16"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`grid lg:grid-cols-2 gap-12 items-center mb-20`}
            >
              {/* Project Image */}
              <motion.div
                variants={imageVariants}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.03,
                  rotate: index % 2 === 0 ? 2 : -2,
                  transition: { duration: 0.4 }
                }}
                className={`${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} h-full`}
              >
                <div className="relative group h-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                  <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl h-full">
                    <img 
                      src={project.image} 
                      alt={project.name}
                      className="w-full h-full object-cover min-h-[500px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="text-white text-sm font-medium bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 inline-block">
                          View Project Details
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Project Details */}
              <motion.div
                variants={getTextVariants(index)}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className={`${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} h-full`}
              >
                <div className="relative h-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl blur opacity-30"></div>
                  <div className="relative bg-white rounded-2xl p-10 shadow-xl border border-gray-100 h-full flex flex-col justify-between min-h-[500px]">
                    {/* Industry Badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6, duration: 0.4 }}
                      className="inline-block mb-6"
                    >
                      <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-semibold shadow-lg">
                        {project.industry}
                      </span>
                    </motion.div>
                    
                    {/* Project Title */}
                    <motion.h3 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                      className="text-4xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent leading-tight"
                    >
                      {project.name}
                    </motion.h3>
                    
                    {/* Content Sections */}
                    <div className="space-y-6">
                      {/* Challenge */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="relative"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-white text-sm font-bold">!</span>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">The Challenge</h4>
                            <p className="text-gray-600 leading-relaxed">{project.challenge}</p>
                          </div>
                        </div>
                      </motion.div>
                      
                      {/* Solution */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9, duration: 0.5 }}
                        className="relative"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-white text-sm font-bold">✓</span>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">The Solution</h4>
                            <p className="text-gray-600 leading-relaxed">{project.solution}</p>
                          </div>
                        </div>
                      </motion.div>
                      
                      {/* Result */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.0, duration: 0.5 }}
                        className="relative"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-white text-sm font-bold">★</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">The Result</h4>
                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                              <p className="text-gray-800 font-medium leading-relaxed">{project.result}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Technologies & Process Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12 border border-gray-200">
            <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
              Our <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Development Process</span> & Technologies
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {[
                {
                  title: "Discovery & Planning",
                  description: "We analyze your requirements, create detailed project roadmaps, and establish clear milestones.",
                  icon: "🔍",
                  color: "from-blue-500 to-blue-600"
                },
                {
                  title: "Design & Prototyping",
                  description: "Creating intuitive user interfaces with wireframes, mockups, and interactive prototypes.",
                  icon: "🎨",
                  color: "from-purple-500 to-purple-600"
                },
                {
                  title: "Development & Testing",
                  description: "Agile development with continuous integration, automated testing, and quality assurance.",
                  icon: "💻",
                  color: "from-green-500 to-green-600"
                },
                {
                  title: "Deployment & Support",
                  description: "Seamless deployment to production with ongoing monitoring, maintenance, and support.",
                  icon: "🚀",
                  color: "from-orange-500 to-orange-600"
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-2xl mb-4 mx-auto`}>
                    {step.icon}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">{step.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed text-center">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
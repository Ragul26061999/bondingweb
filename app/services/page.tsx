'use client';

import { motion } from 'framer-motion';

export default function ServicesPage() {
  const services = [
    {
      title: "Custom Web Development",
      description: "High-performance websites and web applications tailored to your specific business needs. We build scalable, secure, and user-friendly solutions that drive growth.",
      features: ["Responsive Design", "SEO Optimization", "Performance Optimization", "Security First"],
      techStack: ["React", "Vue.js", "Node.js", "Python/Django", "PostgreSQL"],
      icon: "💻"
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile experiences that engage users on iOS and Android. From concept to deployment, we create apps that users love.",
      features: ["Native Performance", "Cross-Platform", "App Store Optimization", "Offline Support"],
      techStack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase"],
      icon: "📱"
    },
    {
      title: "UI/UX Design",
      description: "Intuitive designs that prioritize user experience and conversion. We make complex software look simple and beautiful while maintaining functionality.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      deliverables: ["Wireframes", "Interactive Prototypes", "High-Fidelity Design", "Style Guides"],
      icon: "🎨"
    },
    {
      title: "Cloud & DevOps",
      description: "Secure cloud infrastructure setup and automated CI/CD pipelines for faster deployment. We ensure your applications are scalable and reliable.",
      features: ["Cloud Migration", "Auto-Scaling", "CI/CD Pipeline", "Monitoring"],
      techStack: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins"],
      icon: "☁️"
    },
    {
      title: "E-Commerce Solutions",
      description: "Complete online store development with payment integration, inventory management, and analytics. Build your digital marketplace with confidence.",
      features: ["Payment Gateway", "Inventory Management", "Analytics Dashboard", "Multi-vendor Support"],
      techStack: ["Shopify", "Magento", "WooCommerce", "Stripe", "PayPal"],
      icon: "🛍️"
    },
    {
      title: "API Development",
      description: "RESTful and GraphQL APIs that connect your systems seamlessly. We build robust, documented, and scalable API solutions.",
      features: ["RESTful APIs", "GraphQL", "API Documentation", "Rate Limiting"],
      techStack: ["Node.js", "Python", "PostgreSQL", "Redis", "Swagger"],
      icon: "🔗"
    }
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            End-to-End <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Engineering Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to deployment, we handle the entire software lifecycle.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)" }}
              className="bg-gray-50 p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-blue-600">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              {service.features && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3 text-gray-900">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-600">
                        <span className="text-blue-600 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {service.techStack && (
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-gray-900">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.techStack.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-blue-500/20 text-blue-600 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {service.deliverables && (
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-gray-900">Deliverables:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.deliverables.map((deliverable, delIndex) => (
                      <span 
                        key={delIndex}
                        className="px-3 py-1 bg-blue-500/20 text-blue-600 rounded-full text-sm"
                      >
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
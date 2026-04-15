'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const projectTypes = ['Web', 'Mobile', 'Design', 'Other'];
  const budgetRanges = [
    'Under $10K',
    '$10K - $25K',
    '$25K - $50K',
    '$50K - $100K',
    'Over $100K'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you would send the form data to your backend here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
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
            Let's <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Bond</span> Over Your Next Idea
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start? Tell us about your project timeline and budget.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="relative inline-block mb-6"
                  >
                    <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-green-600 rounded-full blur opacity-30"></div>
                    <div className="relative bg-gradient-to-br from-green-500 to-green-600 text-6xl p-8 rounded-full shadow-2xl border-4 border-white">
                      ✅
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4 text-blue-600">Message Sent!</h3>
                  <p className="text-gray-600">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-teal-400/30 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-white">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-teal-400/30 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range} className="bg-white">
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border border-gray-200 shadow-xl">
                <h3 className="text-2xl font-bold mb-8 text-blue-600">Contact Information</h3>
                
                <div className="space-y-6">
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 8 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group"
                  >
                    <div className="relative mr-6">
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
                      <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 text-3xl p-4 rounded-xl shadow-lg transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 border-2 border-white">
                        📧
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm font-medium mb-1">Email</div>
                      <div className="text-gray-900 font-semibold text-lg">hello@timeperpro.com</div>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 8 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group"
                  >
                    <div className="relative mr-6">
                      <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-green-600 rounded-xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
                      <div className="relative bg-gradient-to-br from-green-500 to-green-600 text-3xl p-4 rounded-xl shadow-lg transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 border-2 border-white">
                        📞
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm font-medium mb-1">Phone</div>
                      <div className="text-gray-900 font-semibold text-lg">+1 (555) 123-4567</div>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 8 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group"
                  >
                    <div className="relative mr-6">
                      <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
                      <div className="relative bg-gradient-to-br from-purple-500 to-purple-600 text-3xl p-4 rounded-xl shadow-lg transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 border-2 border-white">
                        📍
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm font-medium mb-1">Address</div>
                      <div className="text-gray-900 font-semibold text-lg">123 Innovation Drive<br />San Francisco, CA 94103</div>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl border border-blue-200 shadow-xl">
                <div className="flex items-center mb-6">
                  <div className="relative mr-4">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-600 rounded-xl blur opacity-30"></div>
                    <div className="relative bg-gradient-to-br from-blue-500 to-indigo-600 text-3xl p-3 rounded-xl shadow-lg border-2 border-white">
                      �
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-blue-600">Office Hours</h3>
                </div>
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-blue-100">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-blue-50/50 rounded-xl">
                      <span className="text-gray-700 font-medium">Monday - Friday</span>
                      <span className="text-blue-600 font-bold">9:00 AM - 6:00 PM PST</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50/50 rounded-xl">
                      <span className="text-gray-700 font-medium">Saturday</span>
                      <span className="text-blue-600 font-bold">10:00 AM - 2:00 PM PST</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-100/50 rounded-xl">
                      <span className="text-gray-700 font-medium">Sunday</span>
                      <span className="text-gray-500 font-bold">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
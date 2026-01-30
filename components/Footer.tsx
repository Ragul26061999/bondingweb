'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-blue-500 border-t border-blue-700 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <img 
                src="/0.jpg" 
                alt="Bonding Web"
                className="h-28 w-auto"
              />
            </div>
            <p className="text-blue-100 mb-6">
              Building software that connects people, businesses, and technologies for a better digital future.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-blue-100 hover:text-white transition-colors">Web Development</Link></li>
              <li><Link href="/services" className="text-blue-100 hover:text-white transition-colors">Mobile Apps</Link></li>
              <li><Link href="/services" className="text-blue-100 hover:text-white transition-colors">UI/UX Design</Link></li>
              <li><Link href="/services" className="text-blue-100 hover:text-white transition-colors">Cloud Solutions</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-blue-100 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="text-blue-100 hover:text-white transition-colors">Our Work</Link></li>
              <li><Link href="/contact" className="text-blue-100 hover:text-white transition-colors">Contact</Link></li>
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-blue-200 mr-3">📧</span>
                <span className="text-blue-100">hello@bondingweb.com</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-200 mr-3">📞</span>
                <span className="text-blue-100">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-200 mr-3">📍</span>
                <span className="text-blue-100">San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-100"> 2024 Bonding Web. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-blue-100 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-blue-100 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
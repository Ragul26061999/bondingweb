'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function NavigationBar() {
  const pathname = usePathname();
  
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Our Work', href: '/portfolio' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-50 sticky top-0 backdrop-blur-2xl border-b  shadow-2xl"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
        backdropFilter: 'blur(30px) saturate(180%)',
        WebkitBackdropFilter: 'blur(30px) saturate(180%)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2), 0 2px 8px 0 rgba(31, 38, 135, 0.1)',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <img 
                src="/BWlog.png" 
                alt="Bonding Web"
                className="h-24 w-20 mr-2"
              />
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                    pathname === item.href
                      ? 'text-white bg-blue-600/50 backdrop-blur-sm border border-white/30 shadow-lg'
                      : 'text-gray-800 hover:text-white hover:bg-blue-600/40 hover:backdrop-blur-sm hover:border hover:border-white/30'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          <Link
            href="/contact"
            className="bg-gradient-to-r from-blue-600/80 to-blue-500/80 backdrop-blur-md text-white px-6 py-2 rounded-full font-medium hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 border border-white/20"
            style={{
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.8), rgba(59, 130, 246, 0.8))',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)'
            }}
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
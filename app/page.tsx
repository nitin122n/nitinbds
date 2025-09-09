'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import PremiumRewards from '@/components/PremiumRewards';
import Community from '@/components/Community';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-pattern">
      {/* Dark Theme Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">B</span>
              </div>
              <span className="text-xl font-bold gradient-text">
                BDS PRO
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">Features</a>
              <a href="#rewards" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">Rewards</a>
              <a href="#community" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">Community</a>
              <a href="#contact" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">Contact</a>
            </nav>
            <div className="flex items-center space-x-4">
              <a href="/login" className="text-white bg-transparent border border-gray-400 px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                Login
              </a>
              <a href="/signup" className="btn-primary">
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </header>
      
      <main className="pt-16">
        <Hero />
        <Features />
        <PremiumRewards />
        <Community />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

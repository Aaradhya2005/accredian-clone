"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background ${
        isScrolled ? "shadow-md py-4" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            Accredian<span className="text-accent">Enterprise</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#programs" className="text-text-secondary hover:text-primary transition-colors">
              Courses
            </Link>
            <Link href="#benefits" className="text-text-secondary hover:text-primary transition-colors">
              For Business
            </Link>
            <Link href="#resources" className="text-text-secondary hover:text-primary transition-colors">
              Resources
            </Link>
            <Link href="#about" className="text-text-secondary hover:text-primary transition-colors">
              About
            </Link>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-text-primary font-medium hover:text-accent transition-colors">
              Login
            </button>
            <button 
              onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}
              className="bg-accent text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary transition-colors focus:ring-4 focus:ring-accent/30 shadow-md"
            >
              Talk to Expert
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-text-primary p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t mt-2 pb-4 px-4 shadow-lg absolute w-full">
          <div className="flex flex-col space-y-4 pt-4">
            <Link href="#programs" onClick={() => setMobileMenuOpen(false)} className="text-text-secondary hover:text-primary transition-colors">
              Courses
            </Link>
            <Link href="#benefits" onClick={() => setMobileMenuOpen(false)} className="text-text-secondary hover:text-primary transition-colors">
              For Business
            </Link>
            <Link href="#resources" onClick={() => setMobileMenuOpen(false)} className="text-text-secondary hover:text-primary transition-colors">
              Resources
            </Link>
            <Link href="#about" onClick={() => setMobileMenuOpen(false)} className="text-text-secondary hover:text-primary transition-colors">
              About
            </Link>
            <div className="flex flex-col space-y-3 pt-4 border-t">
              <button className="text-text-primary font-medium border border-gray-200 py-2 rounded-lg">
                Login
              </button>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.dispatchEvent(new Event("open-contact-modal"));
                }}
                className="bg-accent text-white px-5 py-2.5 rounded-lg font-medium shadow-md"
              >
                Talk to Expert
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

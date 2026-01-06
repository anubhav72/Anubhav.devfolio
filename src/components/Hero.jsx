import React, { useState, useEffect } from 'react';
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = 'Full Stack Developer & UI/UX Designer';
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting && index < fullText.length) {
        setText(fullText.substring(0, index + 1));
        setIndex(index + 1);
      } else if (isDeleting && index > 0) {
        setText(fullText.substring(0, index - 1));
        setIndex(index - 1);
      }

      if (index === fullText.length && !isDeleting) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (index === 0 && isDeleting) {
        setIsDeleting(false);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timer);
  }, [index, isDeleting]);

  const socialLinks = [
    { icon: <FiGithub />, href: 'https://github.com', color: 'hover:text-gray-300' },
    { icon: <FiLinkedin />, href: 'https://linkedin.com', color: 'hover:text-blue-400' },
    { icon: <FiMail />, href: 'mailto:contact@example.com', color: 'hover:text-red-400' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Column - Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-gray-800/50 rounded-full text-sm font-semibold text-blue-400 mb-4 animate-fade-in">
                Welcome to my Portfolio
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold mb-4 animate-slide-up">
                Hi, I'm <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Alex</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl text-gray-300 mb-6 h-12">
                {text}
                <span className="animate-pulse">|</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl animate-fade-in animation-delay-300">
                I create exceptional digital experiences with modern technologies, 
                clean code, and innovative design solutions. Passionate about turning 
                ideas into reality.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in animation-delay-500">
              <a
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-center"
              >
                View My Work
              </a>
              <a
                href="/resume.pdf"
                className="px-8 py-3 border-2 border-gray-700 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-400 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FiDownload /> Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 justify-center lg:justify-start animate-fade-in animation-delay-700">
              {socialLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-2xl ${link.color} hover:scale-110 transition-all duration-300`}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="lg:w-1/2 relative animate-fade-in-right">
            <div className="relative max-w-md mx-auto">
              <div className="relative z-10">
                <div className="w-64 h-64 lg:w-80 lg:h-80 mx-auto rounded-full overflow-hidden border-4 border-gray-800">
                  <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    <div className="text-6xl">👨‍💻</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-float animation-delay-2000"></div>
              <div className="absolute top-1/2 -right-8 w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 animate-float animation-delay-4000"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
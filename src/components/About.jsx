import React from 'react';
import { FiCode, FiLayers, FiTarget } from 'react-icons/fi';

const About = () => {
  const stats = [
    { label: 'Projects Completed', value: '50+', color: 'text-blue-400' },
    { label: 'Happy Clients', value: '30+', color: 'text-green-400' },
    { label: 'Years Experience', value: '4+', color: 'text-purple-400' },
    { label: 'Technologies', value: '15+', color: 'text-yellow-400' },
  ];

  const values = [
    {
      icon: <FiCode />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices.',
      color: 'text-blue-400'
    },
    {
      icon: <FiLayers />,
      title: 'Modern Stack',
      description: 'Using latest technologies and frameworks to build cutting-edge solutions.',
      color: 'text-purple-400'
    },
    {
      icon: <FiTarget />,
      title: 'User Focused',
      description: 'Creating intuitive experiences that users love and remember.',
      color: 'text-green-400'
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-gray-800/50 rounded-full text-sm font-semibold text-blue-400 mb-4">
            About Me
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Profile <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Summary</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Passionate developer with expertise in modern web technologies, 
            creating exceptional digital experiences that drive results.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Image */}
          <div className="animate-slide-up">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-gray-800/50 rounded-xl p-8 backdrop-blur-sm">
                <div className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                  <div className="text-8xl">💻</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Text */}
          <div className="animate-slide-up animation-delay-200">
            <h3 className="text-3xl font-bold mb-6">
              Building Digital Experiences That Matter
            </h3>
            <div className="space-y-4 mb-8">
              <p className="text-gray-300">
                I'm a passionate Full Stack Developer with over 4 years of experience 
                creating modern web applications. My journey started with a Computer 
                Science degree and has evolved through various tech roles across 
                different industries.
              </p>
              <p className="text-gray-300">
                I specialize in React, Node.js, and modern CSS frameworks, focusing 
                on creating scalable, performant applications with beautiful user 
                interfaces.
              </p>
              <p className="text-gray-300">
                When I'm not coding, you can find me contributing to open-source 
                projects, writing technical articles, or exploring new technologies 
                to add to my toolkit.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, idx) => (
                <div 
                  key={idx}
                  className="bg-gray-800/30 rounded-lg p-4 text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 animate-fade-in animation-delay-400">
          {values.map((value, idx) => (
            <div 
              key={idx}
              className="group bg-gray-800/30 rounded-xl p-6 hover:bg-gray-800/50 transition-all duration-300 hover:scale-105"
            >
              <div className={`text-4xl mb-4 ${value.color} group-hover:scale-110 transition-transform duration-300`}>
                {value.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">
                {value.title}
              </h4>
              <p className="text-gray-400">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
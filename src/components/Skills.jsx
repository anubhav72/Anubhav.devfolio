import React, { useState } from 'react';
import { FiCode, FiDatabase, FiCloud, FiTool } from 'react-icons/fi';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = [
    { id: 'frontend', label: 'Frontend', icon: <FiCode />, color: 'text-blue-400' },
    { id: 'backend', label: 'Backend', icon: <FiDatabase />, color: 'text-green-400' },
    { id: 'devops', label: 'DevOps', icon: <FiCloud />, color: 'text-purple-400' },
    { id: 'tools', label: 'Tools', icon: <FiTool />, color: 'text-yellow-400' },
  ];

  const skills = {
    frontend: [
      { name: 'React', level: 95, color: 'from-cyan-500 to-blue-500' },
      { name: 'TypeScript', level: 90, color: 'from-blue-500 to-blue-600' },
      { name: 'Tailwind CSS', level: 92, color: 'from-teal-500 to-emerald-500' },
      { name: 'Next.js', level: 88, color: 'from-gray-800 to-gray-900' },
      { name: 'Vue.js', level: 75, color: 'from-green-500 to-emerald-500' },
      { name: 'SASS/SCSS', level: 85, color: 'from-pink-500 to-rose-500' },
    ],
    backend: [
      { name: 'Node.js', level: 90, color: 'from-green-600 to-emerald-500' },
      { name: 'Python', level: 85, color: 'from-blue-600 to-cyan-500' },
      { name: 'Express.js', level: 88, color: 'from-gray-700 to-gray-600' },
      { name: 'PostgreSQL', level: 82, color: 'from-blue-700 to-blue-800' },
      { name: 'MongoDB', level: 80, color: 'from-green-700 to-green-600' },
      { name: 'GraphQL', level: 78, color: 'from-pink-600 to-purple-600' },
    ],
    devops: [
      { name: 'Docker', level: 85, color: 'from-blue-600 to-cyan-400' },
      { name: 'AWS', level: 80, color: 'from-orange-500 to-yellow-500' },
      { name: 'Git', level: 95, color: 'from-orange-600 to-red-500' },
      { name: 'CI/CD', level: 82, color: 'from-green-600 to-teal-500' },
      { name: 'Linux', level: 78, color: 'from-yellow-600 to-yellow-500' },
      { name: 'Nginx', level: 75, color: 'from-green-700 to-green-600' },
    ],
    tools: [
      { name: 'VS Code', level: 95, color: 'from-blue-600 to-blue-700' },
      { name: 'Figma', level: 88, color: 'from-purple-500 to-pink-500' },
      { name: 'Jira', level: 85, color: 'from-blue-500 to-blue-600' },
      { name: 'Webpack', level: 80, color: 'from-blue-800 to-blue-900' },
      { name: 'GitHub', level: 92, color: 'from-gray-800 to-gray-900' },
      { name: 'Postman', level: 90, color: 'from-orange-600 to-orange-500' },
    ],
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-gray-800/50 rounded-full text-sm font-semibold text-blue-400 mb-4">
            Technical Expertise
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Skills <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Showcase</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            My technical toolkit and proficiency levels across different domains
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in animation-delay-200">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg'
                  : 'bg-gray-800/50 hover:bg-gray-800/70'
              }`}
            >
              <span className={`text-xl ${category.color}`}>
                {category.icon}
              </span>
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in animation-delay-400">
          {skills[activeCategory].map((skill, idx) => (
            <div
              key={idx}
              className="group bg-gray-800/30 rounded-xl p-6 hover:bg-gray-800/50 transition-all duration-300 hover:scale-105"
            >
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-lg font-semibold">{skill.name}</h4>
                <span className="text-blue-400 font-bold">{skill.level}%</span>
              </div>
              
              {/* Animated Progress Bar */}
              <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: '0%' }}
                  ref={(el) => {
                    if (el) {
                      setTimeout(() => {
                        el.style.width = `${skill.level}%`;
                      }, idx * 100);
                    }
                  }}
                ></div>
              </div>

              {/* Skill Level Indicator */}
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Basic</span>
                <span>Intermediate</span>
                <span>Advanced</span>
                <span>Expert</span>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 animate-fade-in animation-delay-600">
          <h3 className="text-2xl font-bold text-center mb-8">Additional Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'REST APIs', 'Microservices', 'Responsive Design', 'Web Performance',
              'Accessibility', 'Testing', 'Agile/Scrum', 'UI/UX Design',
              'Code Review', 'Mentoring', 'Technical Writing', 'Public Speaking'
            ].map((skill, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-gray-800/50 rounded-full hover:bg-gray-800/70 hover:scale-105 transition-all duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
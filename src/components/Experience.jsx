import React, { useState } from 'react';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  const experiences = [
    {
      company: 'TechVision Inc.',
      position: 'Senior Full Stack Developer',
      period: '2022 - Present',
      location: 'San Francisco, CA',
      description: 'Led development of enterprise SaaS platform serving 50k+ users. Implemented microservices architecture and improved performance by 40%.',
      technologies: ['React', 'Node.js', 'AWS', 'MongoDB', 'Docker'],
      achievements: [
        'Reduced page load time by 60% through code splitting and caching',
        'Mentored 4 junior developers and established coding standards',
        'Implemented CI/CD pipeline reducing deployment time by 70%'
      ]
    },
    {
      company: 'DigitalFlow',
      position: 'Frontend Developer',
      period: '2020 - 2022',
      location: 'Remote',
      description: 'Built responsive web applications for e-commerce clients. Collaborated with design team to implement pixel-perfect interfaces.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
      achievements: [
        'Increased conversion rate by 25% through UI/UX improvements',
        'Developed reusable component library used across 10+ projects',
        'Achieved 95+ Lighthouse scores for performance and accessibility'
      ]
    },
    {
      company: 'StartUpHub',
      position: 'Junior Web Developer',
      period: '2019 - 2020',
      location: 'New York, NY',
      description: 'Worked on MVP development for early-stage startups. Built and maintained multiple client websites and web applications.',
      technologies: ['JavaScript', 'HTML/CSS', 'WordPress', 'PHP'],
      achievements: [
        'Built 15+ client websites with custom CMS solutions',
        'Reduced bounce rate by 30% through performance optimization',
        'Implemented responsive designs for mobile-first approach'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-gray-800/50 rounded-full text-sm font-semibold text-blue-400 mb-4">
            Career Journey
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Work <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            My professional journey through the tech industry, 
            working with amazing teams and building impactful solutions.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
            {experiences.map((exp, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === idx
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg'
                    : 'bg-gray-800/50 hover:bg-gray-800/70'
                }`}
              >
                {exp.company}
              </button>
            ))}
          </div>

          {/* Experience Card */}
          <div className="animate-fade-in animation-delay-200">
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative bg-gray-800/50 rounded-xl p-8 backdrop-blur-sm">
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  {/* Left Column - Company Info */}
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                        <FiBriefcase className="text-xl" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">
                          {experiences[activeTab].company}
                        </h3>
                        <p className="text-blue-400 font-semibold">
                          {experiences[activeTab].position}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-gray-400">
                        <FiCalendar />
                        <span>{experiences[activeTab].period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <FiMapPin />
                        <span>{experiences[activeTab].location}</span>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {experiences[activeTab].technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-900/50 rounded-full text-sm text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Details */}
                  <div className="lg:w-2/3">
                    <div className="mb-8">
                      <h4 className="text-xl font-bold mb-4">Role Description</h4>
                      <p className="text-gray-300">
                        {experiences[activeTab].description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xl font-bold mb-4">Key Achievements</h4>
                      <ul className="space-y-3">
                        {experiences[activeTab].achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                            <span className="text-gray-300">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Indicator */}
          <div className="flex justify-center mt-12">
            <div className="flex items-center">
              {experiences.map((_, idx) => (
                <React.Fragment key={idx}>
                  <button
                    onClick={() => setActiveTab(idx)}
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      activeTab === idx
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 scale-125'
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  />
                  {idx < experiences.length - 1 && (
                    <div className="w-16 h-0.5 bg-gray-700"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
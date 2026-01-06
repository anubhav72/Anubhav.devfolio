import React, { useState } from 'react';
import { FiGithub, FiExternalLink, FiStar, FiCode } from 'react-icons/fi';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform with cart, payment integration, and admin dashboard.',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛒',
      github: 'https://github.com',
      live: 'https://demo.com',
      featured: true,
      stats: { stars: 142, forks: 34 }
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates and team collaboration features.',
      category: 'frontend',
      technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind'],
      image: '📋',
      github: 'https://github.com',
      live: 'https://demo.com',
      featured: true,
      stats: { stars: 89, forks: 21 }
    },
    {
      id: 3,
      title: 'AI Code Assistant',
      description: 'Intelligent coding assistant with syntax highlighting and AI-powered suggestions.',
      category: 'ai',
      technologies: ['Python', 'FastAPI', 'React', 'OpenAI'],
      image: '🤖',
      github: 'https://github.com',
      live: 'https://demo.com',
      featured: false,
      stats: { stars: 256, forks: 45 }
    },
    {
      id: 4,
      title: 'Crypto Dashboard',
      description: 'Real-time cryptocurrency tracking dashboard with portfolio management features.',
      category: 'frontend',
      technologies: ['Next.js', 'TypeScript', 'Chart.js', 'WebSockets'],
      image: '📊',
      github: 'https://github.com',
      live: 'https://demo.com',
      featured: false,
      stats: { stars: 112, forks: 28 }
    },
    {
      id: 5,
      title: 'Social Media API',
      description: 'Scalable backend API for social media platform with user authentication and feed system.',
      category: 'backend',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
      image: '🌐',
      github: 'https://github.com',
      live: 'https://demo.com',
      featured: false,
      stats: { stars: 78, forks: 19 }
    },
    {
      id: 6,
      title: 'Design System',
      description: 'Comprehensive design system with reusable React components and documentation.',
      category: 'frontend',
      technologies: ['React', 'Storybook', 'TypeScript', 'SCSS'],
      image: '🎨',
      github: 'https://github.com',
      live: 'https://demo.com',
      featured: true,
      stats: { stars: 165, forks: 42 }
    },
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'featured', label: 'Featured' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full Stack' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : activeFilter === 'featured'
    ? projects.filter(p => p.featured)
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, transparent 48%, white 48%, white 52%, transparent 52%)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-gray-800/50 rounded-full text-sm font-semibold text-blue-400 mb-4">
            Portfolio
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            A selection of my recent work showcasing technical skills and creative solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in animation-delay-200">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg'
                  : 'bg-gray-800/50 hover:bg-gray-800/70'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in animation-delay-400">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-gray-800/30 rounded-xl overflow-hidden hover:scale-105 transition-all duration-500"
            >
              {/* Project Card */}
              <div className="relative z-10 h-full flex flex-col">
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
                    <div className="text-8xl opacity-70 group-hover:scale-110 transition-transform duration-500">
                      {project.image}
                    </div>
                  </div>
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-sm font-semibold">
                      ⭐ Featured
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gray-900/80 backdrop-blur-sm rounded-full text-sm">
                    {project.category}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-gray-900/90 backdrop-blur-sm hover:bg-gray-800 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                      >
                        <FiGithub /> Code
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="flex-1 p-6 flex flex-col">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-900/50 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-700/50">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <FiStar /> {project.stats.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiCode /> {project.stats.forks}
                      </span>
                    </div>
                    <span className="text-blue-400">
                      {project.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12 animate-fade-in animation-delay-600">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-gray-700 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
          >
            <FiGithub /> View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
import React from 'react';
import { ExternalLink, Github, Calendar, Code } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  fullDescription: string;
  period: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: 'Full Stack' | 'Data Analysis' | 'Machine Learning';
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'Reddit Website Clone',
      description: 'A full-stack Reddit-like platform with modern features and real-time interactions.',
      fullDescription: 'Engineered a comprehensive Reddit-like platform featuring user authentication, post creation, editing, deletion, and commenting functionality. Implemented JWT authentication for secure user sessions and integrated RESTful APIs for efficient client-server communication.',
      period: 'Oct 2024 – Jan 2025',
      techStack: ['React.js', 'FastAPI', 'JavaScript', 'HTML', 'CSS'],
      features: [
        'User authentication with JWT',
        'Post creation, editing, and deletion',
        'Comment system with nested replies',
        'Real-time UI updates',
        'Responsive design',
        'RESTful API integration'
      ],
      category: 'Full Stack',
      githubUrl: 'https://github.com/DattaAvinash706'
    },
    {
      title: 'Global Sports Viewership Analysis Dashboard',
      description: 'Interactive Power BI dashboard analyzing global sports viewership trends and patterns.',
      fullDescription: 'Designed and developed comprehensive interactive dashboards to analyze global sports viewership trends. Applied advanced DAX functions, Power Query, and robust data modeling techniques to create insightful visualizations that help optimize broadcasting and marketing strategies.',
      period: 'Mar 2024 – Jul 2024',
      techStack: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      features: [
        'Interactive data visualizations',
        'Advanced DAX calculations',
        'Power Query data transformations',
        'Trend analysis and forecasting',
        'Broadcasting insights',
        'Marketing optimization metrics'
      ],
      category: 'Data Analysis',
      githubUrl: 'https://github.com/DattaAvinash706'
    },
    {
      title: 'Disease Diagnosis Prediction System',
      description: 'ML-based system for predicting diseases from symptoms using advanced algorithms.',
      fullDescription: 'Built and enhanced a machine learning-based disease prediction model using Naïve Bayes and Decision Tree algorithms. The system processes patient symptoms and provides disease probability predictions through supervised learning techniques with enhanced accuracy through data preprocessing and feature selection.',
      period: 'Jan 2024 – Apr 2024',
      techStack: ['Python', 'Scikit-learn', 'TensorFlow', 'Pandas', 'NumPy'],
      features: [
        'Naïve Bayes algorithm implementation',
        'Decision Tree classification',
        'Data preprocessing and cleaning',
        'Feature selection optimization',
        'Symptom-based prediction',
        'High accuracy disease diagnosis'
      ],
      category: 'Machine Learning',
      githubUrl: 'https://github.com/DattaAvinash706'
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Full Stack': return 'from-blue-500 to-cyan-500';
      case 'Data Analysis': return 'from-green-500 to-emerald-500';
      case 'Machine Learning': return 'from-purple-500 to-pink-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text fade-in">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto fade-in-delay">
            Explore my latest projects showcasing full-stack development, data analysis, and machine learning expertise
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title} 
              className="glass-card p-8 project-card fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="grid md:grid-cols-3 gap-8">
                {/* Project Info */}
                <div className="md:col-span-2">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${getCategoryColor(project.category)} text-white`}>
                          {project.category}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-400 text-sm mb-4">
                        <Calendar className="h-4 w-4 mr-2" />
                        {project.period}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4 text-lg">{project.description}</p>
                  <p className="text-gray-400 mb-6">{project.fullDescription}</p>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3 flex items-center">
                      <Code className="h-4 w-4 mr-2" />
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 bg-gray-800 text-gray-300 rounded-lg text-sm border border-gray-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors duration-300"
                      >
                        <Github className="h-4 w-4" />
                        View Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${getCategoryColor(project.category)} text-white rounded-lg transition-all duration-300 hover-scale`}
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-white font-semibold mb-4">Key Features</h4>
                  <ul className="space-y-3">
                    {project.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <div className="h-2 w-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Projects CTA */}
        <div className="text-center mt-16">
          <div className="glass-card p-8 max-w-2xl mx-auto fade-in">
            <h3 className="text-2xl font-bold mb-4 text-white">More Projects</h3>
            <p className="text-gray-300 mb-6">
              Interested in seeing more of my work? Check out my GitHub profile for additional projects, 
              contributions, and code samples.
            </p>
            <a
              href="https://github.com/DattaAvinash706"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover-scale"
            >
              <Github className="h-5 w-5" />
              Visit GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
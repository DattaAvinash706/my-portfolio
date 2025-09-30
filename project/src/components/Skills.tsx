import React, { useEffect, useState } from 'react';
import { Code, Database, Brain, Wrench } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  category: 'languages' | 'tools' | 'frameworks' | 'soft';
}

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const skills: Skill[] = [
    // Languages
    { name: 'C++', level: 90, category: 'languages' },
    { name: 'Java', level: 85, category: 'languages' },
    { name: 'Python', level: 90, category: 'languages' },
    { name: 'JavaScript', level: 85, category: 'languages' },
    { name: 'HTML/CSS', level: 90, category: 'languages' },

    // Frameworks
    { name: 'React.js', level: 85, category: 'frameworks' },
    { name: 'Node.js', level: 80, category: 'frameworks' },
    { name: 'FastAPI', level: 85, category: 'frameworks' },
    { name: 'Spring Boot', level: 75, category: 'frameworks' },

    // Tools
    { name: 'MySQL', level: 80, category: 'tools' },
    { name: 'Power BI', level: 85, category: 'tools' },
    { name: 'Tableau', level: 80, category: 'tools' },
    { name: 'Docker', level: 70, category: 'tools' },
    { name: 'Azure', level: 70, category: 'tools' },

    // Soft Skills
    { name: 'Problem Solving', level: 95, category: 'soft' },
    { name: 'Analytical Thinking', level: 90, category: 'soft' },
    { name: 'Team Collaboration', level: 85, category: 'soft' },
    { name: 'Communication', level: 80, category: 'soft' },
  ];

  const categories = [
    { id: 'languages', title: 'Programming Languages', icon: Code, color: 'blue' },
    { id: 'frameworks', title: 'Frameworks', icon: Database, color: 'purple' },
    { id: 'tools', title: 'Tools & Platforms', icon: Wrench, color: 'green' },
    { id: 'soft', title: 'Soft Skills', icon: Brain, color: 'orange' },
  ];

  const getSkillsByCategory = (category: string) => {
    return skills.filter(skill => skill.category === category);
  };

  return (
    <section id="skills" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text fade-in">
            Skills & Expertise
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto fade-in-delay">
            A comprehensive overview of my technical and soft skills acquired through learning and practice
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {categories.map((category, index) => {
            const categorySkills = getSkillsByCategory(category.id);
            const Icon = category.icon;
            
            return (
              <div 
                key={category.id} 
                className="glass-card p-8 fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center mb-6">
                  <Icon className={`h-6 w-6 text-${category.color}-400 mr-3`} />
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {categorySkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-gray-400 text-sm">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress"
                          style={{ 
                            width: isVisible ? `${skill.level}%` : '0%',
                            animationDelay: `${skill.level / 100}s`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="glass-card p-8 max-w-4xl mx-auto fade-in">
            <h3 className="text-2xl font-bold mb-6 text-white">Continuous Learning</h3>
            <p className="text-gray-300 mb-6">
              I'm constantly expanding my skillset through various online platforms and hands-on projects. 
              My recent focus areas include advanced machine learning algorithms, cloud computing, and modern web technologies.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Machine Learning', 'Cloud Computing', 'DevOps', 'System Design', 'Competitive Programming'].map((area) => (
                <span 
                  key={area}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
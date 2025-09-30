import React from 'react';
import { Trophy, Code, Users, TrendingUp, Star, Target } from 'lucide-react';

interface Achievement {
  title: string;
  period: string;
  description: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  category: 'Coding' | 'Open Source' | 'Data Visualization';
}

const Achievements: React.FC = () => {
  const achievements: Achievement[] = [
    {
      title: 'Coding Enthusiast',
      period: 'Aug 2023 – Jan 2025',
      description: 'Passionate about problem-solving and algorithmic challenges with consistent performance across multiple platforms.',
      highlights: [
        'Solved 200+ problems on LeetCode',
        'Completed 150+ problems on GeeksforGeeks',
        'Achieved top ranks on competitive coding platforms',
        'Continuously improving DSA skills',
        'Focus on medium to hard difficulty problems'
      ],
      icon: Code,
      category: 'Coding'
    },
    {
      title: 'Open-Source Contributor & Data Visualization Enthusiast',
      period: 'Aug 2024 – Dec 2024',
      description: 'Active contributor to open-source projects and creator of insightful data visualizations.',
      highlights: [
        'Collaborated with developers on various GitHub initiatives',
        'Contributed to bug fixes and feature enhancements',
        'Participated in code reviews and technical discussions',
        'Created interactive dashboards in Tableau',
        'Transformed raw data into compelling visualizations'
      ],
      icon: Users,
      category: 'Open Source'
    }
  ];

  const stats = [
    { number: '200+', label: 'LeetCode Problems', icon: Target },
    { number: '150+', label: 'GeeksforGeeks Problems', icon: Code },
    { number: '6.94', label: 'Current CGPA', icon: Star },
    { number: '80%+', label: 'Success Rate (Medium-Hard)', icon: TrendingUp }
  ];

  return (
    <section id="achievements" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text fade-in">
            Achievements & Impact
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto fade-in-delay">
            Highlighting my accomplishments in coding, open-source contributions, and continuous learning
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={stat.label}
                className="glass-card p-6 text-center fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Detailed Achievements */}
        <div className="space-y-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            
            return (
              <div 
                key={achievement.title}
                className="glass-card p-8 fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{achievement.title}</h3>
                        <div className="text-gray-400 text-sm mb-4">{achievement.period}</div>
                        <p className="text-gray-300">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-semibold mb-4 flex items-center">
                      <Trophy className="h-4 w-4 mr-2 text-yellow-400" />
                      Key Highlights
                    </h4>
                    <ul className="space-y-3">
                      {achievement.highlights.map((highlight, highlightIndex) => (
                        <li 
                          key={highlightIndex}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <div className="h-2 w-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="glass-card p-8 max-w-4xl mx-auto fade-in">
            <h3 className="text-2xl font-bold mb-6 text-white">Continuous Growth Mindset</h3>
            <p className="text-gray-300 mb-8">
              My achievements reflect my commitment to continuous learning and improvement. I believe in pushing boundaries, 
              contributing to the tech community, and solving complex problems that make a real impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://leetcode.com/DattaAvinash706"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 hover-scale"
              >
                View LeetCode Profile
              </a>
              <a
                href="https://auth.geeksforgeeks.org/user/DattaAvinash706"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card px-6 py-3 rounded-lg font-semibold hover-scale"
              >
                View GeeksforGeeks Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
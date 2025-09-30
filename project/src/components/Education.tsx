import React from 'react';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  grade: string;
  gradeType: 'CGPA' | 'Percentage';
  description?: string;
}

interface CertificationItem {
  title: string;
  provider: string;
  period: string;
  description: string;
}

const Education: React.FC = () => {
  const education: EducationItem[] = [
    {
      institution: 'Lovely Professional University',
      degree: 'Bachelor of Technology - Computer Science and Engineering',
      location: 'Punjab, India',
      period: 'Since August 2022',
      grade: '6.94',
      gradeType: 'CGPA',
      description: 'Pursuing comprehensive computer science education with focus on software development, data structures, algorithms, and emerging technologies.'
    },
    {
      institution: 'Sri Chaitanya Junior College',
      degree: 'Intermediate Education',
      location: 'Vizag, India',
      period: 'April 2020 - March 2022',
      grade: '87.9%',
      gradeType: 'Percentage',
      description: 'Completed intermediate education with strong foundation in Mathematics, Physics, and Chemistry.'
    },
    {
      institution: 'Little Angels School',
      degree: 'Matriculation',
      location: 'Vizag, India',
      period: 'April 2019 - March 2020',
      grade: '67%',
      gradeType: 'Percentage',
      description: 'Completed secondary education with focus on core academic subjects and extracurricular activities.'
    }
  ];

  const certifications: CertificationItem[] = [
    {
      title: 'Mastering Excel, Tableau, SQL',
      provider: 'Coursera',
      period: 'Jan 2024 – May 2024',
      description: 'Comprehensive training in data analysis tools and database management systems.'
    },
    {
      title: 'Power BI Analysis',
      provider: 'Udemy',
      period: 'Dec 2023 – Apr 2024',
      description: 'Advanced Power BI techniques for business intelligence and data visualization.'
    },
    {
      title: 'Machine Learning and Data Analytics',
      provider: 'Udemy',
      period: 'Mar 2023 – Sep 2023',
      description: 'Comprehensive course covering ML algorithms, data preprocessing, and model evaluation.'
    },
    {
      title: 'Mastering Data Structures & Algorithms using C and C++',
      provider: 'Udemy',
      period: 'Feb 2023 – Oct 2023',
      description: 'In-depth study of fundamental data structures and algorithmic problem-solving techniques.'
    },
    {
      title: 'C++ Language',
      provider: 'Coursera',
      period: 'Sep 2022 – Jan 2023',
      description: 'Comprehensive C++ programming course covering object-oriented programming concepts.'
    }
  ];

  return (
    <section id="education" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text fade-in">
            Education & Certifications
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto fade-in-delay">
            My academic journey and professional development through continuous learning
          </p>
        </div>

        {/* Education Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
            <GraduationCap className="h-6 w-6 mr-3 text-blue-400" />
            Academic Background
          </h3>
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div 
                key={edu.institution} 
                className="glass-card p-8 fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <h4 className="text-xl font-bold text-white mb-2">{edu.degree}</h4>
                    <h5 className="text-lg text-blue-400 mb-3">{edu.institution}</h5>
                    {edu.description && (
                      <p className="text-gray-300 mb-4">{edu.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {edu.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {edu.period}
                      </div>
                    </div>
                  </div>
                  <div className="text-center md:text-right">
                    <div className="inline-block">
                      <div className="text-3xl font-bold gradient-text">{edu.grade}</div>
                      <div className="text-gray-400 text-sm">{edu.gradeType}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
            <Award className="h-6 w-6 mr-3 text-purple-400" />
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={cert.title} 
                className="glass-card p-6 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">
                  <h4 className="text-lg font-bold text-white mb-1">{cert.title}</h4>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                    <span className="text-blue-400">{cert.provider}</span>
                    <span>{cert.period}</span>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Training Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8">Specialized Training</h3>
          <div className="glass-card p-8 fade-in">
            <h4 className="text-xl font-bold text-white mb-4">
              Summer Training - Data Structures & Algorithms (DSA)
            </h4>
            <div className="text-gray-400 text-sm mb-4">May 2024 – July 2024</div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="text-white font-semibold mb-3">Core Topics Covered</h5>
                <ul className="space-y-2 text-gray-300">
                  <li>• Arrays, Linked Lists, Stacks, and Queues</li>
                  <li>• Trees and Graph algorithms</li>
                  <li>• Sorting and Searching techniques</li>
                  <li>• Recursion and Dynamic Programming</li>
                  <li>• Greedy algorithms and optimization</li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-3">Key Achievements</h5>
                <ul className="space-y-2 text-gray-300">
                  <li>• 80%+ success rate on medium to hard problems</li>
                  <li>• 30% improvement in problem-solving speed</li>
                  <li>• Consistent coding practice and optimization</li>
                  <li>• Advanced algorithmic thinking skills</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
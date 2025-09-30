import React from 'react';
import { User, MapPin, Phone, Mail, Calendar } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text fade-in">
            About Me
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto fade-in-delay">
            Discover my journey, skills, and passion for technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="slide-in-left">
            <div className="glass-card p-8 h-full">
              <h3 className="text-2xl font-bold mb-6 text-white">Personal Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">Chandaka Datta Avinash</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">Punjab, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">+91-7386435528</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">dattaavinash706@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">Student since August 2022</span>
                </div>
              </div>
            </div>
          </div>

          <div className="slide-in-right">
            <div className="glass-card p-8 h-full">
              <h3 className="text-2xl font-bold mb-6 text-white">My Story</h3>
              <div className="space-y-4 text-gray-300">
                <p>
                  I'm a passionate Computer Science and Engineering student at Lovely Professional University 
                  with a deep love for problem-solving and innovative technology solutions.
                </p>
                <p>
                  My journey in tech spans across multiple domains - from full-stack web development 
                  to data analysis and machine learning. I've solved over 200+ coding problems on LeetCode 
                  and actively contribute to open-source projects.
                </p>
                <p>
                  I believe in the power of technology to transform lives and am constantly learning 
                  new skills to stay ahead in this rapidly evolving field.
                </p>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4 text-white">Key Highlights</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold gradient-text">200+</div>
                    <div className="text-sm text-gray-400">LeetCode Problems</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold gradient-text">6.94</div>
                    <div className="text-sm text-gray-400">CGPA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold gradient-text">3+</div>
                    <div className="text-sm text-gray-400">Major Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold gradient-text">5+</div>
                    <div className="text-sm text-gray-400">Certifications</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
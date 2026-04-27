import React, { useState } from 'react';
import { Search, Mail, Phone, Linkedin, Github, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const featuredDiseases = [
  {
    id: 'type-2-diabetes',
    name: 'Type 2 Diabetes',
    description: 'Learn about symptoms, management, and prevention of diabetes.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80'
  },
  {
    id: 'hypertension',
    name: 'Hypertension',
    description: 'Understand the risks and treatment of high blood pressure.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80'
  },
  {
    id: 'asthma',
    name: 'Asthma',
    description: 'Get information about managing respiratory conditions.',
    image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80'
  }
];

const teamMembers = [
  {
    initials: 'DN',
    name: 'DEEVEN',
    role: 'Team Lead',
    email: 'deeven@pocketdoctor.com'
  },
  {
    initials: 'NL',
    name: 'NOEL',
    role: 'Chief Editor',
    email: 'noel@pocketdoctor.com'
  },
  {
    initials: 'SH',
    name: 'SHYAM',
    role: 'Researcher',
    email: 'shyam@pocketdoctor.com'
  },
  {
    initials: 'SR',
    name: 'SRINIVAS',
    role: 'Research Lead',
    email: 'srinivas@pocketdoctor.com'
  },
  {
    initials: 'DP',
    name: 'DEEPAK',
    role: 'Theme Designer',
    email: 'deepak@pocketdoctor.com'
  },
  {
    initials: 'VS',
    name: 'VISESH',
    role: 'Debug and Executing',
    email: 'visesh@pocketdoctor.com'
  }
];

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/diseases?search=${searchQuery}`);
  };

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <div className="relative h-screen">
        {/* Hero Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80")',
            filter: 'brightness(0.7)'
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
          <h1 className="text-6xl font-extrabold text-white mb-4 text-center tracking-tight">
            POCKET DOCTOR
          </h1>
          <h2 className="text-3xl font-medium text-white mb-8 text-center">
            Your Trusted Medical Information Resource
          </h2>
          
          <form 
            onSubmit={handleSearch}
            className="w-full max-w-2xl"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search for diseases..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-[#C5BAFF] shadow-lg"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#C5BAFF] rounded-full hover:bg-[#C4D9FF] transition-colors"
              >
                <Search className="text-white" />
              </button>
            </div>
          </form>

          <div className="mt-12 text-white text-center">
            <p className="text-xl mb-4">
              Access reliable information about common diseases
            </p>
            <p className="text-lg">
              Symptoms • Treatments • Prevention
            </p>
          </div>
        </div>
      </div>

      {/* Featured Diseases Section */}
      <div className="bg-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Featured Health Topics</h2>
            <p className="text-xl text-gray-600">Explore detailed information about common conditions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDiseases.map(disease => (
              <Link
                key={disease.id}
                to={`/diseases/${disease.id}`}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div 
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${disease.image})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-all">
                    <div className="p-6 absolute bottom-0 left-0 right-0">
                      <h3 className="text-2xl font-bold text-white mb-2">{disease.name}</h3>
                      <p className="text-white mb-4">{disease.description}</p>
                      <div className="flex items-center text-white">
                        <span>Learn more</span>
                        <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/diseases"
              className="inline-flex items-center px-6 py-3 bg-[#C5BAFF] text-white rounded-full hover:bg-[#C4D9FF] transition-colors"
            >
              View All Diseases
              <ArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-[#FBFBFB] py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {teamMembers.map(member => (
              <div key={member.name} className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-[#E8F9FF] flex items-center justify-center">
                  <span className="text-4xl font-bold text-[#C5BAFF]">{member.initials}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-gray-600 mb-4">{member.role}</p>
                <div className="flex justify-center space-x-4">
                  <a href={`mailto:${member.email}`} className="text-gray-600 hover:text-[#C5BAFF]">
                    <Mail size={20} />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#C5BAFF]">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact & Copyright Section */}
      <footer className="bg-[#E8F9FF] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
              <div className="space-y-2">
                <p className="flex items-center text-gray-700">
                  <Mail className="mr-2" size={20} />
                  info@pocketdoctor.com
                </p>
                <p className="flex items-center text-gray-700">
                  <Phone className="mr-2" size={20} />
                  +1 (555) 123-4567
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#C5BAFF]">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#C5BAFF]">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>
          <div className="text-center text-gray-600 pt-8 border-t border-gray-200">
            <p>© {new Date().getFullYear()} Pocket Doctor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
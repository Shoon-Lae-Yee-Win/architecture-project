import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MessageSquare, Calendar } from 'lucide-react';
import { Card } from '../components/ui/Card';

export default function Home() {
  const featuredProjects = [
    {
      id: '1',
      title: 'The Minimalist Pavilion',
      description: 'A seamless blend of concrete and glass, emphasizing open spaces and natural light.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      likes: 124
    },
    {
      id: '2',
      title: 'Urban Sanctuary',
      description: 'A residential project in the heart of the city, focusing on vertical gardens and privacy.',
      image: 'https://images.unsplash.com/photo-1600607687940-4ad236f699c2?auto=format&fit=crop&w=800&q=80',
      likes: 89
    },
    {
      id: '3',
      title: 'The Floating Office',
      description: 'Innovative workspace design that challenges traditional structural boundaries.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      likes: 210
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
            alt="Architecture Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1E2A38]/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Kaung Kaung <br />
              <span className="text-[#4DA6FF]">Architecture</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light">
              Designing Modern Spaces with Emotion. <br />
              Where structure meets softness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/projects">
                <Button size="lg" className="w-full sm:w-auto">
                  View Projects
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-[#1E2A38]">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] mb-4">Featured Projects</h2>
              <p className="text-gray-500">Explore our latest architectural designs and concepts.</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center text-[#4DA6FF] font-semibold hover:underline">
              View All Projects <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <button className="p-2 bg-white/90 backdrop-blur rounded-full text-red-500 shadow-sm hover:bg-white">
                      <Heart size={20} fill="currentColor" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1E2A38] mb-2">{project.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {project.likes} Likes
                    </span>
                    <Link to={`/projects/${project.id}`}>
                      <Button variant="ghost" size="sm" className="text-[#4DA6FF]">
                        Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services/Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] mb-4">Our Services</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We provide a comprehensive platform for architectural excellence and client collaboration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#4DA6FF]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#4DA6FF]">
                <MessageSquare size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#1E2A38] mb-4">Direct Communication</h3>
              <p className="text-gray-500">Real-time messaging and project discussions directly through our platform.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#4DA6FF]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#4DA6FF]">
                <Calendar size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#1E2A38] mb-4">Easy Booking</h3>
              <p className="text-gray-500">Schedule consultation times and site visits with our integrated booking system.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#4DA6FF]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#4DA6FF]">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#1E2A38] mb-4">Private Proposals</h3>
              <p className="text-gray-500">Receive and manage private design proposals tailored specifically for your needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#1E2A38] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to build your dream space?</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
            Join our platform today to start your architectural journey with Kaung Kaung.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-[#1E2A38]">
                Contact Architect
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

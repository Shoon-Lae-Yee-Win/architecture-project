import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Building2, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-[#1E2A38] mb-8 leading-tight">
              Designing Modern Spaces <br />
              <span className="text-[#4DA6FF]">With Emotion</span>
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              Kaung Kaung is an architecture graduate from TU MDY, dedicated to creating spaces that don't just look good, but feel right. Our philosophy balances masculine structural integrity with subtle feminine softness.
            </p>
            <p className="text-lg text-gray-500 mb-10 leading-relaxed">
              We believe that architecture is an emotional journey. Every line, every material, and every ray of light is carefully considered to create a harmonious experience for the people who inhabit our spaces.
            </p>
            <Link to="/contact">
              <Button size="lg" className="flex items-center space-x-2">
                <span>Work with us</span>
                <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                alt="Kaung Kaung"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
              <p className="text-[#1E2A38] font-bold text-lg mb-2">"Architecture is the art of how we live."</p>
              <p className="text-[#4DA6FF] font-semibold text-sm">— Kaung Kaung</p>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-24">
          {[
            { label: 'Projects Completed', value: '24+', icon: Building2 },
            { label: 'Happy Clients', value: '150+', icon: Users },
            { label: 'Design Awards', value: '5', icon: Award },
            { label: 'Years Experience', value: '3', icon: Heart },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="text-center p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-[#4DA6FF]/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-[#4DA6FF]">
                  <Icon size={24} />
                </div>
                <h3 className="text-3xl font-bold text-[#1E2A38] mb-2">{stat.value}</h3>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Vision Section */}
        <div className="bg-[#1E2A38] rounded-[3rem] p-12 md:p-24 text-white text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Our Vision</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            To redefine the architectural landscape of Myanmar by integrating modern global standards with local cultural emotionality. We strive to create landmarks that stand the test of time while providing comfort and inspiration to their inhabitants.
          </p>
        </div>
      </div>
    </div>
  );
}

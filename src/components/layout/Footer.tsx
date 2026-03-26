import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1E2A38] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-[#4DA6FF] rounded flex items-center justify-center">
                <span className="text-white font-bold">KK</span>
              </div>
              <span className="font-bold text-xl tracking-tight">KAUNG KAUNG</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Designing modern spaces with emotion. We create architectural experiences that balance structure and softness.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-[#4DA6FF] transition-colors">Home</Link></li>
              <li><Link to="/projects" className="hover:text-[#4DA6FF] transition-colors">Projects</Link></li>
              <li><Link to="/about" className="hover:text-[#4DA6FF] transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#4DA6FF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-[#4DA6FF]" />
                <span>hello@kaungkaung.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-[#4DA6FF]" />
                <span>+95 9 123 456 789</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={16} className="text-[#4DA6FF]" />
                <span>Mandalay, Myanmar</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4DA6FF] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4DA6FF] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4DA6FF] transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Kaung Kaung Architecture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

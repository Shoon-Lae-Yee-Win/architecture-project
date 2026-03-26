import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const path = 'messages';
    try {
      await addDoc(collection(db, path), {
        ...formData,
        status: 'unread',
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-3xl font-bold text-[#1E2A38] mb-4">Message Sent!</h1>
          <p className="text-gray-500 mb-8">Thank you for reaching out. Kaung Kaung will get back to you as soon as possible.</p>
          <Button onClick={() => setSubmitted(false)} variant="outline">Send Another Message</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#1E2A38] mb-4">Get in Touch</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Have a project in mind or want to discuss a design? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="p-8 bg-[#1E2A38] text-white border-none" hover={false}>
              <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={24} className="text-[#4DA6FF]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Email us at</p>
                    <p className="font-semibold">hello@kaungkaung.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={24} className="text-[#4DA6FF]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Call us at</p>
                    <p className="font-semibold">+95 9 123 456 789</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={24} className="text-[#4DA6FF]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Visit our studio</p>
                    <p className="font-semibold">Mandalay, Myanmar</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/10">
                <h3 className="font-bold mb-4">Follow our journey</h3>
                <div className="flex space-x-4">
                  {['Facebook', 'Viber', 'TikTok'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="text-sm text-gray-400 hover:text-[#4DA6FF] transition-colors"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 md:p-12" hover={false}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1E2A38]">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1E2A38]">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#1E2A38]">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+95 9..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#1E2A38]">Your Message</label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full md:w-auto flex items-center justify-center space-x-2" disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

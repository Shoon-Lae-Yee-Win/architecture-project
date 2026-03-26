import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from '../components/layout/Sidebar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  MessageSquare, 
  Calendar, 
  Clock, 
  FileText,
  Plus,
  X,
  Loader2,
  FolderKanban
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { collection, onSnapshot, query, where, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [proposals, setProposals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    topic: '',
    notes: ''
  });

  useEffect(() => {
    if (!user) return;

    const bookingsPath = 'bookings';
    const qBookings = query(
      collection(db, bookingsPath),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeBookings = onSnapshot(qBookings, (snapshot) => {
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, bookingsPath);
    });

    const proposalsPath = 'proposals';
    const qProposals = query(
      collection(db, proposalsPath),
      where('clientId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeProposals = onSnapshot(qProposals, (snapshot) => {
      setProposals(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, proposalsPath);
      setLoading(false);
    });

    return () => {
      unsubscribeBookings();
      unsubscribeProposals();
    };
  }, [user]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const path = 'bookings';
    try {
      await addDoc(collection(db, path), {
        ...bookingData,
        userId: user.uid,
        userName: profile?.name || 'Client',
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setIsBookingModalOpen(false);
      setBookingData({ date: '', time: '', topic: '', notes: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const stats = [
    { name: 'Active Requests', value: bookings.length.toString(), icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Unread Messages', value: '0', icon: MessageSquare, color: 'text-purple-500', bg: 'bg-purple-50' },
    { name: 'Project Proposals', value: proposals.length.toString(), icon: FileText, color: 'text-orange-500', bg: 'bg-orange-50' },
    { name: 'Booked Sessions', value: bookings.filter(b => b.status === 'confirmed').length.toString(), icon: Calendar, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  if (loading) {
    return (
      <div className="flex bg-gray-50 min-h-screen items-center justify-center">
        <Loader2 className="animate-spin text-[#4DA6FF]" size={48} />
      </div>
    );
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar role="client" />
      
      <main className="flex-grow p-8 pt-28">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-3xl font-bold text-[#1E2A38] mb-2">Welcome back, {profile?.name}!</h1>
              <p className="text-gray-500">Track your project progress and communicate with Kaung Kaung.</p>
            </div>
            <Button onClick={() => setIsBookingModalOpen(true)} className="flex items-center space-x-2">
              <Plus size={20} />
              <span>Book Discussion</span>
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.name} className="p-6" hover={false}>
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn('p-3 rounded-xl', stat.bg, stat.color)}>
                      <Icon size={24} />
                    </div>
                    <span className="text-2xl font-bold text-[#1E2A38]">{stat.value}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Bookings */}
            <div className="lg:col-span-2">
              <Card className="p-8" hover={false}>
                <h2 className="text-xl font-bold text-[#1E2A38] mb-8">My Bookings</h2>
                <div className="space-y-4">
                  {bookings.length > 0 ? bookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-gray-100 rounded-xl text-[#1E2A38]">
                          <Calendar size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#1E2A38]">{booking.topic}</h3>
                          <p className="text-sm text-gray-400">{booking.date} at {booking.time}</p>
                        </div>
                      </div>
                      <span className={cn(
                        'px-3 py-1 rounded-full text-xs font-bold',
                        booking.status === 'confirmed' ? 'bg-green-50 text-green-500' : 
                        booking.status === 'pending' ? 'bg-orange-50 text-orange-500' : 'bg-red-50 text-red-500'
                      )}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                  )) : (
                    <div className="text-center py-12 text-gray-400">
                      <Calendar className="mx-auto mb-4 opacity-20" size={48} />
                      <p>No bookings yet. Start by booking a discussion!</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Project Proposals */}
            <div className="lg:col-span-1">
              <Card className="p-8" hover={false}>
                <h2 className="text-xl font-bold text-[#1E2A38] mb-8">Proposals</h2>
                <div className="space-y-6">
                  {proposals.length > 0 ? proposals.map((proposal) => (
                    <div key={proposal.id} className="group cursor-pointer">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-[#4DA6FF]/10 rounded-lg text-[#4DA6FF]">
                          <FileText size={18} />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#1E2A38] group-hover:text-[#4DA6FF] transition-colors">
                            {proposal.title}
                          </h3>
                          <p className="text-xs text-gray-400 mt-1">Sent on {new Date(proposal.createdAt?.seconds * 1000).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-12 text-gray-400">
                      <FileText className="mx-auto mb-4 opacity-20" size={48} />
                      <p className="text-sm">No proposals received yet.</p>
                    </div>
                  )}
                </div>
                {proposals.length > 0 && <Button variant="outline" className="w-full mt-8">View All Proposals</Button>}
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute inset-0 bg-[#1E2A38]/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-3xl font-bold text-[#1E2A38]">Book a Session</h2>
                  <button onClick={() => setIsBookingModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleBooking} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1E2A38]">Topic of Discussion</label>
                    <input
                      type="text"
                      required
                      value={bookingData.topic}
                      onChange={(e) => setBookingData({ ...bookingData, topic: e.target.value })}
                      placeholder="e.g., Residential Villa Design"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-[#1E2A38]">Date</label>
                      <input
                        type="date"
                        required
                        value={bookingData.date}
                        onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-[#1E2A38]">Time</label>
                      <input
                        type="time"
                        required
                        value={bookingData.time}
                        onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1E2A38]">Additional Notes</label>
                    <textarea
                      rows={3}
                      value={bookingData.notes}
                      onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                      placeholder="Any specific details you'd like to discuss?"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all resize-none"
                    />
                  </div>

                  <div className="pt-4 flex gap-4">
                    <Button type="submit" size="lg" className="flex-grow">Request Booking</Button>
                    <Button type="button" variant="outline" size="lg" onClick={() => setIsBookingModalOpen(false)}>Cancel</Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from '../components/layout/Sidebar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  FolderKanban, 
  MessageSquare, 
  Calendar, 
  Users,
  Plus,
  MoreVertical,
  TrendingUp,
  X,
  Loader2,
  Trash2,
  Database
} from 'lucide-react';
import { collection, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc, query, orderBy, writeBatch } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { cn } from '../lib/utils';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'projects' | 'messages' | 'bookings'>('projects');
  const [projects, setProjects] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    image: '',
    category: 'Residential',
    isPublic: true
  });

  useEffect(() => {
    const projectsPath = 'projects';
    const qProjects = query(collection(db, projectsPath), orderBy('createdAt', 'desc'));
    const unsubscribeProjects = onSnapshot(qProjects, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, projectsPath);
    });

    const messagesPath = 'messages';
    const qMessages = query(collection(db, messagesPath), orderBy('createdAt', 'desc'));
    const unsubscribeMessages = onSnapshot(qMessages, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, messagesPath);
    });

    const bookingsPath = 'bookings';
    const qBookings = query(collection(db, bookingsPath), orderBy('createdAt', 'desc'));
    const unsubscribeBookings = onSnapshot(qBookings, (snapshot) => {
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, bookingsPath);
      setLoading(false);
    });

    return () => {
      unsubscribeProjects();
      unsubscribeMessages();
      unsubscribeBookings();
    };
  }, []);

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const path = 'projects';
    try {
      await addDoc(collection(db, path), {
        ...newProject,
        likes: 0,
        createdAt: serverTimestamp()
      });
      setIsModalOpen(false);
      setNewProject({ title: '', description: '', image: '', category: 'Residential', isPublic: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    const path = `projects/${id}`;
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleUpdateBookingStatus = async (id: string, status: 'confirmed' | 'rejected') => {
    const path = `bookings/${id}`;
    try {
      const { updateDoc, doc } = await import('firebase/firestore');
      await updateDoc(doc(db, 'bookings', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const handleUpdateMessageStatus = async (id: string, status: 'read' | 'unread') => {
    const path = `messages/${id}`;
    try {
      const { updateDoc, doc } = await import('firebase/firestore');
      await updateDoc(doc(db, 'messages', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const seedData = async () => {
    if (!confirm('This will add sample projects and messages. Continue?')) return;
    
    const sampleProjects = [
      {
        title: 'The Minimalist Pavilion',
        category: 'Residential',
        description: 'A seamless blend of concrete and glass, emphasizing open spaces and natural light.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        likes: 124,
        isPublic: true,
        createdAt: serverTimestamp()
      },
      {
        title: 'Urban Sanctuary',
        category: 'Residential',
        description: 'A residential project in the heart of the city, focusing on vertical gardens and privacy.',
        image: 'https://images.unsplash.com/photo-1600607687940-4ad236f699c2?auto=format&fit=crop&w=800&q=80',
        likes: 89,
        isPublic: true,
        createdAt: serverTimestamp()
      },
      {
        title: 'The Floating Office',
        category: 'Commercial',
        description: 'Innovative workspace design that challenges traditional structural boundaries.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        likes: 210,
        isPublic: true,
        createdAt: serverTimestamp()
      }
    ];

    try {
      for (const p of sampleProjects) {
        await addDoc(collection(db, 'projects'), p);
      }
      
      await addDoc(collection(db, 'messages'), {
        name: 'Demo Client',
        email: 'demo@example.com',
        phone: '+95 9 12345678',
        message: 'I love your minimalist designs! I would like to discuss a potential residential project in Mandalay.',
        status: 'unread',
        createdAt: serverTimestamp()
      });

      alert('Seed data added successfully!');
    } catch (error) {
      console.error('Error seeding data:', error);
      alert('Error seeding data. Check console.');
    }
  };

  const stats = [
    { name: 'Total Projects', value: projects.length.toString(), icon: FolderKanban, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Active Clients', value: '12', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
    { name: 'New Messages', value: messages.filter(m => m.status === 'unread').length.toString(), icon: MessageSquare, color: 'text-orange-500', bg: 'bg-orange-50' },
    { name: 'Pending Bookings', value: bookings.filter(b => b.status === 'pending').length.toString(), icon: Calendar, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar role="admin" />
      
      <main className="flex-grow p-8 pt-28">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-3xl font-bold text-[#1E2A38] mb-2">Admin Panel</h1>
              <p className="text-gray-500">Manage your architectural practice and client relationships.</p>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" onClick={seedData} className="flex items-center space-x-2 text-gray-500">
                <Database size={18} />
                <span>Seed Data</span>
              </Button>
              {activeTab === 'projects' && (
                <Button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-2">
                  <Plus size={20} />
                  <span>New Project</span>
                </Button>
              )}
            </div>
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
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-8 border-b border-gray-200">
            {[
              { id: 'projects', label: 'Projects', icon: FolderKanban },
              { id: 'messages', label: 'Messages', icon: MessageSquare },
              { id: 'bookings', label: 'Bookings', icon: Calendar },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    'flex items-center space-x-2 px-4 py-3 text-sm font-bold transition-all border-b-2',
                    activeTab === tab.id
                      ? 'border-[#4DA6FF] text-[#4DA6FF]'
                      : 'border-transparent text-gray-400 hover:text-gray-600'
                  )}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="p-8" hover={false}>
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold text-[#1E2A38]">
                    {activeTab === 'projects' ? 'Active Projects' : 
                     activeTab === 'messages' ? 'Client Messages' : 'Booking Requests'}
                  </h2>
                  {loading && <Loader2 className="animate-spin text-[#4DA6FF]" size={20} />}
                </div>

                {activeTab === 'projects' && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                          <th className="pb-4">Project Name</th>
                          <th className="pb-4">Category</th>
                          <th className="pb-4">Status</th>
                          <th className="pb-4"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {projects.map((project) => (
                          <tr key={project.id} className="group hover:bg-gray-50 transition-colors">
                            <td className="py-4">
                              <div className="flex items-center space-x-3">
                                <img src={project.image} className="w-10 h-10 bg-gray-100 rounded-lg object-cover" />
                                <span className="font-bold text-[#1E2A38]">{project.title}</span>
                              </div>
                            </td>
                            <td className="py-4 text-sm text-gray-500">{project.category}</td>
                            <td className="py-4">
                              <span className={cn(
                                'px-3 py-1 rounded-full text-xs font-bold',
                                project.isPublic ? 'bg-green-50 text-green-500' : 'bg-gray-100 text-gray-500'
                              )}>
                                {project.isPublic ? 'Public' : 'Private'}
                              </span>
                            </td>
                            <td className="py-4 text-right">
                              <button 
                                onClick={() => handleDeleteProject(project.id)}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'messages' && (
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div key={msg.id} className={cn(
                        "p-4 rounded-2xl border transition-colors",
                        msg.status === 'unread' ? "border-[#4DA6FF]/30 bg-[#4DA6FF]/5" : "border-gray-100 hover:bg-gray-50"
                      )}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="font-bold text-[#1E2A38]">{msg.name}</h3>
                              {msg.status === 'unread' && (
                                <span className="w-2 h-2 bg-[#4DA6FF] rounded-full" />
                              )}
                            </div>
                            <p className="text-xs text-gray-400">{msg.email}</p>
                          </div>
                          <div className="flex flex-col items-end space-y-2">
                            <span className="text-[10px] font-bold text-gray-300 uppercase">
                              {msg.createdAt ? new Date(msg.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                            </span>
                            {msg.status === 'unread' && (
                              <button 
                                onClick={() => handleUpdateMessageStatus(msg.id, 'read')}
                                className="text-[10px] font-bold text-[#4DA6FF] hover:underline uppercase"
                              >
                                Mark as Read
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{msg.message}</p>
                      </div>
                    ))}
                    {messages.length === 0 && <p className="text-center py-12 text-gray-400">No messages yet.</p>}
                  </div>
                )}

                {activeTab === 'bookings' && (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="p-3 bg-gray-100 rounded-xl text-[#1E2A38]">
                            <Calendar size={20} />
                          </div>
                          <div>
                            <h3 className="font-bold text-[#1E2A38]">{booking.topic}</h3>
                            <p className="text-sm text-gray-400">Client: {booking.userName} • {booking.date} at {booking.time}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          {booking.status === 'pending' ? (
                            <>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="text-green-500 border-green-200 hover:bg-green-50"
                                onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')}
                              >
                                Approve
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="text-red-500 hover:bg-red-50"
                                onClick={() => handleUpdateBookingStatus(booking.id, 'rejected')}
                              >
                                Reject
                              </Button>
                            </>
                          ) : (
                            <span className={cn(
                              "text-xs font-bold px-3 py-1 rounded-full",
                              booking.status === 'confirmed' ? "bg-green-50 text-green-500" : "bg-red-50 text-red-500"
                            )}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                    {bookings.length === 0 && <p className="text-center py-12 text-gray-400">No booking requests yet.</p>}
                  </div>
                )}
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="p-8" hover={false}>
                <h2 className="text-xl font-bold text-[#1E2A38] mb-8">Recent Clients</h2>
                <div className="space-y-6">
                  {[
                    { id: '1', name: 'John Doe', email: 'john@example.com', lastActive: '2 hours ago' },
                    { id: '2', name: 'Sarah Wilson', email: 'sarah@design.com', lastActive: '5 hours ago' },
                  ].map((client) => (
                    <div key={client.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#4DA6FF]/10 rounded-full flex items-center justify-center text-[#4DA6FF] font-bold">
                          {client.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#1E2A38]">{client.name}</h3>
                          <p className="text-xs text-gray-400">{client.email}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-gray-300 uppercase">{client.lastActive}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-8">View All Clients</Button>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Add Project Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#1E2A38]/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-3xl font-bold text-[#1E2A38]">New Project</h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleAddProject} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-[#1E2A38]">Project Title</label>
                      <input
                        type="text"
                        required
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        placeholder="Modern Villa"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-[#1E2A38]">Category</label>
                      <select
                        value={newProject.category}
                        onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all bg-white"
                      >
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Industrial</option>
                        <option>Interior</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1E2A38]">Image URL</label>
                    <input
                      type="url"
                      required
                      value={newProject.image}
                      onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1E2A38]">Description</label>
                    <textarea
                      required
                      rows={4}
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                      placeholder="Describe the project concept..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] transition-all resize-none"
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="isPublic"
                      checked={newProject.isPublic}
                      onChange={(e) => setNewProject({ ...newProject, isPublic: e.target.checked })}
                      className="w-5 h-5 rounded border-gray-300 text-[#4DA6FF] focus:ring-[#4DA6FF]"
                    />
                    <label htmlFor="isPublic" className="text-sm font-medium text-gray-600">Make this project public</label>
                  </div>

                  <div className="pt-4 flex gap-4">
                    <Button type="submit" size="lg" className="flex-grow">Create Project</Button>
                    <Button type="button" variant="outline" size="lg" onClick={() => setIsModalOpen(false)}>Cancel</Button>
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

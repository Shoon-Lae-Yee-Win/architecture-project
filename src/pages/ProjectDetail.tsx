import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Calendar, 
  MapPin, 
  Maximize,
  Loader2,
  User,
  Tag
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const path = `projects/${id}`;
    const fetchProject = async () => {
      try {
        const docRef = doc(db, 'projects', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProject({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, path);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-[#4DA6FF]" size={48} />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-[#1E2A38] mb-4">Project Not Found</h1>
        <p className="text-gray-500 mb-8">The project you are looking for does not exist or has been removed.</p>
        <Link to="/projects">
          <Button className="flex items-center space-x-2">
            <ArrowLeft size={20} />
            <span>Back to Projects</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/projects" className="inline-flex items-center text-gray-500 hover:text-[#4DA6FF] mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" />
          Back to Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#4DA6FF]/10 text-[#4DA6FF] text-xs font-bold rounded-full uppercase tracking-wider">
                  {project.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1E2A38]">{project.title}</h1>
              
              {/* Main Project Image */}
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img src={project.image} alt={project.title} className="w-full h-auto" />
              </div>

              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                <p className="whitespace-pre-line">{project.description}</p>
              </div>

              {/* Additional Gallery Images (Mocked for now as we only have one image field) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                  className="rounded-3xl shadow-lg"
                />
                <img 
                  src="https://images.unsplash.com/photo-1600607687940-4ad236f699c2?auto=format&fit=crop&w=800&q=80" 
                  className="rounded-3xl shadow-lg"
                />
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <Card className="p-8" hover={false}>
                <h3 className="text-xl font-bold text-[#1E2A38] mb-6">Project Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center text-gray-500">
                      <Calendar size={18} className="mr-3" />
                      <span className="text-sm">Date</span>
                    </div>
                    <span className="font-semibold text-[#1E2A38]">
                      {project.createdAt ? new Date(project.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center text-gray-500">
                      <User size={18} className="mr-3" />
                      <span className="text-sm">Architect</span>
                    </div>
                    <span className="font-semibold text-[#1E2A38]">Kaung Kaung</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center text-gray-500">
                      <Tag size={18} className="mr-3" />
                      <span className="text-sm">Location</span>
                    </div>
                    <span className="font-semibold text-[#1E2A38]">Mandalay, Myanmar</span>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
                      <Heart size={24} />
                      <span className="font-bold">{project.likes || 0}</span>
                    </button>
                    <button className="text-gray-500 hover:text-[#4DA6FF] transition-colors">
                      <Share2 size={24} />
                    </button>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <Link to="/contact">
                    <Button className="w-full" size="lg">
                      Inquire About This Design
                    </Button>
                  </Link>
                </div>
              </Card>

              <Card className="p-8 bg-gray-50 border-none" hover={false}>
                <h3 className="font-bold text-[#1E2A38] mb-4">Have questions?</h3>
                <p className="text-sm text-gray-500 mb-6">
                  Discuss this project directly with the architect.
                </p>
                <Link to="/login">
                  <Button variant="secondary" className="w-full">
                    Start Discussion
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

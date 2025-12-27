import { useState, useEffect } from 'react';
import { useGlobalPage } from '../contexts/PageContext';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { FileVideo, FolderPlus, LogOut, Home, Menu, X } from 'lucide-react';

const DashboardPage = () => {
  const [, navigate] = useGlobalPage();
  const { token, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await api.getProjects(token);
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [token]);

  const handleLogout = () => {
    logout();
    navigate('login');
  };

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gray-800 flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <FileVideo className="text-blue-500" size={32} />
            <h1 className="text-xl font-bold text-white">Clueso Lite</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4">
          <button
            onClick={() => navigate('dashboard')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 bg-blue-600 text-white"
          >
            <Home size={20} />
            <span>Dashboard</span>
          </button>
          
          <button
            onClick={() => navigate('create-project')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-gray-300 hover:bg-gray-700"
          >
            <FolderPlus size={20} />
            <span>New Project</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto p-8 lg:p-12">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
            <p className="text-gray-400">Manage your video analysis projects</p>
          </div>
          <button
            onClick={() => navigate('create-project')}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium"
          >
            <FolderPlus size={20} />
            New Project
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="text-gray-400 mt-4">Loading projects...</p>
          </div>
        ) : error ? (
          <div className="p-4 bg-red-500 bg-opacity-10 border border-red-500 rounded-lg text-red-500">
            {error}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 bg-gray-800 rounded-lg">
            <FileVideo className="mx-auto text-gray-600 mb-4" size={64} />
            <h3 className="text-xl text-gray-400 mb-2">No projects yet</h3>
            <p className="text-gray-500 mb-6">Create your first project to get started</p>
            <button
              onClick={() => navigate('create-project')}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium"
            >
              <FolderPlus size={20} />
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => navigate('project-detail', { projectId: project.id })}
                className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 cursor-pointer border border-gray-700 hover:border-blue-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <FileVideo className="text-blue-500" size={32} />
                  {project.video_url && (
                    <span className="text-xs bg-green-500 bg-opacity-20 text-green-500 px-2 py-1 rounded">
                      Processed
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{project.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                <p className="text-xs text-gray-500">
                  Created {new Date(project.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
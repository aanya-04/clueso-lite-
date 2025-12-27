import { useState, useEffect } from 'react';
import { useGlobalPage } from '../contexts/PageContext';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { Upload, Play, FileText, ListOrdered } from 'lucide-react';

const ProjectDetailPage = () => {
  const [, navigate, pageData] = useGlobalPage();
  const { token } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState('');

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await api.getProject(token, pageData.projectId);
        setProject(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (pageData.projectId) {
      fetchProject();
    }
  }, [token, pageData.projectId]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    }
  };

  const handleUpload = async () => {
    if (!videoFile) return;
    setUploading(true);
    setError('');
    
    try {
      const updated = await api.uploadVideo(token, pageData.projectId, videoFile);
      setProject(updated);
      setVideoFile(null);
      setVideoPreview('');
      
      // Poll for updates after 3 seconds
      setTimeout(async () => {
        const refreshed = await api.getProject(token, pageData.projectId);
        setProject(refreshed);
      }, 3500);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="text-gray-400 mt-4">Loading project...</p>
        </div>
      </div>
    );
  }

  if (error && !project) {
    return (
      <div className="min-h-screen bg-gray-900 p-8">
        <div className="p-4 bg-red-500 bg-opacity-10 border border-red-500 rounded-lg text-red-500">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate('dashboard')}
          className="text-blue-500 hover:text-blue-400 mb-4"
        >
          ← Back to Dashboard
        </button>
        
        <h1 className="text-3xl font-bold text-white mb-2">{project?.name}</h1>
        <p className="text-gray-400 mb-8">{project?.description}</p>

        {!project?.video_url ? (
          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Upload size={24} />
              Upload Video
            </h2>

            {error && (
              <div className="mb-4 p-3 bg-red-500 bg-opacity-10 border border-red-500 rounded text-red-500 text-sm">
                {error}
              </div>
            )}

            <div className="mb-6">
              <label className="block w-full">
                <div className="border-2 border-dashed border-gray-600 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer">
                  <Upload className="mx-auto text-gray-500 mb-4" size={48} />
                  <p className="text-gray-400 mb-2">Click to select video or drag and drop</p>
                  <p className="text-gray-500 text-sm">MP4, MOV, AVI up to 500MB</p>
                </div>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {videoPreview && (
              <div className="mb-6">
                <h3 className="text-white mb-3 font-medium">Preview</h3>
                <video
                  src={videoPreview}
                  controls
                  className="w-full max-w-2xl rounded-lg bg-black"
                />
                <p className="text-gray-400 mt-2">File: {videoFile?.name}</p>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={!videoFile || uploading}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {uploading ? 'Uploading...' : 'Upload Video'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-8">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Play size={24} />
                Video
              </h2>
              <video
                src={project.video_url}
                controls
                className="w-full max-w-3xl rounded-lg bg-black"
              />
            </div>

            {project.transcript && (
              <div className="bg-gray-800 rounded-lg p-8">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FileText size={24} />
                  Transcript
                </h2>
                <div className="bg-gray-900 rounded-lg p-6 text-gray-300 whitespace-pre-wrap max-h-96 overflow-y-auto">
                  {project.transcript}
                </div>
              </div>
            )}

            {project.summary && (
              <div className="bg-gray-800 rounded-lg p-8">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FileText size={24} />
                  Summary
                </h2>
                <div className="text-gray-300">
                  {project.summary}
                </div>
              </div>
            )}

            {project.steps && project.steps.length > 0 && (
              <div className="bg-gray-800 rounded-lg p-8">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <ListOrdered size={24} />
                  Steps
                </h2>
                <ol className="space-y-3">
                  {project.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                        {idx + 1}
                      </span>
                      <span className="text-gray-300 pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailPage;
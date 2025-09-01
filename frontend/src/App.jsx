import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'
import axios from 'axios'
import Profile from './components/Profile'
import Project from './components/Project'
import Work from './components/Work'
import SkillSearch from './components/SkillSearch'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(API_URL);
        setProfile(response.data);

        const projectsResponse = await axios.get(`${API_URL}/projects`);
        setProjects(projectsResponse.data);

        setLoading(false);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setProfile(null);
        } else {
          setError('Failed to fetch data.');
        }
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSkillSearch = async (skill) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/projects?skill=${skill}`);
      setProjects(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to find projects with that skill.');
      setProjects([]);
      setLoading(false);
    }
  };

  const handleSave = async (data) => {
    try {
      const projectsArray = data.projects.trim() ? data.projects.split(',').map(p => ({ title: p.trim() })) : [];
      const workArray = data.work.trim()
        ? data.work.split(',').map(w => {
            const [company, position, years] = w.split(':').map(part => part.trim());
            return { company, position, years };
          })
        : [];
      const formattedData = {
        ...data,
        skills: data.skills.split(',').map(s => s.trim()),
        projects: projectsArray,
        work: workArray,
        links: {
          github: data.github,
          linkedIn: data.linkedIn,
          portfolio: data.portfolio,
        },
      };
      await axios.post(API_URL, formattedData);
      const updatedProfile = await axios.get(API_URL);
      setProfile(updatedProfile.data);
      setProjects(updatedProfile.data.projects);
      setEditMode(false);
    } catch (err) {
      setError('Failed to save profile.');
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(API_URL);
      setProfile(null);
      setEditMode(false);
      setIsDeleteModalOpen(false);
    } catch (err) {
      setError('Failed to delete profile.');
    }
  };

  const handleEditClick = () => {
    setEditMode(true);
    reset({
      name: profile?.name || '',
      email: profile?.email || '',
      education: profile?.education || '',
      skills: profile?.skills?.join(', ') || '',
      projects: profile?.projects?.map(p => p.title).join(', ') || '',
      work: profile?.work?.map(w => `${w.company}:${w.position}:${w.years}`).join(', ') || '',
      github: profile?.links?.github || '',
      linkedIn: profile?.links?.linkedIn || '',
      portfolio: profile?.links?.portfolio || '',
    });
  };

  const handleCancelClick = () => {
    setEditMode(false);
  };

  const handleSaveProject = async (projectData, isNew) => {
    const updatedProjects = isNew
      ? [...profile.projects, projectData]
      : profile.projects.map(p => p._id === projectData._id ? projectData : p);
    const updatedProfile = { ...profile, projects: updatedProjects };
    await axios.post(API_URL, updatedProfile);
    setProfile(updatedProfile);
    setProjects(updatedProjects);
  };

  const handleDeleteProject = async (id) => {
    const updatedProjects = profile.projects.filter(p => p._id !== id);
    const updatedProfile = { ...profile, projects: updatedProjects };
    await axios.post(API_URL, updatedProfile);
    setProfile(updatedProfile);
    setProjects(updatedProjects);
  };

  const handleSaveWork = async (workData, isNew) => {
    const updatedWork = isNew
      ? [...profile.work, workData]
      : profile.work.map(w => w._id === workData._id ? workData : w);
    const updatedProfile = { ...profile, work: updatedWork };
    await axios.post(API_URL, updatedProfile);
    setProfile(updatedProfile);
  };

  const handleDeleteWork = async (id) => {
    const updatedWork = profile.work.filter(w => w._id !== id);
    const updatedProfile = { ...profile, work: updatedWork };
    await axios.post(API_URL, updatedProfile);
    setProfile(updatedProfile);
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <>
      <div className="container mx-auto p-4 bg-gray-100 min-h-screen font-sans">
            <h1 className="text-4xl font-bold text-center my-8 text-blue-800">My Profile Playground</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                    <Profile profile={profile} editMode={editMode} onEdit={handleEditClick} onSave={handleSave} onCancel={handleCancelClick} onDelete={() => setIsDeleteModalOpen(true)} register={register} errors={errors} handleSubmit={handleSubmit} />
                    <Work work={profile?.work || []} onSaveWork={handleSaveWork} onDeleteWork={handleDeleteWork} />
                    <Project projects={profile?.projects || []} onSaveProject={handleSaveProject} onDeleteProject={handleDeleteProject} />
                </div>
                <div className="md:w-1/2">
                    <SkillSearch onSearch={handleSkillSearch} projects={projects} />
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm mx-auto">
                        <h3 className="text-lg font-bold mb-4">Confirm Deletion</h3>
                        <p className="text-sm text-gray-700 mb-6">Are you sure you want to delete your profile? This action cannot be undone.</p>
                        <div className="flex justify-end gap-3">
                            <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
                            <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </>
  )
}

export default App

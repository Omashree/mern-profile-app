import { useState } from 'react'
import { useForm } from 'react-hook-form'

const Project = ({ projects, onSaveProject, onDeleteProject }) => {
    const [editProjectId, setEditProjectId] = useState(null);
    const [isAddingNew, setIsAddingNew] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [projectToDelete, setProjectToDelete] = useState(null);

    const startEdit = (project) => {
        setEditProjectId(project._id);
        setIsAddingNew(false);
        reset(project);
    };

    const startAddNew = () => {
        setIsAddingNew(true);
        setEditProjectId(null);
        reset({ title: '', description: '', links: '', skills: '' });
    };

    const handleSave = (data) => {
        const projectData = {
            ...data,
            links: data.links.split(',').map(s => s.trim()),
            skills: data.skills.split(',').map(s => s.trim()),
        };
        onSaveProject(projectData, isAddingNew);
        setEditProjectId(null);
        setIsAddingNew(false);
    };

    const openDeleteModal = (project) => {
        setProjectToDelete(project);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (projectToDelete) {
            onDeleteProject(projectToDelete._id);
            setIsDeleteModalOpen(false);
            setProjectToDelete(null);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-700">Projects</h2>
                <button onClick={startAddNew} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">Add New</button>
            </div>
            {isAddingNew && (
                <form onSubmit={handleSubmit(handleSave)} className="space-y-4 mb-4 p-4 border rounded-md bg-gray-50">
                    <h3 className="font-semibold text-lg">Add New Project</h3>
                    <div>
                        <label className="block text-gray-700">Title</label>
                        <input {...register("title", { required: "Title is required" })} className="w-full p-2 border rounded-md" />
                        {errors.title && <span className="text-red-500 text-sm">{errors.title.message}</span>}
                    </div>
                    <div>
                        <label className="block text-gray-700">Description</label>
                        <textarea {...register("description")} className="w-full p-2 border rounded-md"></textarea>
                    </div>
                    <div>
                        <label className="block text-gray-700">Skills (comma-separated)</label>
                        <input {...register("skills")} className="w-full p-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-gray-700">Links (comma-separated)</label>
                        <input {...register("links")} className="w-full p-2 border rounded-md" />
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                        <button type="button" onClick={() => setIsAddingNew(false)} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">Save Project</button>
                    </div>
                </form>
            )}
            {projects.length > 0 ? (
                <ul>
                    {projects.map((project, index) => (
                        <li key={project._id || index} className="mb-4 p-4 border rounded-md bg-gray-50">
                            {editProjectId === project._id ? (
                                <form onSubmit={handleSubmit(handleSave)} className="space-y-4">
                                    <h3 className="font-semibold text-lg">Edit Project</h3>
                                    <input type="hidden" {...register("_id")} />
                                    <div>
                                        <label className="block text-gray-700">Title</label>
                                        <input {...register("title")} className="w-full p-2 border rounded-md" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Description</label>
                                        <textarea {...register("description")} className="w-full p-2 border rounded-md"></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Skills (comma-separated)</label>
                                        <input {...register("skills", { value: project.skills.join(', ') })} className="w-full p-2 border rounded-md" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Links (comma-separated)</label>
                                        <input {...register("links", { value: project.links.join(', ') })} className="w-full p-2 border rounded-md" />
                                    </div>
                                    <div className="flex justify-end gap-3 mt-4">
                                        <button type="button" onClick={() => setEditProjectId(null)} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
                                        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">Save Changes</button>
                                    </div>
                                </form>
                            ) : (
                                <>
                                    <h4 className="font-semibold text-lg">{project.title}</h4>
                                    <p className="text-sm text-gray-600">{project.description}</p>
                                    <div className="flex gap-2 mt-2">
                                        <button onClick={() => startEdit(project)} className="bg-blue-500 text-white px-3 py-1 text-sm rounded-md hover:bg-blue-600">Edit</button>
                                        <button onClick={() => openDeleteModal(project)} className="bg-red-500 text-white px-3 py-1 text-sm rounded-md hover:bg-red-600">Delete</button>
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500">No projects found.</p>
            )}

            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm mx-auto">
                        <h3 className="text-lg font-bold mb-4">Confirm Deletion</h3>
                        <p className="text-sm text-gray-700 mb-6">Are you sure you want to delete this project?</p>
                        <div className="flex justify-end gap-3">
                            <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
                            <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Project
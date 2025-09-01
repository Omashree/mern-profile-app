import { useState } from 'react'
import { useForm } from 'react-hook-form'

const Work = ({ work, onSaveWork, onDeleteWork }) => {
    const [editWorkId, setEditWorkId] = useState(null);
    const [isAddingNew, setIsAddingNew] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [workToDelete, setWorkToDelete] = useState(null);

    const startEdit = (job) => {
        setEditWorkId(job._id);
        setIsAddingNew(false);
        reset(job);
    };

    const startAddNew = () => {
        setIsAddingNew(true);
        setEditWorkId(null);
        reset({ company: '', position: '', years: '' });
    };

    const handleSave = (data) => {
        const projectData = {
            ...data
        };
        onSaveWork(projectData, isAddingNew);
        setEditWorkId(null);
        setIsAddingNew(false);
    };

    const openDeleteModal = (job) => {
        setWorkToDelete(job);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (workToDelete) {
            onDeleteWork(workToDelete._id);
            setIsDeleteModalOpen(false);
            setWorkToDelete(null);
        }
    };

    return (
        <div className="bg-white p-6 mb-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-700">Work Experience</h2>
                <button onClick={startAddNew} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">Add New</button>
            </div>
            {isAddingNew && (
                <form onSubmit={handleSubmit(handleSave)} className="space-y-4 mb-4 p-4 border rounded-md bg-gray-50">
                    <h3 className="font-semibold text-lg">Add New Work Experience</h3>
                    <div>
                        <label className="block text-gray-700">Company</label>
                        <input {...register("company", { required: "Company is required" })} className="w-full p-2 border rounded-md" />
                        {errors.company && <span className="text-red-500 text-sm">{errors.company.message}</span>}
                    </div>
                    <div>
                        <label className="block text-gray-700">Position</label>
                        <input {...register("position")} className="w-full p-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-gray-700">Years</label>
                        <input {...register("years")} className="w-full p-2 border rounded-md" />
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                        <button type="button" onClick={() => setIsAddingNew(false)} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">Save Work</button>
                    </div>
                </form>
            )}
            {work.length > 0 ? (
                <div className="space-y-4">
                    {work.map((job, index) => (
                        <div key={job._id || index} className="p-4 border rounded-md bg-gray-50">
                            {editWorkId === job._id ? (
                                <form onSubmit={handleSubmit(handleSave)} className="space-y-4">
                                    <h3 className="font-semibold text-lg">Edit Work Experience</h3>
                                    <input type="hidden" {...register("_id")} />
                                    <div>
                                        <label className="block text-gray-700">Company</label>
                                        <input {...register("company")} className="w-full p-2 border rounded-md" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Position</label>
                                        <input {...register("position")} className="w-full p-2 border rounded-md" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Years</label>
                                        <input {...register("years")} className="w-full p-2 border rounded-md" />
                                    </div>
                                    <div className="flex justify-end gap-3 mt-4">
                                        <button type="button" onClick={() => setEditWorkId(null)} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
                                        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">Save Changes</button>
                                    </div>
                                </form>
                            ) : (
                                <>
                                    <h4 className="font-semibold text-lg">{job.position}</h4>
                                    <p className="text-gray-700">{job.company}</p>
                                    <p className="text-sm text-gray-500">{job.years}</p>
                                    <div className="flex gap-2 mt-2">
                                        <button onClick={() => startEdit(job)} className="bg-blue-500 text-white px-3 py-1 text-sm rounded-md hover:bg-blue-600">Edit</button>
                                        <button onClick={() => openDeleteModal(job)} className="bg-red-500 text-white px-3 py-1 text-sm rounded-md hover:bg-red-600">Delete</button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500">No work experience listed.</p>
            )}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm mx-auto">
                        <h3 className="text-lg font-bold mb-4">Confirm Deletion</h3>
                        <p className="text-sm text-gray-700 mb-6">Are you sure you want to delete this work experience?</p>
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

export default Work
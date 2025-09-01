const Profile = ({ profile, editMode, onEdit, onSave, onCancel, onDelete, register, errors, handleSubmit }) => {
    return (
        <div className="bg-white p-6 mb-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-700">{editMode ? 'Edit Profile' : 'Candidate Profile'}</h2>
                {!editMode && profile && (
                    <div className="flex gap-2">
                        <button onClick={onEdit} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Edit Profile</button>
                        <button onClick={onDelete} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600">Delete Profile</button>
                    </div>
                )}
            </div>

            {/* Edit Form */}
            {editMode ? (
                <form onSubmit={handleSubmit(onSave)} className="space-y-4">
                    <div>
                        <label className="block text-gray-700">Name</label>
                        <input {...register("name", { required: "Name is required" })} className="w-full p-2 border rounded-md" />
                        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                    </div>
                    <div>
                        <label className="block text-gray-700">Email</label>
                        <input type="email" {...register("email", { required: "Email is required" })} className="w-full p-2 border rounded-md" />
                        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                    </div>
                    <div>
                        <label className="block text-gray-700">Education</label>
                        <input {...register("education")} className="w-full p-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-gray-700">Skills (comma-separated)</label>
                        <input {...register("skills")} className="w-full p-2 border rounded-md" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-gray-700">GitHub Link</label>
                            <input {...register("github")} className="w-full p-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-gray-700">LinkedIn Link</label>
                            <input {...register("linkedIn")} className="w-full p-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-gray-700">Portfolio Link</label>
                            <input {...register("portfolio")} className="w-full p-2 border rounded-md" />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">Save Changes</button>
                    </div>
                </form>
            ) : (
                // View Mode
                profile ? (
                    <div className="space-y-4">
                        <p><strong>Name:</strong> {profile.name}</p>
                        <p><strong>Email:</strong> {profile.email}</p>
                        <p><strong>Education:</strong> {profile.education}</p>
    
                        <h3 className="text-xl font-medium mt-6 mb-2 text-gray-600">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {profile.skills.map((skill, index) => (
                                <span key={index} className="bg-blue-200 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded-full">{skill}</span>
                            ))}
                        </div>
    
                        <h3 className="text-xl font-medium mt-6 mb-2 text-gray-600">Links</h3>
                        {profile.links ? (
                            <div className="flex flex-wrap gap-4">
                                {profile.links.github && (
                                    <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GitHub</a>
                                )}
                                {profile.links.linkedIn && (
                                    <a href={profile.links.linkedIn} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LinkedIn</a>
                                )}
                                {profile.links.portfolio && (
                                    <a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Portfolio</a>
                                )}
                            </div>
                        ) : (
                            <p className="text-gray-500">No links available.</p>
                        )}
                    </div>
                ) : (
                    // Initial view when no profile exists
                    <div className="text-center">
                        <p className="text-gray-600 mb-4">No profile found. Create one to get started.</p>
                        <button onClick={onEdit} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">Create Profile</button>
                    </div>
                )
            )}
        </div>
    );
};

export default Profile;
import { useState } from 'react';

const SkillSearch = ({ onSearch, projects }) => {
    const [skill, setSkill] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(skill);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Search Projects by Skill</h2>
            <form onSubmit={handleSearch} className="mb-4 flex gap-2">
                <input
                    type="text"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    placeholder="e.g., Node.js"
                    className="flex-1 p-2 border border-gray-300 rounded-md"
                />
                <button type="submit" className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600">Search</button>
            </form>
            {projects.length > 0 ? (
                <div>
                    <h3 className="text-xl font-medium mb-2 text-gray-600">Projects</h3>
                    <ul>
                        {projects.map((project, index) => (
                            <li key={index} className="mb-4 p-4 border rounded-md bg-gray-50">
                                <h4 className="font-semibold text-lg">{project.title}</h4>
                                <p className="text-sm text-gray-600">{project.description}</p>
                                {project.skills && project.skills.length > 0 && (
                                <div className="mt-2">
                                    <span className="font-semibold">Skills:</span>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {project.skills.map((s, idx) => (
                                            <span key={idx} className="bg-gray-200 text-gray-800 text-xs px-2 py-0.5 rounded-full">{s}</span>
                                        ))}
                                    </div>
                                </div>
                                )}
                                {project.links && project.links.length > 0 && (
                                    <div className="mt-2">
                                        <strong>Links:</strong>
                                        <ul className="list-disc list-inside">
                                            {project.links.map((link, linkIndex) => (
                                                <li key={linkIndex}><a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{link}</a></li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p className="text-gray-500">No projects found.</p>
            )}
        </div>
    );
};

export default SkillSearch;
import React from "react";

const SelectProject = ({
  setShowBugs,
  selectedProject,
  setSelectedProject,
  projects,
  userType,
  setShowCreateForm
}) => {
  const handleProjectChange = (projectId) => {
    setSelectedProject(projectId);
    setShowCreateForm(false); 
  };
  
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-yellow-400">Bug Management</h2>
      </div>

      <div className="mb-6">
        <label className="block text-sm mb-1">Select Project</label>
        <select
          value={selectedProject}
          onChange={(e) => handleProjectChange(e.target.value)}
          className="w-full p-2 bg-gray-800 border border-gray-600 rounded"
        >
          <option value="">-- Select a Project --</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
    </>
  );
};

export default SelectProject;

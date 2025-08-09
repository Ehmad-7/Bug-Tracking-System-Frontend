import React from "react";

const ProjectForm = ({
  showProjectForm,
  newProject,
  setNewProject,
  managers,
  searchQA,
  setSearchQA,
  filteredQAs,
  toggleSelectAll,
  toggleTeamMember,
  searchDev,
  setSearchDev,
  filteredDevs,
  handleProjectSubmit,
  editingProjectId,
  currentUserType,
  currentUserId,
  currentUserName,
  setEditingProjectId,
  setShowProjectForm, 
}) => {
  if (!showProjectForm) return null;

  const initialProjectState = {
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    manager: "",
    teamMembers: [],
  };

  const handleCancelEdit = () => {
    setEditingProjectId(null);       
    setNewProject(initialProjectState); 
    setShowProjectForm(false);      
  };
  
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
      <div className="bg-[#1E1E2F] max-w-3xl w-full p-6 rounded-2xl border border-[#2D2D3A] shadow-2xl text-white relative overflow-y-auto max-h-[90vh]">
        <h2 className="text-2xl font-bold text-center text-yellow-400 mb-4">
          {editingProjectId ? "Edit Project" : "Create Project"}
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Project Name"
            value={newProject.name}
            onChange={(e) =>
              setNewProject({ ...newProject, name: e.target.value })
            }
            className="w-full px-3 py-2 rounded bg-[#2D2D3A] text-white border border-gray-600 focus:outline-none focus:ring focus:ring-yellow-500"
          />

          <textarea
            placeholder="Description"
            value={newProject.description}
            onChange={(e) =>
              setNewProject({ ...newProject, description: e.target.value })
            }
            className="w-full px-3 py-2 rounded bg-[#2D2D3A] text-white border border-gray-600 focus:outline-none focus:ring focus:ring-yellow-500"
          ></textarea>

          <div className="flex space-x-4">
            <input
              type="date"
              value={newProject.startDate}
              onChange={(e) =>
                setNewProject({ ...newProject, startDate: e.target.value })
              }
              className="w-1/2 px-3 py-2 rounded bg-[#2D2D3A] text-white border border-gray-600"
            />
            <input
              type="date"
              value={newProject.endDate}
              onChange={(e) =>
                setNewProject({ ...newProject, endDate: e.target.value })
              }
              className="w-1/2 px-3 py-2 rounded bg-[#2D2D3A] text-white border border-gray-600"
            />
          </div>

          {currentUserType === "superadmin" ? (
            <select
              value={newProject.manager}
              onChange={(e) =>
                setNewProject({ ...newProject, manager: e.target.value })
              }
              className="w-full px-3 py-2 rounded bg-[#2D2D3A] text-white border border-gray-600"
            >
              <option value="">Select Manager</option>
              {managers.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={currentUserName}
              disabled
              className="w-full px-3 py-2 rounded bg-[#2D2D3A] text-white border border-gray-600"
            />
          )}

          {/* QA Section */}
          <details className="bg-[#2D2D3A] p-4 rounded-md">
            <summary className="cursor-pointer font-semibold text-red-400">
              Assign QAs
            </summary>
            <input
              type="text"
              placeholder="Search QA..."
              className="w-full mt-2 mb-2 p-2 rounded bg-[#1E1E2F] text-white border border-gray-600"
              value={searchQA}
              onChange={(e) => setSearchQA(e.target.value)}
            />
            <div className="mb-2 text-sm">
              <label>
                <input
                  type="checkbox"
                  checked={
                    filteredQAs.length > 0 &&
                    filteredQAs.every((qa) =>
                      newProject.teamMembers.includes(qa._id)
                    )
                  }
                  onChange={() => toggleSelectAll("qa")}
                />{" "}
                Select All QAs
              </label>
            </div>
            {filteredQAs.map((qa) => (
              <div key={qa._id} className="flex items-center space-x-2 mb-1">
                <input
                  type="checkbox"
                  checked={newProject.teamMembers.includes(qa._id)}
                  onChange={() => toggleTeamMember(qa._id)}
                />
                <label>{qa.name}</label>
              </div>
            ))}
          </details>

          {/* Dev Section */}
          <details className="bg-[#2D2D3A] p-4 rounded-md">
            <summary className="cursor-pointer font-semibold text-indigo-400">
              Assign Developers
            </summary>
            <input
              type="text"
              placeholder="Search Developer..."
              className="w-full mt-2 mb-2 p-2 rounded bg-[#1E1E2F] text-white border border-gray-600"
              value={searchDev}
              onChange={(e) => setSearchDev(e.target.value)}
            />
            <div className="mb-2 text-sm">
              <label>
                <input
                  type="checkbox"
                  checked={
                    filteredDevs.length > 0 &&
                    filteredDevs.every((dev) =>
                      newProject.teamMembers.includes(dev._id)
                    )
                  }
                  onChange={() => toggleSelectAll("developer")}
                />{" "}
                Select All Developers
              </label>
            </div>
            {filteredDevs.map((dev) => (
              <div key={dev._id} className="flex items-center space-x-2 mb-1">
                <input
                  type="checkbox"
                  checked={newProject.teamMembers.includes(dev._id)}
                  onChange={() => toggleTeamMember(dev._id)}
                />
                <label>{dev.name}</label>
              </div>
            ))}
          </details>

          <div className="flex justify-end space-x-4 mt-6">
            <button
              onClick={() => {setShowProjectForm(false);
                handleCancelEdit();
              }}
              className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleProjectSubmit}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md"
            >
              {editingProjectId ? "Update Project" : "Create Project"}
            </button>
          </div>
        </div>
    </div>
      </div>
  )
};

export default ProjectForm;

import React from "react";

const ProjectsList = ({
  projects,
  setEditingProjectId,
  setNewProject,
  setShowProjectForm,
  handleProjectDelete,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((project) => {
          const qaMembers = project.teamMembers.filter(
            (u) => u.userType === "qa"
          );
          const devMembers = project.teamMembers.filter(
            (u) => u.userType === "developer"
          );

          return (
            <div
              key={project._id}
              className="bg-[#1E1E2F] border border-[#2D2D3A] rounded-xl p-4 shadow-md"
            >
              <h3 className="text-xl font-bold text-indigo-400">
                {project.name}
              </h3>
              <p className="text-sm text-gray-300 mb-2">
                {project.description}
              </p>
              <p className="text-sm text-green-400">
                Start: {new Date(project.startDate).toLocaleDateString()} <br />
                End: {new Date(project.endDate).toLocaleDateString()}
              </p>
              <p className="text-sm text-blue-300 mt-2">
                <span className="font-semibold">Manager:</span>{" "}
                {project.manager?.name || "N/A"}
              </p>
              <p className="text-sm text-pink-300">
                <span className="font-semibold">QAs:</span>{" "}
                {qaMembers.map((u) => u.name).join(", ") || "None"}
              </p>
              <p className="text-sm text-orange-300">
                <span className="font-semibold">Developers:</span>{" "}
                {devMembers.map((u) => u.name).join(", ") || "None"}
              </p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => {
                    setEditingProjectId(project._id);
                    setNewProject({
                      name: project.name,
                      description: project.description,
                      startDate: project.startDate?.slice(0, 10),
                      endDate: project.endDate?.slice(0, 10),
                      manager: project.manager?._id || "",
                      teamMembers: project.teamMembers?.map((m) => m._id) || [],
                    });
                    setShowProjectForm(true);
                  }}
                  className="bg-yellow-600 px-3 py-1 rounded-md text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleProjectDelete(project._id)}
                  className="bg-red-600 px-3 py-1 rounded-md"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ProjectsList;

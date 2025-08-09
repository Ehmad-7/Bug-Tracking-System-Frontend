import React from "react";
import ProjectForm from "./ProjectForm";
import ProjectsList from "./ProjectsList";

const ProjectSection = ({
  showProjects,
  setShowProjects,
  showProjectForm,
  setShowProjectForm,
  projects,
  newProject,
  setNewProject,
  managers,
  filteredQAs,
  filteredDevs,
  searchQA,
  searchDev,
  setSearchQA,
  setSearchDev,
  toggleSelectAll,
  toggleTeamMember,
  handleProjectSubmit,
  editingProjectId,
  setEditingProjectId,
  handleProjectDelete,
  userType,
  users,
}) => {
  return (
    <>
      {showProjects && (
        <div className="px-6 pt-6 max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-yellow-400">Projects</h2>
            <div className="space-x-2">
              <button
                onClick={() => setShowProjectForm(!showProjectForm)}
                className="bg-green-600 px-4 py-2 rounded-md"
              >
                {showProjectForm ? "Close Form" : "Create Project"}
              </button>
            </div>
          </div>

          <ProjectForm
            showProjectForm={showProjectForm}
            newProject={newProject}
            setNewProject={setNewProject}
            managers={managers}
            searchQA={searchQA}
            setSearchQA={setSearchQA}
            filteredQAs={filteredQAs}
            toggleSelectAll={toggleSelectAll}
            toggleTeamMember={toggleTeamMember}
            searchDev={searchDev}
            setSearchDev={setSearchDev}
            filteredDevs={filteredDevs}
            handleProjectSubmit={handleProjectSubmit}
            editingProjectId={editingProjectId}
            currentUserType={userType}
            currentUserId={localStorage.getItem("userId")}
            setShowProjectForm={setShowProjectForm}
            setEditingProjectId={setEditingProjectId}
            currentUserName={
              users.find((u) => u._id === localStorage.getItem("userId"))
                ?.name || ""
            }
          />

          <ProjectsList
            projects={projects}
            setEditingProjectId={setEditingProjectId}
            setNewProject={setNewProject}
            setShowProjectForm={setShowProjectForm}
            handleProjectDelete={handleProjectDelete}
          />
        </div>
      )}
    </>
  );
};

export default ProjectSection;

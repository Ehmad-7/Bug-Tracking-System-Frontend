import React, { useState, useEffect,useCallback } from "react";
import { toast } from "react-toastify";
import SelectProject from "./SelectProject";
import BugForm from "./BugForm";
import BugCard from "./BugCard";
import {
  getProjects,
  getBugsByProjectId,
  getProjectTeam,
  createBug,
  updateBug,
  deleteBug
} from "../service/Index";

const BugSection = ({ setShowBugs }) => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [bugs, setBugs] = useState([]);
  const [qas, setQAs] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [showQAs, setShowQAs] = useState(false);
  const [showDevs, setShowDevs] = useState(false);
  const [editingBugId, setEditingBugId] = useState(null);
  const [editedBug, setEditedBug] = useState({});
  const [projectTeam, setProjectTeam] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(true);
  const [qaSearch, setQaSearch] = useState("");
  const [devSearch, setDevSearch] = useState("");

  const [newBug, setNewBug] = useState({
    title: "",
    description: "",
    deadline: "",
    type: "bug",
    status: "new",
    assignedTo: [],
    screenshot: null,
  });

  const userType = localStorage.getItem("userType");

  const fetchProjects = useCallback(async () => {
    try {
      const res = await getProjects();
      let fetchedProjects = res.data;
      const userId = localStorage.getItem("userId");
  
      if (userType === "qa" || userType === "developer") {
        fetchedProjects = fetchedProjects.filter((project) =>
          project.teamMembers?.some((member) => member._id === userId)
        );
      }
  
      setProjects(fetchedProjects);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  }, [userType]);
  

  const fetchBugs = useCallback(async () => {
    try {
      const res = await getBugsByProjectId(selectedProject);
      const allBugs = res.data;
      const userId = localStorage.getItem("userId");
  
      if (userType === "developer") {
        const assignedBugs = allBugs.filter((bug) =>
          bug.assignedTo.some((user) => user._id === userId)
        );
        setBugs(assignedBugs);
      } else {
        setBugs(allBugs);
      }
    } catch (err) {
      console.error("Error fetching bugs:", err);
    }
  }, [selectedProject, userType]);
  

  const fetchProjectTeam = useCallback(async () => {
    try {
      const res = await getProjectTeam(selectedProject);
      const team = [
        ...(res.data.QAs || []),
        ...(res.data.developers || []),
        res.data.manager,
      ].filter(Boolean);
  
      setProjectTeam(team);
      setQAs(res.data.QAs || []);
      setDevelopers(res.data.developers || []);
    } catch (err) {
      console.error("Error fetching team:", err);
    }
  }, [selectedProject]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);
  
  useEffect(() => {
    if (selectedProject) {
      fetchBugs();
      fetchProjectTeam();
      setShowCreateForm(false);
    }
  }, [selectedProject, fetchBugs, fetchProjectTeam]);
  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBug((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setNewBug((prev) => ({ ...prev, screenshot: e.target.files[0] }));
  };

  const toggleUserAssignment = (id) => {
    setNewBug((prev) => {
      const updated = prev.assignedTo.includes(id)
        ? prev.assignedTo.filter((uid) => uid !== id)
        : [...prev.assignedTo, id];
      return { ...prev, assignedTo: updated };
    });
  };

  const handleCreateBug = async (e) => {
    e.preventDefault();
    try {
      const createdBy = localStorage.getItem("userId");
      const formData = new FormData();
      formData.append("title", newBug.title);
      formData.append("description", newBug.description);
      formData.append("deadline", newBug.deadline);
      formData.append("type", newBug.type);
      formData.append("status", newBug.status);
      formData.append("project", selectedProject);
      formData.append("createdBy", createdBy);

      newBug.assignedTo.forEach((id) => formData.append("assignedTo", id));
      if (newBug.screenshot) formData.append("screenshot", newBug.screenshot);

      await createBug(formData);

      toast.success("Bug created", {
        autoClose: 2000,
      });
      setNewBug({
        title: "",
        description: "",
        deadline: "",
        type: "bug",
        status: "new",
        assignedTo: [],
        screenshot: null,
      });

      fetchBugs();
      setShowCreateForm(false);
    } catch (error) {
      console.error("Error creating bug:", error);
      toast.error("Bug creation failed", {
        autoClose: 2000,
      });
    }
  };

  const handleEditClick = (bug) => {
    setEditingBugId(bug._id);
    setEditedBug({
      title: bug.title,
      description: bug.description,
      deadline: bug.deadline?.slice(0, 10) || "",
      type: bug.type,
      status: bug.status,
      assignedTo: bug.assignedTo || [],
    });
  };

  const handleUpdateBug = async (bugId) => {
    try {
      await updateBug(bugId, { ...editedBug, project: selectedProject });   
      toast.success("Bug updated successfully", {
        autoClose: 2000,
      });
      setEditingBugId(null);
      fetchBugs();
    } catch (err) {
      console.error("Error updating bug:", err);
      toast.error("Update failed", {
        autoClose: 2000,
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingBugId(null);
    setEditedBug({});
  };

  useEffect(() => {
    setProjectTeam([...qas, ...developers]);
  }, [qas, developers]);

  const handleDelete = async (bugId) => {
    if (userType === "developer") {
      toast.error("Developers cannot delete bugs", {
        autoClose: 2000,
      });
      return;
    }
    try {
      await deleteBug(bugId);
      setBugs((prev) => prev.filter((bug) => bug._id !== bugId));
    } catch (err) {
      console.error("Error deleting bug:", err);
    }
  };

  useEffect(() => {
    if (selectedProject) {
      fetchBugs();
      fetchProjectTeam();
      setShowCreateForm(false);
    }
  }, [selectedProject,fetchBugs,fetchProjectTeam]);

  return (
    <div className="p-6 text-white max-w-7xl mx-auto">
      <SelectProject
        setShowBugs={setShowBugs}
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
        projects={projects}
        userType={userType}
        setShowCreateForm={setShowCreateForm}
      />

      {selectedProject && (
        <>
          {userType !== "developer" && (
            <BugForm
              showCreateForm={showCreateForm}
              setShowCreateForm={setShowCreateForm}
              handleCreateBug={handleCreateBug}
              newBug={newBug}
              handleInputChange={handleInputChange}
              setShowQAs={setShowQAs}
              showQAs={showQAs}
              qaSearch={qaSearch}
              setQaSearch={setQaSearch}
              toggleUserAssignment={toggleUserAssignment}
              setShowDevs={setShowDevs}
              showDevs={showDevs}
              devSearch={devSearch}
              setDevSearch={setDevSearch}
              qas={qas}
              developers={developers}
              handleFileChange={handleFileChange}
              onSuccess={() => setShowCreateForm(false)}
            />
          )}

          <BugCard
            bugs={bugs}
            editingBugId={editingBugId}
            editedBug={editedBug}
            setEditedBug={setEditedBug}
            projectTeam={projectTeam}
            handleUpdateBug={handleUpdateBug}
            handleCancelEdit={handleCancelEdit}
            handleEditClick={handleEditClick}
            handleDelete={handleDelete}
            userType={userType}
          />
        </>
      )}
    </div>
  );
};

export default BugSection;

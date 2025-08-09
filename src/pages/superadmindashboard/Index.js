import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "@/shared/components/Navbar";
import UserSection from "@/features/superadmin/components/UserSection";
import ProjectSection from "@/features/superadmin/components/ProjectSection";
import BugSection from "@/features/superadmin/components/BugSection";
import {
  getUsers,
  deleteUser,
  updateUser,
} from "@/features/auth/service/Index";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "@/features/superadmin/service/Index";
import Footer from "@/shared/components/Footer";

const SuperadminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [showUsers, setShowUsers] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showBugs, setShowBugs] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    manager: "",
    teamMembers: [],
  });
  const [searchQA, setSearchQA] = useState("");
  const [searchDev, setSearchDev] = useState("");
  const [editingProjectId, setEditingProjectId] = useState(null);

  const navigate = useNavigate();

  const userType = localStorage.getItem("userType");

  const fetchUsers = useCallback(async () => {
    if (userType === "qa" || userType === "developer") return;

    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch {
      toast.error("Failed to fetch users", { autoClose: 2000 });
    }
  }, [userType]);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await getProjects();
      let fetchedProjects = res.data;

      if (userType === "manager") {
        const managerId = localStorage.getItem("userId");
        fetchedProjects = fetchedProjects.filter(
          (project) =>
            project.manager?._id === managerId || project.manager === managerId
        );
      }

      setProjects(fetchedProjects);
    } catch (err) {
      toast.error("Failed to fetch projects", {
        autoClose: 2000,
      });
    }
  }, [userType]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      toast.success("User deleted", {
        autoClose: 2000,
      });
      fetchUsers();
    } catch (err) {
      toast.error("Delete failed", {
        autoClose: 2000,
      });
    }
  };

  const handleEditClick = (user) => {
    setEditingUserId(user._id);
    setEditedData({
      name: user.name,
      email: user.email,
      userType: user.userType,
    });
  };

  const handleEditChange = (field, value) => {
    setEditedData((prev) => ({ ...prev, [field]: value }));
  };

  const handleEditSave = async (id) => {
    try {
      await updateUser(id, editedData);
      toast.success("User updated", {
        autoClose: 2000,
      });
      setEditingUserId(null);
      fetchUsers();
    } catch (err) {
      toast.error("Update failed", {
        autoClose: 2000,
      });
    }
  };

  const handleProjectSubmit = async () => {
    try {
      const managerId =
        userType === "manager"
          ? localStorage.getItem("userId")
          : newProject.manager;

      if (userType === "superadmin" && !managerId) {
        toast.error("Please select a manager", {
          autoClose: 2000,
        });
        return;
      }

      const payload = {
        ...newProject,
        manager: managerId,
      };

      if (editingProjectId) {
        await updateProject(editingProjectId, payload);
        toast.success("Project updated", {
          autoClose: 2000,
        });
      } else {
        await createProject(payload);
        toast.success("Project created", {
          autoClose: 2000,
        });
      }

      setNewProject({
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        manager: "",
        teamMembers: [],
      });
      setEditingProjectId(null);
      setShowProjectForm(false);
      fetchProjects();
    } catch (err) {
      console.error(
        "Error submitting project:",
        err.response?.data || err.message
      );
      toast.error("Failed to submit project", {
        autoClose: 2000,
      });
    }
  };

  const handleProjectDelete = async (id) => {
    try {
      await deleteProject(id);
      toast.success("Project deleted", {
        autoClose: 2000,
      });
      fetchProjects();
    } catch (err) {
      toast.error("Failed to delete project", {
        autoClose: 2000,
      });
    }
  };

  const toggleTeamMember = (id) => {
    setNewProject((prev) => {
      const exists = prev.teamMembers.includes(id);
      const updated = exists
        ? prev.teamMembers.filter((memberId) => memberId !== id)
        : [...prev.teamMembers, id];
      return { ...prev, teamMembers: updated };
    });
  };

  const managers = (users || []).filter((u) => u.userType === "manager");
  const qas = (users || []).filter((u) => u.userType === "qa");
  const devs = (users || []).filter((u) => u.userType === "developer");

  const filteredQAs = qas.filter((qa) =>
    qa.name.toLowerCase().includes(searchQA.toLowerCase())
  );
  const filteredDevs = devs.filter((dev) =>
    dev.name.toLowerCase().includes(searchDev.toLowerCase())
  );

  const toggleSelectAll = (role) => {
    const target = role === "qa" ? filteredQAs : filteredDevs;
    const allSelected = target.every((u) =>
      newProject.teamMembers.includes(u._id)
    );
    const updatedTeam = allSelected
      ? newProject.teamMembers.filter(
          (id) => !target.map((u) => u._id).includes(id)
        )
      : Array.from(
          new Set([...newProject.teamMembers, ...target.map((u) => u._id)])
        );
    setNewProject({ ...newProject, teamMembers: updatedTeam });
  };

  useEffect(() => {
    const init = async () => {
      await fetchUsers();

      if (userType !== "qa" && userType !== "developer") {
        await fetchProjects();
      }
    };

    init();
  }, [userType, fetchUsers, fetchProjects]);

  useEffect(() => {
    if (userType === "qa") {
      setShowUsers(false);
      setShowProjects(false);
      setShowBugs(true);
    } else if (userType === "developer") {
      setShowBugs(true);
      setShowUsers(false);
      setShowProjects(false);
    } else if (userType === "superadmin") {
      setShowUsers(true);
      setShowProjects(false);
      setShowBugs(false);
    } else if (userType === "manager") {
      setShowUsers(true);
      setShowProjects(false);
      setShowBugs(false);
    }
  }, [userType]);

  return (
    <>
      <div className="min-h-screen flex flex-col bg-[#0D1117] text-white">
        <Navbar
          mainHeading={
            userType === "manager"
              ? "Manager Dashboard"
              : userType === "qa"
              ? "QA Dashboard"
              : userType === "developer"
              ? "Developer Dashboard"
              : "Super Admin Dashboard"
          }
          handleLogout={handleLogout}
          userType={userType}
          setShowUsers={setShowUsers}
          setShowProjects={setShowProjects}
          setShowBugs={setShowBugs}
        />

        <div className="flex-grow">
          {/* Users Section */}
          <UserSection
            showUsers={showUsers}
            setShowUsers={setShowUsers}
            users={users}
            editingUserId={editingUserId}
            editedData={editedData}
            handleEditChange={handleEditChange}
            handleEditSave={handleEditSave}
            setEditingUserId={setEditingUserId}
            handleEditClick={handleEditClick}
            handleDelete={handleDelete}
          />

          {/* Projects Section */}
          <ProjectSection
            showProjects={showProjects}
            setShowProjects={setShowProjects}
            showProjectForm={showProjectForm}
            setShowProjectForm={setShowProjectForm}
            projects={projects}
            newProject={newProject}
            setNewProject={setNewProject}
            managers={managers}
            filteredQAs={filteredQAs}
            filteredDevs={filteredDevs}
            searchQA={searchQA}
            searchDev={searchDev}
            setSearchQA={setSearchQA}
            setSearchDev={setSearchDev}
            toggleSelectAll={toggleSelectAll}
            toggleTeamMember={toggleTeamMember}
            handleProjectSubmit={handleProjectSubmit}
            editingProjectId={editingProjectId}
            setEditingProjectId={setEditingProjectId}
            handleProjectDelete={handleProjectDelete}
            userType={userType}
            users={users}
          />

          {showBugs && <BugSection setShowBugs={setShowBugs} />}
        </div>

        <Footer />
      </div>
    </>
  );
};

export default SuperadminDashboard;

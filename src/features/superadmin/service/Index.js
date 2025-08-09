import axiosInstance from "@/api/axiosInstance";

// PROJECTS
export const getProjects =  () => {
  return axiosInstance.get("/projects");
};

export const createProject = (payload) => {
  return axiosInstance.post("/projects", payload);
};

export const updateProject = async (id, payload) => {
  const res = await axiosInstance.put(`/projects/${id}`, payload);
  return res.data;
};

export const deleteProject = async (id) => {
  const res = await axiosInstance.delete(`/projects/${id}`);
  return res.data;
};

// BUGS

export const getBugsByProjectId = (selectedProject) => {
  return axiosInstance.get(`/bugs/${selectedProject}`);
};

export const createBug = async (formData) => {
  const res = await axiosInstance.post("/bugs", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const updateBug = async (bugId, formData) => {
  return await axiosInstance.put(`/bugs/${bugId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};


export const deleteBug = async (bugId) => {
  const res = await axiosInstance.delete(`/bugs/${bugId}`);
  return res.data;
};

// team

export const getProjectTeam = (selectedProject) => {
  return axiosInstance.get(
    `/assignUser/project/${selectedProject}`);
  
};
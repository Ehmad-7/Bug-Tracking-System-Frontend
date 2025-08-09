# 🐞 Bug Tracking System - Frontend

This is the **frontend** for the in-house Bug Tracking System, built with the **MERN stack**.  
It provides role-based dashboards for Superadmin, Manager, QA, and Developer.

---

## 🚀 Features

- **Role-based Dashboards**
  - Superadmin: Full control over users, projects, and bugs.
  - Manager: Manage users they created and assigned projects.
  - QA: Report and track bugs.
  - Developer: View and manage bugs assigned to them.
- **User Management**: Create, edit, and delete users.
- **Project Management**: Create, edit, delete projects; assign managers, QAs, and developers.
- **Bug Management**: Create, edit, assign, and track bugs; file uploads supported.
- **Responsive UI**: Built with Tailwind CSS and Framer Motion animations.
- **JWT Authentication**: Role-specific access control.

---

## 🛠 Tech Stack

- **React.js** (UI)
- **Axios** (API calls)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **React Router** (Navigation)

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/bug-tracking-frontend.git
cd bug-tracking-frontend

# Install dependencies
npm install

# Start development server
npm start

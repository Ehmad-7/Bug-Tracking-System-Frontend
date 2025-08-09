import React, { useState } from "react";

const UserSection = ({
  showUsers,
  users,
  editingUserId,
  editedData,
  handleEditChange,
  handleEditSave,
  setEditingUserId,
  handleEditClick,
  handleDelete,
}) => {
  const [showModal, setShowModal] = useState(false);

  const closeModal = () => {
    setShowModal(false);
    setEditingUserId(null);
  };

  return (
    <>
      {showUsers && (
        <div className="px-6 pt-6 max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-red-400">Users</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {users.map((user) => (
              <div
                key={user._id}
                className="bg-[#1E1E2F] border border-[#2D2D3A] rounded-xl p-4 shadow-md"
              >
                <h3 className="text-xl font-semibold text-indigo-400">
                  {user.name}
                </h3>
                <p className="text-sm text-gray-300">{user.email}</p>
                <p className="capitalize text-sm text-gray-400">
                  {user.userType}
                </p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => {
                      handleEditClick(user);
                      setShowModal(true);
                    }}
                    className="bg-blue-600 px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="bg-red-600 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Popup Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#1E1E2F] border border-[#2D2D3A] p-6 rounded-xl w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold text-white mb-4">Edit User</h2>

            <div className="space-y-3">
              <input
                type="text"
                value={editedData.name}
                onChange={(e) => handleEditChange("name", e.target.value)}
                className="w-full bg-[#2D2D3A] p-2 rounded text-white border border-gray-600"
              />
              <input
                type="email"
                value={editedData.email}
                onChange={(e) => handleEditChange("email", e.target.value)}
                className="w-full bg-[#2D2D3A] p-2 rounded text-white border border-gray-600"
              />
              <select
                value={editedData.userType}
                onChange={(e) => handleEditChange("userType", e.target.value)}
                className="w-full bg-[#2D2D3A] p-2 rounded text-white border border-gray-600"
              >
                {localStorage.getItem("userType") !== "manager" && (
                  <option value="manager">Manager</option>
                )}
                <option value="qa">QA</option>
                <option value="developer">Developer</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => {
                  handleEditSave(editingUserId);
                  setShowModal(false);
                }}
                className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 text-white"
              >
                Save
              </button>
              <button
                onClick={closeModal}
                className="bg-gray-600 px-4 py-2 rounded hover:bg-gray-700 text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserSection;

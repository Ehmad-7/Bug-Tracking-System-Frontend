import React from "react";

const BugCard = ({
  bugs,
  editingBugId,
  editedBug,
  setEditedBug,
  projectTeam,
  handleUpdateBug,
  handleCancelEdit,
  handleEditClick,
  handleDelete,
  userType,
}) => {
  return (
    <>
      {/* Bug Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {bugs.map((bug) => (
          <div
            key={bug._id}
            className="bg-[#2B2B3C] p-4 rounded shadow border border-[#3D3D4D]"
          >
            <div className="mb-2">
              <h4 className="text-lg font-bold text-red-300 break-words">
                {bug.title}
              </h4>
              <div className="flex flex-wrap justify-end gap-2 mt-2">
                <button
                  className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded text-sm"
                  onClick={() => handleEditClick(bug)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
                  onClick={() => handleDelete(bug._id)}
                >
                  Delete
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-300 break-words line-clamp-3">
              {bug.description}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Status: <span className="text-white">{bug.status}</span> | Type:{" "}
              <span className="text-white">{bug.type}</span>
            </p>
            {bug.deadline && (
              <p className="text-sm text-gray-500">
                Deadline: {new Date(bug.deadline).toLocaleDateString()}
              </p>
            )}
            {bug.assignedTo && bug.assignedTo.length > 0 && (
              <div className="mt-2">
                <p className="text-sm font-semibold text-gray-300">
                  Assigned To:
                </p>
                <ul className="ml-2 list-disc text-sm text-gray-400">
                  {bug.assignedTo.map((user) => (
                    <li key={user._id}>
                      {user.name} ({user.userType})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 🧩 Edit Bug Modal */}
      {editingBugId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-[#1E1E2F] w-full max-w-md p-6 rounded-lg border border-[#333] relative">
            <button
              onClick={handleCancelEdit}
              className="absolute top-2 right-3 text-gray-300 hover:text-red-500 text-xl"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-4 text-yellow-400">
              Edit Bug
            </h2>

            {userType !== "developer" && (
              <input
                type="text"
                value={editedBug.title}
                onChange={(e) =>
                  setEditedBug({ ...editedBug, title: e.target.value })
                }
                className="w-full mb-2 p-2 bg-gray-800 text-white border border-gray-600 rounded"
                placeholder="Title"
              />
            )}

            {userType !== "developer" && (
              <textarea
                value={editedBug.description}
                onChange={(e) =>
                  setEditedBug({ ...editedBug, description: e.target.value })
                }
                className="w-full mb-2 p-2 bg-gray-800 text-white border border-gray-600 rounded"
                placeholder="Description"
              />
            )}

            {userType !== "developer" && (
              <input
                type="date"
                value={editedBug.deadline}
                onChange={(e) =>
                  setEditedBug({ ...editedBug, deadline: e.target.value })
                }
                className="w-full mb-2 p-2 bg-gray-800 text-white border border-gray-600 rounded"
              />
            )}

            <div className="flex gap-2 mb-2">
              {userType !== "developer" && (
                <select
                  value={editedBug.type}
                  onChange={(e) =>
                    setEditedBug({ ...editedBug, type: e.target.value })
                  }
                  className="p-2 bg-gray-800 text-white border border-gray-600 rounded w-1/2"
                >
                  <option value="bug">Bug</option>
                  <option value="feature">Feature</option>
                </select>
              )}

              <select
                value={editedBug.status}
                onChange={(e) =>
                  setEditedBug({ ...editedBug, status: e.target.value })
                }
                className={`p-2 bg-gray-800 text-white border border-gray-600 rounded ${
                  userType === "developer" ? "w-full" : "w-1/2"
                }`}
              >
                <option value="new">New</option>
                <option value="started">Started</option>
                <option value="resolved">Resolved</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* Assign Users */}
            {userType !== "developer" && (
              <div className="mb-3">
                <label className="text-sm">Assign Users</label>
                <div className="max-h-32 overflow-y-auto bg-gray-800 p-2 rounded border border-gray-600">
                  {projectTeam.map((user) => (
                    <div
                      key={user._id}
                      className="flex items-center gap-2 mb-1"
                    >
                      <input
                        type="checkbox"
                        value={user._id}
                        checked={editedBug.assignedTo.some(
                          (u) => (u._id || u) === user._id
                        )}
                        onChange={(e) => {
                          const userId = user._id;
                          const updatedAssigned = e.target.checked
                            ? [
                                ...editedBug.assignedTo.map((u) => u._id || u),
                                userId,
                              ]
                            : editedBug.assignedTo
                                .map((u) => u._id || u)
                                .filter((id) => id !== userId);

                          const uniqueAssigned = [...new Set(updatedAssigned)];

                          setEditedBug((prev) => ({
                            ...prev,
                            assignedTo: uniqueAssigned,
                          }));
                        }}
                      />
                      <label>
                        {user.name} ({user.userType})
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => handleUpdateBug(editingBugId)}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm"
              >
                Save
              </button>
              <button
                onClick={handleCancelEdit}
                className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded text-sm"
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

export default BugCard;

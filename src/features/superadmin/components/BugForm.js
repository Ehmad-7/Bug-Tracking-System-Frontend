import React from 'react'

const BugForm = ({
  showCreateForm,
  setShowCreateForm,
  handleCreateBug,
  newBug,
  handleInputChange,
  setShowQAs,
  showQAs,
  qaSearch,
  setQaSearch,
  toggleUserAssignment,
  setShowDevs,
  showDevs,
  devSearch,
  setDevSearch,
  qas,
  developers,
  handleFileChange,
}) => {
  return (
    <>
          {/* Bug Creation Form */}

          {!showCreateForm && (
  <button
    onClick={() => setShowCreateForm(true)}
    className="mb-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
  >
    + New Bug
  </button>
)}

{showCreateForm && (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
    <div className="bg-[#1E1E2F] p-6 rounded-lg border border-[#333] w-full max-w-2xl relative overflow-y-auto max-h-[90vh]">
      {/* ✕ Button to hide form */}
      <button
        type="button"
        onClick={() => setShowCreateForm(false)}
        className="absolute top-3 right-3 text-gray-400 hover:text-red-400 text-lg"
      >
        ✕
      </button>

      <h3 className="text-lg font-semibold text-indigo-400 mb-4">
        Create New Bug
      </h3>

      <form onSubmit={handleCreateBug}>
        <input
          type="text"
          name="title"
          value={newBug.title}
          onChange={handleInputChange}
          placeholder="Bug Title"
          required
          className="w-full p-2 mb-3 bg-gray-800 border border-gray-600 rounded"
        />

        <textarea
          name="description"
          value={newBug.description}
          onChange={handleInputChange}
          placeholder="Bug Description"
          className="w-full p-2 mb-3 bg-gray-800 border border-gray-600 rounded"
        />

        <input
          type="date"
          name="deadline"
          value={newBug.deadline}
          onChange={handleInputChange}
          className="w-full p-2 mb-3 bg-gray-800 border border-gray-600 rounded"
        />

        <div className="flex gap-4 mb-3">
          <select
            name="type"
            value={newBug.type}
            onChange={handleInputChange}
            className="p-2 w-1/2 bg-gray-800 border border-gray-600 rounded"
          >
            <option value="bug">Bug</option>
            <option value="feature">Feature</option>
          </select>
          <select
            name="status"
            value={newBug.status}
            onChange={handleInputChange}
            className="p-2 w-1/2 bg-gray-800 border border-gray-600 rounded"
          >
            <option value="new">New</option>
            <option value="started">Started</option>
            <option value="resolved">Resolved</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Collapsible QAs */}
        <div className="mb-3">
          <button
            type="button"
            onClick={() => setShowQAs(!showQAs)}
            className="text-sm text-yellow-400 underline"
          >
            {showQAs ? "Hide QAs" : "Assign QAs"}
          </button>
          {showQAs && (
            <>
              <input
                type="text"
                placeholder="Search QAs..."
                value={qaSearch}
                onChange={(e) => setQaSearch(e.target.value)}
                className="w-full mt-2 p-1 bg-gray-700 border border-gray-500 rounded text-sm mb-2"
              />
              {qas
                .filter((qa) =>
                  qa.name.toLowerCase().includes(qaSearch.toLowerCase())
                )
                .map((qa) => (
                  <div key={qa._id} className="flex items-center gap-2 mt-1">
                    <input
                      type="checkbox"
                      checked={newBug.assignedTo.includes(qa._id)}
                      onChange={() => toggleUserAssignment(qa._id)}
                    />
                    <label>{qa.name}</label>
                  </div>
                ))}
            </>
          )}
        </div>

        {/* Collapsible Developers */}
        <div className="mb-4">
          <button
            type="button"
            onClick={() => setShowDevs(!showDevs)}
            className="text-sm text-green-400 underline"
          >
            {showDevs ? "Hide Developers" : "Assign Developers"}
          </button>
          {showDevs && (
            <>
              <input
                type="text"
                placeholder="Search Developers..."
                value={devSearch}
                onChange={(e) => setDevSearch(e.target.value)}
                className="w-full mt-2 p-1 bg-gray-700 border border-gray-500 rounded text-sm mb-2"
              />
              {developers
                .filter((dev) =>
                  dev.name.toLowerCase().includes(devSearch.toLowerCase())
                )
                .map((dev) => (
                  <div key={dev._id} className="flex items-center gap-2 mt-1">
                    <input
                      type="checkbox"
                      checked={newBug.assignedTo.includes(dev._id)}
                      onChange={() => toggleUserAssignment(dev._id)}
                    />
                    <label>{dev.name}</label>
                  </div>
                ))}
            </>
          )}
        </div>

        <input
          type="file"
          name="screenshot"
          onChange={handleFileChange}
          className="w-full p-2 mb-4 bg-gray-800 border border-gray-600 rounded"
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setShowCreateForm(false)}
            className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md"
          >
            Create Bug
          </button>
        </div>
      </form>
    </div>
  </div>
)}

      
    </>
  )
}

export default BugForm

function TaskList({ tasks, loading, onDelete, onEdit, onComplete, showMessage }) {
  const handleDelete = async (taskId) => {
    try {
      await onDelete(taskId);
    } catch (error) {
      showMessage("error", error.message);
    }
  };

  const handleComplete = async (task) => {
    try {
      await onComplete(task);
    } catch (error) {
      showMessage("error", error.message);
    }
  };

  if (loading) {
    return <p className="py-6 text-center text-sm text-slate-600">Loading tasks...</p>;
  }

  if (!tasks.length) {
    return (
      <p className="rounded-md border border-dashed border-slate-300 py-8 text-center text-sm text-slate-600">
        No tasks found.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th className="px-3 py-3 font-semibold">Title</th>
            <th className="px-3 py-3 font-semibold">Description</th>
            <th className="px-3 py-3 font-semibold">Status</th>
            <th className="px-3 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id} className="border-b border-slate-200 last:border-0">
              <td className="px-3 py-3 font-medium text-slate-900">{task.title}</td>
              <td className="max-w-md px-3 py-3 text-slate-600">
                {task.description || "No description"}
              </td>
              <td className="px-3 py-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    task.status === "Completed"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {task.status}
                </span>
              </td>
              <td className="px-3 py-3">
                <div className="flex flex-wrap justify-end gap-2">
                  {task.status !== "Completed" && (
                    <button
                      onClick={() => handleComplete(task)}
                      className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                    >
                      Complete
                    </button>
                  )}
                  <button
                    onClick={() => onEdit(task)}
                    className="rounded-md bg-slate-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;

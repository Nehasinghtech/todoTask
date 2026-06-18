import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { taskApi } from "./services/taskApi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    window.setTimeout(() => setMessage(null), 3000);
  };

  const fetchTasks = async (filters = { search, status: statusFilter }) => {
    try {
      setLoading(true);
      const params = {
        search: filters.search,
        status: filters.status === "All" ? "" : filters.status,
      };
      const data = await taskApi.getAll(params);
      setTasks(data);
    } catch (error) {
      showMessage("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const saveTask = async (task) => {
    if (editingTask) {
      await taskApi.update(editingTask._id, task);
      setEditingTask(null);
      showMessage("success", "Task updated successfully.");
      return;
    }

    await taskApi.create(task);
    showMessage("success", "Task created successfully.");
  };

  const deleteTask = async (id) => {
    await taskApi.remove(id);
    showMessage("success", "Task deleted successfully.");
    fetchTasks();
  };

  const markCompleted = async (task) => {
    await taskApi.update(task._id, {
      title: task.title,
      description: task.description,
      status: "Completed",
    });
    showMessage("success", "Task marked as completed.");
    fetchTasks();
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    fetchTasks({ search: value, status: statusFilter });
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    fetchTasks({ search, status: value });
  };

  useEffect(() => {
    let isMounted = true;

    taskApi
      .getAll()
      .then((data) => {
        if (isMounted) setTasks(data);
      })
      .catch((error) => {
        if (isMounted) showMessage("error", error.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Task Management</h1>
            <p className="mt-1 text-sm text-slate-600">
              Create, update, complete, and track daily tasks.
            </p>
          </div>
        </div>

        {message && (
          <div
            className={`mb-5 rounded-md border px-4 py-3 text-sm ${
              message.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {message.text}
          </div>
        )}

        <TaskForm
          key={editingTask?._id || "new-task"}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
          onSaved={fetchTasks}
          onSave={saveTask}
          showMessage={showMessage}
        />

        <section className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_180px]">
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              placeholder="Search by title or description"
              value={search}
              onChange={(event) => handleSearchChange(event.target.value)}
            />
            <select
              className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              value={statusFilter}
              onChange={(event) => handleStatusChange(event.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>

          <TaskList
            tasks={tasks}
            loading={loading}
            onDelete={deleteTask}
            onEdit={setEditingTask}
            onComplete={markCompleted}
            showMessage={showMessage}
          />
        </section>
      </div>
    </main>
  );
}

export default App;

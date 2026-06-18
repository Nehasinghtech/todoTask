import { useState } from "react";

const initialForm = {
  title: "",
  description: "",
  status: "Pending",
};

const getInitialForm = (editingTask) =>
  editingTask
    ? {
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "Pending",
      }
    : initialForm;

function TaskForm({ editingTask, onCancel, onSave, onSaved, showMessage }) {
  const [form, setForm] = useState(() => getInitialForm(editingTask));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.title.trim()) {
      nextErrors.title = "Task title is required.";
    } else if (form.title.trim().length < 3) {
      nextErrors.title = "Task title must be at least 3 characters.";
    }

    if (form.description.trim().length > 500) {
      nextErrors.description = "Description cannot exceed 500 characters.";
    }

    if (!["Pending", "Completed"].includes(form.status)) {
      nextErrors.status = "Please choose a valid status.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSaving(true);
      await onSave({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
      });

      setForm(initialForm);
      await onSaved();
    } catch (error) {
      showMessage("error", error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Task Title
          </label>
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            placeholder="Enter task title"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            value={form.status}
            onChange={(e) => updateField("status", e.target.value)}
          >
            <option>Pending</option>
            <option>Completed</option>
          </select>
          {errors.status && (
            <p className="mt-1 text-sm text-red-600">{errors.status}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Task Description
          </label>
          <textarea
            className="min-h-28 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            placeholder="Enter task description"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
        {editingTask && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
        <button
          className="rounded-md bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={saving}
        >
          {saving ? "Saving..." : editingTask ? "Update Task" : "Create Task"}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;

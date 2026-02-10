import { useState } from "react";
import { ChevronLeft, CalendarDays } from "lucide-react";
import { updateTask } from "../api/task";
import type { Task } from "../types/task";

interface EditTaskProps {
  task: Task;
  onClose: () => void;
  onTaskUpdated: () => void;
}

const EditTask = ({ task, onClose, onTaskUpdated }: EditTaskProps) => {
  const [name, setName] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [loading, setLoading] = useState(false);

  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });

  const handleSubmit = async () => {
    if (!name.trim() || !description.trim()) return;
    setLoading(true);
    try {
      await updateTask(task.id, {
        title: name.trim(),
        description: description.trim(),
        completed: task.completed,
      });
      onTaskUpdated();
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white w-full max-w-110 min-h-screen pt-16 flex flex-col">
        {/* Header */}
        <div className="bg-purple px-6 py-5 flex items-center justify-between text-white">
          <button onClick={onClose} className="flex items-center gap-1 cursor-pointer">
            <ChevronLeft size={20} />
            <span>Cancel</span>
          </button>
          <h2 className="font-bold text-lg">Edit task</h2>
        </div>

        <div className="flex-1 px-6 py-6 flex flex-col gap-6">
          {/* Date Display */}
          <div className="border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3">
            <CalendarDays size={20} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-400">Date</p>
              <p className="text-sm font-semibold text-black">{formattedDate}</p>
            </div>
          </div>

          {/* Name Input */}
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple transition-colors"
          />

          {/* Description Textarea */}
          <textarea
            placeholder="Task description ..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple transition-colors resize-none"
          />

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={loading || !name.trim() || !description.trim()}
            className="bg-purple text-white py-3 rounded-xl font-semibold text-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            {loading ? "Saving..." : "Save task modification"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTask;

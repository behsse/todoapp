import { useEffect, useState } from "react";
import { Check, Trash2 } from "lucide-react";
import { getTasksByDate, patchTask, deleteTask } from "../api/task";
import type { Task } from "../types/task";
import ConfirmModal from "./ui/ConfirmModal";
import EditTask from "./EditTask";

interface TaskListProps {
  selectedDate: Date;
  onTaskCountChange?: (count: number) => void;
}

const TaskList = ({ selectedDate, onTaskCountChange }: TaskListProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState<number | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  const formatDateForApi = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };


  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const dateStr = formatDateForApi(selectedDate);
        const data = await getTasksByDate(dateStr);
        const sortedData = data.sort((a, b) => (a.id > b.id ? 1 : -1));
        setTasks(sortedData);
        onTaskCountChange?.(sortedData.length);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [selectedDate]);

  const handleToggleTask = async (id: number, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: newStatus } : t))
    );

    try {
      await patchTask(id, { completed: newStatus });
    } catch (error) {
      console.error("Erreur update", error);
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: currentStatus } : t))
      );
    }
  };

  const handleDeleteTask = async (id: number) => {
    const prev = tasks;
    setTasks((t) => t.filter((task) => task.id !== id));
    onTaskCountChange?.(tasks.length - 1);
    try {
      await deleteTask(id);
    } catch (error) {
      console.error("Erreur delete", error);
      setTasks(prev);
      onTaskCountChange?.(prev.length);
    }
  };

  if (loading) return <div className="text-center mt-10 text-gray-400">Loading...</div>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-black">My Tasks</h2>
        <button
          onClick={() => setEditing((prev) => !prev)}
          className="text-sm font-semibold text-black cursor-pointer"
        >
          {editing ? "Done" : "Edit"}
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="text-gray-400 text-center py-10">No tasks for this day.</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} className={`gap-3 ${editing ? "grid grid-cols-[auto_1fr]" : "flex"}`}>
            {editing && (
              <button
                onClick={() => setDeleteTaskId(task.id)}
                className="aspect-square rounded-lg bg-red-500 flex items-center justify-center cursor-pointer"
              >
                <Trash2 size={18} className="text-white" />
              </button>
            )}
            <div
              onClick={() => editing && setEditingTask(task)}
              className={`flex-1 p-4 rounded-xl flex items-center gap-3 transition-all bg-[#F4F0FE] ${editing ? "cursor-pointer" : ""}`}
            >
              <div className="flex-1 flex flex-col gap-1">
                <h3
                  className={`font-bold text-[#3d3d3d] ${
                    task.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {task.title}
                </h3>
                <p
                  className={`text-sm text-gray-500 ${
                    task.completed ? "line-through opacity-50" : ""
                  }`}
                >
                  {task.description}
                </p>
              </div>

              {!editing && (
                <button
                  onClick={() => handleToggleTask(task.id, task.completed)}
                  className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${
                    task.completed
                      ? "bg-[#9747FF] border-[#9747FF]"
                      : "bg-transparent border-[#9747FF]"
                  }`}
                >
                  {task.completed && (
                    <Check size={16} className="text-white" />
                  )}
                </button>
              )}
            </div>
          </div>
        ))
      )}
      {editingTask && (
        <EditTask
          task={editingTask}
          onClose={() => {
            setEditingTask(null);
            setEditing(false);
          }}
          onTaskUpdated={() => {
            setEditingTask(null);
            setEditing(false);
            const fetchTasks = async () => {
              const dateStr = formatDateForApi(selectedDate);
              const data = await getTasksByDate(dateStr);
              const sortedData = data.sort((a, b) => (a.id > b.id ? 1 : -1));
              setTasks(sortedData);
              onTaskCountChange?.(sortedData.length);
            };
            fetchTasks();
          }}
        />
      )}
      {deleteTaskId !== null && (
        <ConfirmModal
          title="Delete task"
          message="You're going to delete your task"
          onCancel={() => {
            setDeleteTaskId(null);
            setEditing(false);
          }}
          onConfirm={() => {
            handleDeleteTask(deleteTaskId);
            setDeleteTaskId(null);
            setEditing(false);
          }}
        />
      )}
    </div>
  );
};

export default TaskList;
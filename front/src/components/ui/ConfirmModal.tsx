import { TriangleAlert } from "lucide-react";

interface ConfirmModalProps {
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmModal = ({ title, message, onCancel, onConfirm }: ConfirmModalProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-6">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm flex flex-col items-center gap-4">
        <TriangleAlert size={32} className="text-red-500" />
        <h3 className="text-lg font-bold text-black">{title}</h3>
        <p className="text-sm text-gray-500 text-center">{message}</p>
        <div className="flex gap-3 w-full">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-lg bg-gray-800 text-white font-semibold text-sm cursor-pointer"
          >
            No, keep it.
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-lg bg-red-500 text-white font-semibold text-sm cursor-pointer"
          >
            Yes, delete !
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;

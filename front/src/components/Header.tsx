import { LayoutGrid, Plus } from "lucide-react"
import Button from "./ui/Button"

const formatDate = () => {
  const today = new Date();
  const day = today.getDate().toString().padStart(2, "0");
  const month = today.toLocaleDateString("en-US", { month: "short" });
  return `${day} ${month}`;
};

interface HeaderProps {
  taskCount: number;
  onAddTask: () => void;
}

const Header = ({ taskCount, onAddTask }: HeaderProps) => {
  return (
    <div className="bg-purple py-9 px-8 text-white flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <LayoutGrid size={24} className="fill-white stroke-0"/>
        <p className="font-bold text-xl">{formatDate()}</p>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl">Today</p>
          <p>{taskCount} task{taskCount !== 1 ? "s" : ""}</p>
        </div>
        <Button title="Add Task" className="bg-white text-purple" icon={<Plus size={18} className="text-purple"/>} onClick={onAddTask}/>
      </div>
    </div>
  )
}

export default Header 
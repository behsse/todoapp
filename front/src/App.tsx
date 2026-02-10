import { useState } from "react";
import DateNav from "./components/DateNav"
import Header from "./components/Header"
import TaskList from "./components/TaskList"
import CreateTask from "./components/CreateTask"


function App() {

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [taskCount, setTaskCount] = useState(0);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="mx-auto max-w-110 min-h-screen pt-16 pb-5">
      <Header taskCount={taskCount} onAddTask={() => setShowCreateTask(true)} />
      <div className="px-8 py-6 flex flex-col gap-7">
        <DateNav selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        <TaskList key={refreshKey} selectedDate={selectedDate} onTaskCountChange={setTaskCount} />
      </div>
      {showCreateTask && (
        <CreateTask
          onClose={() => setShowCreateTask(false)}
          onTaskCreated={() => setRefreshKey((k) => k + 1)}
        />
      )}
    </div>
  )
}

export default App
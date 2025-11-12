import React, { useState } from 'react';
import { Task, TaskStatus } from './types';
import { TaskList } from './components/TaskList/TaskList';
import './index.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const handleDelete = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  return (
    <main className="container">
      <header className="header">
        <h1>Task Manager</h1>
        <p className="subhead">
          TaskList • Keys • Conditional UI • Filters • Sorting • Composition
        </p>
      </header>

      <TaskList
        tasks={tasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default App;

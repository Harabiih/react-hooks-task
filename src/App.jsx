import React, { useContext } from 'react';
import TaskForm from './TaskForm';
import useTasks from './useTasks';
import { ThemeProvider, ThemeContext } from './ThemeContext';

function TaskList() {
  const { tasks, toggleTask, deleteTask, addTask } = useTasks();
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <button className="theme-btn" onClick={toggleTheme}>
  Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
</button>

      <TaskForm onAddTask={addTask} />

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Priority: {task.priority}</p>

            <button onClick={() => toggleTask(task.id)}>
              {task.done ? 'Mark Undone' : 'Mark Done'}
            </button>

            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TaskList />
    </ThemeProvider>
  );
}

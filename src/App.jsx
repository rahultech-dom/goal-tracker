import { useState, useEffect } from "react";
import InputBox from "./inputbox";
import TaskList from "./tasklist";

function App() {
  const [tasks, setTasks] = useState([]);
  const [points, setPoints] = useState(0);
  const [start, setStart] = useState(false);

  // Load data
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    const savedPoints = JSON.parse(localStorage.getItem("points"));

    if (savedTasks) setTasks(savedTasks);
    if (savedPoints !== null) setPoints(savedPoints);
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("points", points);
  }, [tasks, points]);

  function addTask(text, type) {
    const newTask = {
      id: Date.now(),
      text,
      type,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          const updated = {
            ...task,
            completed: !task.completed,
          };

          if (!task.completed) {
            setPoints((prev) => prev + 10);
          } else {
            setPoints((prev) => prev - 10);
          }

          return updated;
        }
        return task;
      })
    );
  }

  function deleteTask(id) {
    const taskToDelete = tasks.find(task => task.id === id);

    if (taskToDelete.completed) {
      setPoints(prev => prev - 10);
    }

    setTasks(tasks.filter(task => task.id !== id));
  }

  // Landing Page
  if (!start) {
    return (
      <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <h1 className="text-4xl font-bold mb-4">Goal Tracker 🚀</h1>
        <p className="mb-6">Track your daily progress and earn points</p>
        <button
          className="bg-white text-black px-6 py-2 rounded-lg font-semibold hover:scale-105 transition"
          onClick={() => setStart(true)}
        >
          Start
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-5">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-xl">
        
        <h1 className="text-3xl font-bold text-center mb-4">
          Goal Tracker
        </h1>

        <h2 className="text-xl text-center mb-4 text-green-600 font-semibold">
          Points: {points}
        </h2>

        <InputBox addTask={addTask} />
        <TaskList 
          tasks={tasks} 
          toggleTask={toggleTask} 
          deleteTask={deleteTask}
        />
      </div>
    </div>
  );
}

export default App;
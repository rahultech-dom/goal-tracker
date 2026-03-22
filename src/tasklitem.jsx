function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="flex items-center justify-between bg-white p-3 rounded-lg shadow mb-2">
      
      {/* Left side */}
      <div className="flex items-center gap-3">
        
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-5 h-5 cursor-pointer"
        />

        <span
          className={`${
            task.completed
              ? "line-through text-gray-400"
              : "text-black"
          }`}
        >
          {task.text}
          <span className="text-sm text-gray-500 ml-2">
            ({task.type})
          </span>
        </span>

      </div>

      {/* Delete Button */}
      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 font-bold hover:scale-110 transition"
      >
        ❌
      </button>

    </div>
  );
}

export default TaskItem;
import TaskItem from "./tasklitem";

function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div className="mt-4">
      
      {tasks.length === 0 ? (
        <p className="text-center text-gray-400">
          No tasks yet...
        </p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))
      )}

    </div>
  );
}

export default TaskList;
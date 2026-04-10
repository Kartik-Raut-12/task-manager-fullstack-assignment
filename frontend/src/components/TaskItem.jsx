function TaskItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <div>
      <p
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.title}
      </p>

      <button onClick={() => onToggleTask(task.id, !task.completed)}>
        {task.completed ? "Undo" : "Complete"}
      </button>

      <button onClick={() => onDeleteTask(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
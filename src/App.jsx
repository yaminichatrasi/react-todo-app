import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  // Save tasks in localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  // Complete / Undo
  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  // Delete
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter(
      (_, i) => i !== index
    );

    setTasks(updatedTasks);
  };

  // Edit
  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text);
  };

  // Save Edit
  const saveEdit = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].text = editText;

    setTasks(updatedTasks);

    setEditIndex(null);
    setEditText("");
  };

  return (
    <div className="container">
      <h1>🚀 Smart Todo Manager</h1>

      <p className="subtitle">
        Organize your daily tasks efficiently 🚀
      </p>

      <div className="stats">
        <div>Total Tasks: {tasks.length}</div>

        <div>
          Completed:{" "}
          {
            tasks.filter(
              (task) => task.completed
            ).length
          }
        </div>
      </div>

      <div className="input-section">
        <input
          type="text"
          placeholder="Add your next task..."
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTask();
            }
          }}
        />

        <button onClick={addTask}>
          Add Task +
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((item, index) => (
          <li key={index}>
            {editIndex === index ? (
              <input
                type="text"
                value={editText}
                onChange={(e) =>
                  setEditText(
                    e.target.value
                  )
                }
              />
            ) : (
              <span
                className={
                  item.completed
                    ? "completed"
                    : ""
                }
              >
                {item.text}
              </span>
            )}

            <div className="button-group">
              {editIndex === index ? (
                <button
                  className="save-btn"
                  onClick={() =>
                    saveEdit(index)
                  }
                >
                  Save
                </button>
              ) : (
                <button
                  className="edit-btn"
                  onClick={() =>
                    startEdit(index)
                  }
                >
                  Edit
                </button>
              )}

              <button
                className="complete-btn"
                onClick={() =>
                  toggleComplete(index)
                }
              >
                {item.completed
                  ? "Undo"
                  : "Complete"}
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteTask(index)
                }
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className="empty">
          No tasks yet. Add your first
          task 🚀
        </p>
      )}

      <footer>
        Built with ReactJS by Yamini
        Chatrasi 💙
      </footer>
    </div>
  );
}

export default App;
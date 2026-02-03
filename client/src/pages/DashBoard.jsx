import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) navigate("/");
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await fetch(`http://localhost:5000/api/tasks/${userId}`);
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (!title) return alert("Title required");

    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, userId }),
    });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    });
    fetchTasks(); // refresh list after delete
  };

  const logout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Dashboard</h2>
        <button onClick={logout} style={styles.logout}>
          Logout
        </button>
      </div>

      <div style={styles.card}>
        <h3>Add Task</h3>
        <input
          style={styles.input}
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          style={styles.textarea}
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button onClick={addTask} style={styles.addBtn}>
          Add Task
        </button>
      </div>

      <div style={styles.taskGrid}>
        {tasks.length === 0 && <p style={{ color: "#aaa" }}>No tasks yet</p>}

        {tasks.map((task) => (
          <div key={task._id} style={styles.taskCard}>
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <small style={{ color: "#aaa" }}>
              {task.createdAt
                ? new Date(task.createdAt).toLocaleString()
                : "Just now"}
            </small>

            <br />

            <button
              onClick={() => deleteTask(task._id)}
              style={styles.deleteBtn}
            >
              {" "}
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px",
    color: "#fff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logout: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },
  card: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    minHeight: "60px",
  },
  addBtn: {
    marginTop: "10px",
    padding: "10px 16px",
    cursor: "pointer",
  },
  taskGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  taskCard: {
    background: "#2a2a2a",
    padding: "15px",
    borderRadius: "8px",
  },
  deleteBtn: {
    marginTop: "8px",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#ff4d4f",
    color: "#fff",
  },
};

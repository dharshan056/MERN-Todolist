import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menutodo } from "../Menu/menu";

export function Taskdetail() {
  const [tasklist, setTaskdetail] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch task list once on mount
  useEffect(() => {
    fetch("http://localhost:5140/taskdetail")
      .then((storedata) => storedata.json())
      .then((tasklistdata) => {
        if (Array.isArray(tasklistdata)) {
          setTaskdetail(tasklistdata);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching task details:", err);
        setLoading(false);
      });
  }, []);

  const del = (id) => {
    // Elegant custom confirmation or instant deletion
    const key = { id: id };
    axios
      .post("http://localhost:5140/delete/", key)
      .then((res) => {
        if (res.data.status === "error") {
          if (window.showToast) {
            window.showToast("Failed to delete the task", "error");
          } else {
            alert("data not deleted");
          }
        } else if (res.data.status === "success") {
          if (window.showToast) {
            window.showToast("Task deleted successfully!", "success");
          }
          // Remove deleted task instantly from UI state
          setTaskdetail((prevTasks) => prevTasks.filter((t) => t.id !== id));
        }
      })
      .catch((err) => {
        console.error("Delete request failed:", err);
        if (window.showToast) {
          window.showToast("Server error during deletion", "error");
        }
      });
  };

  return (
    <div className="fade-in-section">
      <Menutodo />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="gradient-text mb-1">Your Tasks</h2>
          <p className="text-secondary small mb-0">
            Review, edit, and keep track of your active workflow
          </p>
        </div>
        <Link to="/addtask">
          <button className="btn-premium">⚡ Add Task</button>
        </Link>
      </div>

      {loading ? (
        <div className="glass-card text-center p-5">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-secondary">Loading tasks from server...</p>
        </div>
      ) : tasklist.length === 0 ? (
        <div className="glass-card text-center p-5">
          <div style={{ fontSize: "3.5rem" }} className="mb-3">
            🏝️
          </div>
          <h4 className="mb-2">All caught up!</h4>
          <p className="text-secondary mb-4">
            No active tasks found in your system. Ready to create your first goal?
          </p>
          <Link to="/addtask">
            <button className="btn-premium">Create Task</button>
          </Link>
        </div>
      ) : (
        <div className="task-grid">
          {tasklist.map((value, index) => (
            <div key={value.id || index} className="glass-card task-card">
              <div>
                <div className="task-header">
                  <h5 className="task-card-title">{value.taskname}</h5>
                  <span
                    className="badge"
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid var(--glass-border)",
                      color: "var(--text-secondary)",
                      padding: "0.4rem 0.6rem",
                      borderRadius: "6px",
                      fontSize: "0.75rem",
                    }}
                  >
                    Task #{index + 1}
                  </span>
                </div>
                <p className="task-body">{value.taskdescription}</p>
              </div>

              <div className="task-actions">
                <Link to={`/taskupdate/${value.id}`} style={{ flex: 1 }}>
                  <button className="btn btn-premium-secondary w-100 py-2">
                    ✏️ Update
                  </button>
                </Link>
                <button
                  className="btn btn-premium py-2"
                  style={{
                    flex: 1,
                    background: "var(--gradient-danger)",
                    boxShadow: "none",
                  }}
                  onClick={() => del(value.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

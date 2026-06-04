import React, { useEffect, useState } from "react";
import { Menutodo } from "../Menu/menu";
import { Link } from "react-router-dom";

export function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5140/taskdetail")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTasks(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching tasks for dashboard stats: ", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="fade-in-section">
      <Menutodo />

      <div className="welcome-hero">
        <h2>
          Streamline Your Work with <br />
          <span className="gradient-text">TaskFlow Dashboard</span>
        </h2>
        <p>
          Welcome! Organise, track, and complete your tasks effectively. Your seamless companion for daily productivity and task management.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div>
            <div className="stat-number">{loading ? "..." : tasks.length}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">⚡</div>
          <div>
            <div className="stat-number">{loading ? "..." : tasks.length}</div>
            <div className="stat-label">Active Tasks</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div>
            <div className="stat-number">{loading ? "..." : "Completed"}</div>
            <div className="stat-label">Status Overview</div>
          </div>
        </div>
      </div>

      <div className="glass-card mt-5 text-center p-5">
        <h4 className="mb-3">Ready to plan your day?</h4>
        <p className="text-secondary mb-4">
          Create, edit, and organize all your daily objectives. Keep track of what matters.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/addtask">
            <button className="btn-premium">⚡ Create Task</button>
          </Link>
          <Link to="/taskdetail">
            <button className="btn-premium-secondary">📋 View All Tasks</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

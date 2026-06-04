import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Menutodo } from "../Menu/menu";

export function Taskupdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [taskname, setTaskname] = useState("");
  const [taskdescription, setTaskDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5140/singletask/" + id)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setTaskname(data[0].taskname);
          setTaskDescription(data[0].taskdescription);
        } else {
          if (window.showToast) {
            window.showToast("Task not found", "error");
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error preloading task details:", err);
        setLoading(false);
        if (window.showToast) {
          window.showToast("Failed to fetch task details", "error");
        }
      });
  }, [id]);

  function taskupdate(event) {
    event.preventDefault();

    if (!taskname.trim()) {
      if (window.showToast) {
        window.showToast("Please enter a valid task name", "error");
      } else {
        alert("Enter the Task Name");
      }
      return;
    }

    if (!taskdescription.trim()) {
      if (window.showToast) {
        window.showToast("Please enter a task description", "error");
      } else {
        alert("Enter the Description");
      }
      return;
    }

    setIsSubmitting(true);
    const key = {
      taskname: taskname.trim(),
      taskdescription: taskdescription.trim(),
    };

    axios
      .put("http://localhost:5140/taskupdate/" + id, key)
      .then((upddet) => {
        setIsSubmitting(false);
        if (upddet.data.status === "not_updated") {
          if (window.showToast) {
            window.showToast("Failed to update task", "error");
          } else {
            alert("data not updated");
          }
        } else if (upddet.data.status === "success") {
          if (window.showToast) {
            window.showToast("Task updated successfully!", "success");
          }
          // Redirect to task list after successful update
          setTimeout(() => {
            navigate("/taskdetail");
          }, 1000);
        }
      })
      .catch((error) => {
        setIsSubmitting(false);
        console.error("Error updating task:", error);
        if (window.showToast) {
          window.showToast("Error updating task on server", "error");
        }
      });
  }

  return (
    <div className="fade-in-section">
      <Menutodo />

      <div className="container d-flex justify-content-center mt-4">
        <div className="glass-card w-100" style={{ maxWidth: "600px" }}>
          <div className="text-center mb-4">
            <h3 className="gradient-text mb-2">Update Task Details</h3>
            <p className="text-secondary small">Modify your task information below</p>
          </div>

          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <form onSubmit={taskupdate}>
              <div className="form-input-group">
                <label className="form-label-premium">Task Name</label>
                <input
                  type="text"
                  placeholder="Task name"
                  className="form-input-premium"
                  id="taskname"
                  value={taskname}
                  onChange={(e) => setTaskname(e.target.value)}
                  maxLength={80}
                />
              </div>

              <div className="form-input-group">
                <label className="form-label-premium">Task Description</label>
                <textarea
                  id="taskdescription"
                  placeholder="Describe your task..."
                  className="form-input-premium"
                  rows="5"
                  value={taskdescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
                  maxLength={500}
                  style={{ resize: "none" }}
                ></textarea>
              </div>

              <div className="d-flex gap-3 mt-4">
                <Link to="/taskdetail" style={{ flex: 1 }}>
                  <button type="button" className="btn-premium-secondary w-100">
                    Cancel
                  </button>
                </Link>
                <button
                  type="submit"
                  className="btn-premium w-100"
                  style={{ flex: 1 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Updating..." : "💾 Save Changes"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

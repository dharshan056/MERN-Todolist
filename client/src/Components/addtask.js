import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menutodo } from "./Menu/menu";

export function AddTask() {
  const navigate = useNavigate();
  const [taskname, setTaskname] = useState("");
  const [taskdescription, setTaskDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function addtask(event) {
    event.preventDefault();

    if (!taskname.trim()) {
      if (window.showToast) {
        window.showToast("Please enter a valid task name", "error");
      } else {
        alert("Enter the task Name");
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
      .post("http://localhost:5140/addtask/", key)
      .then((upddet) => {
        setIsSubmitting(false);
        if (upddet.data.status === "error") {
          if (window.showToast) {
            window.showToast("Failed to create task", "error");
          } else {
            alert("task not added");
          }
        } else if (upddet.data.status === "success") {
          if (window.showToast) {
            window.showToast("Task created successfully!", "success");
          }
          // Redirect to task list after successful addition
          setTimeout(() => {
            navigate("/taskdetail");
          }, 1000);
        }
      })
      .catch((error) => {
        setIsSubmitting(false);
        console.error("Error creating task:", error);
        if (window.showToast) {
          window.showToast("Error connecting to server", "error");
        } else {
          alert("Error connecting to server");
        }
      });
  }

  return (
    <div className="fade-in-section">
      <Menutodo />

      <div className="container d-flex justify-content-center mt-4">
        <div className="glass-card w-100" style={{ maxWidth: "600px" }}>
          <div className="text-center mb-4">
            <h3 className="gradient-text mb-2">Create New Task</h3>
            <p className="text-secondary small">Add details about your upcoming objective</p>
          </div>

          <form onSubmit={addtask}>
            <div className="form-input-group">
              <label className="form-label-premium">Task Name</label>
              <input
                type="text"
                placeholder="e.g., Complete UI/UX Redesign"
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
                placeholder="Describe your task objectives and key deliverables..."
                className="form-input-premium"
                rows="5"
                value={taskdescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                maxLength={500}
                style={{ resize: "none" }}
              ></textarea>
            </div>

            <div className="text-center mt-4">
              <button
                type="submit"
                className="btn-premium w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating Task..." : "⚡ Add Task to List"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

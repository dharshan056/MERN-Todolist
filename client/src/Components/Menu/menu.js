import React from "react";
import { NavLink } from "react-router-dom";

export function Menutodo() {
  return (
    <nav className="premium-navbar">
      <NavLink className="navbar-brand-premium" to="/">
        🎯 TaskFlow
      </NavLink>
      <ul className="navbar-menu-premium">
        <li>
          <NavLink 
            className={({ isActive }) => `navbar-item-premium ${isActive ? 'isActive' : ''} ${isActive ? 'active' : ''}`} 
            to="/"
            end
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink 
            className={({ isActive }) => `navbar-item-premium ${isActive ? 'isActive' : ''} ${isActive ? 'active' : ''}`} 
            to="/addtask"
          >
            Add Task
          </NavLink>
        </li>
        <li>
          <NavLink 
            className={({ isActive }) => `navbar-item-premium ${isActive ? 'isActive' : ''} ${isActive ? 'active' : ''}`} 
            to="/taskdetail"
          >
            Task List
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

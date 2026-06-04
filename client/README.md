# 🎯 TaskFlow | Premium Task Management Dashboard

TaskFlow is a high-fidelity, visually stunning full-stack task management application. Designed with modern **Glassmorphism aesthetics** and vibrant neon backdrops, it features a fluid dark-mode dashboard interface, real-time toast alerts, instantaneous routing, and highly responsive elements.

The client is built using **React** with a custom vanilla CSS design system layered elegantly on top of Bootstrap. The server is powered by **Node.js, Express, and MySQL**.

---

## ✨ Features

* **Premium Visual Design**: Frosted glass panels, sleek custom scrollbars, typography integration (*Plus Jakarta Sans*), and smooth micro-animations.
* **Ambient Background Depth**: Layered glowing indigo and purple neon spots that react seamlessly to resizing and scrolling.
* **Instant Client Routing**: Integrated using `react-router-dom` `NavLink` components, enabling lightning-fast navigation without full-page browser reloads.
* **Live Task Metrics**: Dashboard counters tracking total, active, and completed objectives instantly synced with your server.
* **Global Custom Toast Notifications**: Elegant non-blocking popup notification system providing immediate tactile feedback on success and error events.
* **Full CRUD Lifecycle**: 
  * Add tasks with customized animated textboxes.
  * Update tasks utilizing safe preloaded states and Cancel controls.
  * Review tasks in a responsive grid of card modules.
  * Delete tasks with instant, active local state cleanup.

---

## 🛠️ Tech Stack

### Frontend
* **Core**: React.js (v19)
* **Styling**: Custom Glassmorphism CSS, Bootstrap (base wrapper)
* **Routing**: React Router DOM (v7)
* **API Client**: Axios & Fetch API

### Backend & Database
* **Core**: Node.js & Express
* **Database Driver**: MySQL2
* **Cross-Origin**: CORS enabled for safe port mapping

---

## 📦 Directory Structure

```text
Node/
├── client/                     # React Frontend
│   ├── public/                 # Static Assets
│   │   └── index.html          # HTML Shell & SEO Tags
│   └── src/
│       ├── Components/
│       │   ├── Homepage/       # Live Statistics Dashboard
│       │   ├── Menu/           # Glassmorphic Navigation Header
│       │   ├── Taskdetail/     # Card-grid list view
│       │   ├── Update/         # Task modification module
│       │   └── addtask.js      # Task creation form
│       ├── App.css             # Main Layout & Animations
│       ├── App.js              # Global Shell & Toast Core
│       ├── index.css           # Global Theme & Design Tokens
│       └── index.js            # Base Render & Library Pre-loaders
└── Server/                     # Express Backend
    ├── index.js                # API routes & MySQL Database configurations
    └── package.json            # Server package configurations
```

---

## 🚀 Getting Started

### 1. Database Setup
Ensure you have **MySQL** running locally on port `3306`. Connect to your client and execute:

```sql
CREATE DATABASE todolist;

USE todolist;

CREATE TABLE todolist (
  id INT AUTO_INCREMENT PRIMARY KEY,
  taskname VARCHAR(255) NOT NULL,
  taskdescription TEXT NOT NULL
);
```

> [!NOTE]
> Update your server database password configuration inside `Server/index.js` (line 16) to match your local environment credentials.

### 2. Launch the Backend Server
Navigate to the `Server` directory, install packages, and start the node service:

```bash
cd Server
npm install
node index.js
```
The server will bind and announce: `your server is running in port 5140`

### 3. Launch the React Client
Open a separate terminal window, navigate to the `client` directory, install assets, and launch:

```bash
cd client
npm install
npm start
```
The application will launch on [http://localhost:3000](http://localhost:3000) automatically.

---

## 📄 License
This project is licensed under the ISC License.

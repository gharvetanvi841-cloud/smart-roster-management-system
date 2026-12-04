
import { useState, useEffect } from "react";
import "./App.css";

import Employees from "./Employees";
import {
  initialEmployees,
  initialBrands,
  initialProcesses,
  initialPods,
} from "./data/initialData";

import Brands from "./Brands";
import Processes from "./Processes";
import Pods from "./Pods";
import Allocations from "./Allocations";
import Availability from "./Availability";
import LeaveManagement from "./LeaveManagement";
import Holidays from "./Holidays";
import Roster from "./Roster";

// Automatically save and restore data from browser storage
function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem("rosteriq_" + key);

      if (saved !== null) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error("Storage loading error:", error);
    }

    return typeof initialValue === "function"
      ? initialValue()
      : initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "rosteriq_" + key,
        JSON.stringify(value)
      );
    } catch (error) {
      console.error("Storage saving error:", error);
    }
  }, [key, value]);

  return [value, setValue];
}

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [employees, setEmployees] = usePersistentState(
    "employees",
    initialEmployees
  );

  const [brands, setBrands] = usePersistentState(
    "brands",
    initialBrands
  );

  const [processes, setProcesses] = usePersistentState(
    "processes",
    initialProcesses
  );

  const [pods, setPods] = usePersistentState(
    "pods",
    initialPods
  );

  const [allocations, setAllocations] = usePersistentState(
    "allocations",
    []
  );

  const [availability, setAvailability] = usePersistentState(
    "availability",
    () =>
      initialEmployees.map((employee) => ({
        id: employee.id,
        employee: employee.name,
        weeklyOff: "Sunday",
        status: "Available",
        shift: "General",
      }))
  );

  const [leaves, setLeaves] = usePersistentState("leaves", []);
  const [holidays, setHolidays] = usePersistentState("holidays", []);
  const [conflicts, setConflicts] = usePersistentState("conflicts", []);
  const [rosterApproval, setRosterApproval] = usePersistentState(
  "rosterApproval",
  "Draft"
);

  const menu = [
    { name: "Dashboard", icon: "▦" },
    { name: "Employees", icon: "♙" },
    { name: "Brands", icon: "◇" },
    { name: "Processes", icon: "▤" },
    { name: "Pods", icon: "♧" },
    { name: "Allocations", icon: "⇄" },
    { name: "Availability", icon: "▣" },
    { name: "Roster", icon: "▦" },
    { name: "Conflicts", icon: "⚠" },
    { name: "Leaves & Holidays", icon: "▤" },
    { name: "Public Holidays", icon: "▦" },
  ];

  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      change: "Across all operational pods",
      icon: "♙",
    },
    {
      title: "Active Brands",
      value: brands.filter((b) => b.status === "Active").length,
      change: "Currently being managed",
      icon: "◇",
    },
    {
      title: "Operational Processes",
      value: processes.length,
      change: "Core business processes",
      icon: "▤",
    },
    {
      title: "Roster Conflicts",
      value: conflicts.length,
      change: "Issues requiring review",
      icon: "⚠",
    },
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">R</div>
          <div>
            <h2>RosterIQ</h2>
            <span>WORKFORCE MANAGEMENT</span>
          </div>
        </div>

        <div className="menu-label">WORKSPACE</div>

        <nav>
          {menu.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}

              {item.name === "Conflicts" && conflicts.length > 0 && (
                <span className="nav-alert">{conflicts.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <strong>Need assistance?</strong>
            <p>Manage your workforce more efficiently with RosterIQ.</p>
          </div>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
            <span className="profile-more">•••</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="breadcrumb">
              Workspace / {activePage}
            </div>
            <h1>{activePage}</h1>
          </div>

          <div className="top-actions">
            <div className="month-label">December 2026</div>
            <button className="notification">♧</button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        {activePage === "Dashboard" ? (
          <div className="content">
            <div className="welcome">
              <div>
                <h2>Good evening, Admin 👋</h2>
                <p>Here's what's happening with your workforce today.</p>
              </div>

              <button
                className="primary-btn"
                onClick={() => setActivePage("Roster")}
              >
                + Generate Monthly Roster
              </button>
            </div>

            <section className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <span>{stat.title}</span>
                    <div className="stat-icon">{stat.icon}</div>
                  </div>
                  <h2>{stat.value}</h2>
                  <p>{stat.change}</p>
                </div>
              ))}
            </section>

            <section className="dashboard-grid">
              <div className="panel roster-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Roster Overview</h3>
                    <p>December 2026 workforce summary</p>
                  </div>

                  <button
                    className="text-btn"
                    onClick={() => setActivePage("Roster")}
                  >
                    View Roster →
                  </button>
                </div>

                <div className="roster-summary">
                  <div>
                    <span className="dot green"></span>
                    <strong>{employees.length}</strong>
                    <small>Employees</small>
                  </div>
                  <div>
                    <span className="dot orange"></span>
                    <strong>{leaves.length}</strong>
                    <small>Leave Records</small>
                  </div>
                  <div>
                    <span className="dot blue"></span>
                    <strong>{allocations.length}</strong>
                    <small>Allocations</small>
                  </div>
                </div>

                <div className="coverage-title">
                  <span>Roster conflicts to review</span>
                  <strong>{conflicts.length}</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width:
                        conflicts.length === 0
                          ? "100%"
                          : `${Math.max(
                              0,
                              100 - conflicts.length
                            )}%`,
                    }}
                  ></div>
                </div>

                <p className="demo-note">
                  Figures are calculated from current project data.
                </p>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Attention Required</h3>
                    <p>Items to review before publishing</p>
                  </div>
                  <span className="issue-count">{conflicts.length}</span>
                </div>

                <div className="issue-item">
                  <span className="issue-icon red">!</span>
                  <div>
                    <strong>Roster conflicts</strong>
                    <p>{conflicts.length} detected issues</p>
                  </div>
                </div>

                <div className="issue-item">
                  <span className="issue-icon orange">!</span>
                  <div>
                    <strong>Leave records</strong>
                    <p>{leaves.length} leave requests recorded</p>
                  </div>
                </div>

                <div className="issue-item">
                  <span className="issue-icon yellow">!</span>
                  <div>
                    <strong>Public holidays</strong>
                    <p>{holidays.length} holidays configured</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="panel process-panel">
              <div className="panel-heading">
                <div>
                  <h3>Operational Processes</h3>
                  <p>Core processes managed across brands</p>
                </div>

                <button
                  className="text-btn"
                  onClick={() => setActivePage("Processes")}
                >
                  View all →
                </button>
              </div>

              <div className="process-grid">
                {processes.map((process) => (
                  <div className="process-card" key={process.id}>
                    <div className="process-icon">
                      {process.code || "OPS"}
                    </div>
                    <strong>{process.name}</strong>
                    <p>{process.description || "Operational process"}</p>
                  </div>
                ))}
              </div>
            </section>

            <footer>
              © 2026 RosterIQ · Smart Workforce & Roster Management
            </footer>
          </div>
        ) : activePage === "Employees" ? (
          <div className="content">
            <Employees
              employees={employees}
              setEmployees={setEmployees}
            />
          </div>
        ) : activePage === "Brands" ? (
          <div className="content">
            <Brands brands={brands} setBrands={setBrands} />
          </div>
        ) : activePage === "Processes" ? (
          <div className="content">
            <Processes
              processes={processes}
              setProcesses={setProcesses}
            />
          </div>
        ) : activePage === "Pods" ? (
          <div className="content">
            <Pods pods={pods} setPods={setPods} />
          </div>
        ) : activePage === "Allocations" ? (
          <div className="content">
            <Allocations
              employees={employees}
              brands={brands}
              processes={processes}
              pods={pods}
              allocations={allocations}
              setAllocations={setAllocations}
            />
          </div>
        ) : activePage === "Availability" ? (
          <div className="content">
            <Availability
              employees={employees}
              availability={availability}
              setAvailability={setAvailability}
            />
          </div>
        ) : activePage === "Leaves & Holidays" ? (
          <div className="content">
            <LeaveManagement
              employees={employees}
              leaves={leaves}
              setLeaves={setLeaves}
            />
          </div>
        ) : activePage === "Public Holidays" ? (
          <div className="content">
            <Holidays
              holidays={holidays}
              setHolidays={setHolidays}
            />
          </div>
        ) : activePage === "Roster" ? (
          <div className="content">
            <Roster
              employees={employees}
              brands={brands}
              processes={processes}
              allocations={allocations}
              availability={availability}
              leaves={leaves}
              holidays={holidays}
              conflicts={conflicts}
              setConflicts={setConflicts}
              rosterApproval={rosterApproval}
setRosterApproval={setRosterApproval}
            />
          </div>
        ) : activePage === "Conflicts" ? (
          <div className="content">
            <div className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Conflicts Management</h3>
                  <p>Review issues detected in your generated roster.</p>
                </div>
                <span className="issue-count">{conflicts.length}</span>
              </div>

              {conflicts.length === 0 ? (
                <p>
                  No conflicts available. Generate a monthly roster first
                  to validate employee coverage.
                </p>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Brand</th>
                        <th>Process</th>
                        <th>Issue</th>
                      </tr>
                    </thead>

                    <tbody>
                      {conflicts.map((conflict, index) => (
                        <tr key={index}>
                          <td>{conflict.date}</td>
                          <td>{conflict.brand}</td>
                          <td>{conflict.process}</td>
                          <td>{conflict.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="content">
            <div className="placeholder panel">
              <div className="placeholder-icon">⚙</div>
              <h2>{activePage} Management</h2>
              <p>This module will be developed in the next steps.</p>
              <button
                className="primary-btn"
                onClick={() => setActivePage("Dashboard")}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

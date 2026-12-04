
import { useState } from "react";
import "./Processes.css";

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function Processes({ processes, setProcesses }) {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    code: "",
    description: "",
    status: "Active",
    minimumCoverage: 1,
    staffingByDay: {},
  };

  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (weekdays.includes(name)) {
      setForm((previous) => ({
        ...previous,
        staffingByDay: {
          ...previous.staffingByDay,
          [name]: value,
        },
      }));
    } else {
      setForm((previous) => ({
        ...previous,
        [name]: value,
      }));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.code.trim()) {
      alert("Please enter the process name and code.");
      return;
    }

    const duplicate = processes.some(
      (process) =>
        process.code.toLowerCase() === form.code.trim().toLowerCase() &&
        process.id !== editingId
    );

    if (duplicate) {
      alert("This process code already exists.");
      return;
    }

    const cleanForm = {
      ...form,
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      minimumCoverage: Math.max(
        1,
        Number(form.minimumCoverage) || 1
      ),
      staffingByDay: Object.fromEntries(
        Object.entries(form.staffingByDay || {})
          .filter(([, value]) => value !== "")
          .map(([day, value]) => [
            day,
            Math.max(1, Number(value) || 1),
          ])
      ),
    };

    if (editingId) {
      setProcesses((previous) =>
        previous.map((process) =>
          process.id === editingId
            ? { ...process, ...cleanForm, id: editingId }
            : process
        )
      );
    } else {
      setProcesses((previous) => [
        ...previous,
        { ...cleanForm, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (process) => {
    setForm({
      name: process.name,
      code: process.code,
      description: process.description || "",
      status: process.status,
      minimumCoverage: process.minimumCoverage ?? 1,
      staffingByDay: process.staffingByDay || {},
    });

    setEditingId(process.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this process?")) {
      setProcesses((previous) =>
        previous.filter((process) => process.id !== id)
      );
    }
  };

  const filteredProcesses = processes.filter((process) =>
    `${process.name} ${process.code}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = processes.filter(
    (process) => process.status === "Active"
  ).length;

  return (
    <div className="processes-page">
      <div className="processes-heading">
        <div>
          <h2>Process Directory</h2>
          <p>Manage operational processes and staffing requirements.</p>
        </div>

        <button
          className="process-primary-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Process
        </button>
      </div>

      <div className="process-stats">
        <div className="process-stat-card">
          <span>Total Processes</span>
          <h2>{processes.length}</h2>
        </div>

        <div className="process-stat-card">
          <span>Active Processes</span>
          <h2>{activeCount}</h2>
        </div>

        <div className="process-stat-card">
          <span>Inactive Processes</span>
          <h2>{processes.length - activeCount}</h2>
        </div>
      </div>

      {showForm && (
        <form className="process-form" onSubmit={handleSave}>
          <h3>{editingId ? "Edit Process" : "Add New Process"}</h3>

          <div className="process-form-grid">
            <input
              name="name"
              placeholder="Process name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="code"
              placeholder="Process code (example: CS)"
              value={form.code}
              onChange={handleChange}
              required
            />

            <input
              name="description"
              placeholder="Short process description"
              value={form.description}
              onChange={handleChange}
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <label>
              Minimum Employees Required
              <input
                type="number"
                name="minimumCoverage"
                min="1"
                max="30"
                value={form.minimumCoverage}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="staffing-by-day">
            <h4>Specific Day Staffing (Optional)</h4>
            <p>
              Set a different minimum for selected weekdays.
              Leave blank to use the general minimum.
            </p>

            <div className="process-form-grid">
              {weekdays.map((day) => (
                <label key={day}>
                  {day}
                  <input
                    type="number"
                    name={day}
                    min="1"
                    max="30"
                    placeholder={`Default: ${form.minimumCoverage}`}
                    value={form.staffingByDay?.[day] ?? ""}
                    onChange={handleChange}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="process-form-actions">
            <button
              type="button"
              className="process-cancel-btn"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>

            <button type="submit" className="process-primary-btn">
              {editingId ? "Update Process" : "Save Process"}
            </button>
          </div>
        </form>
      )}

      <div className="process-table-panel">
        <div className="process-table-heading">
          <div>
            <h3>All Processes</h3>
            <p>{filteredProcesses.length} processes found</p>
          </div>

          <input
            className="process-search"
            placeholder="Search processes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="process-table-wrapper">
          <table className="process-table">
            <thead>
              <tr>
                <th>PROCESS</th>
                <th>CODE</th>
                <th>DESCRIPTION</th>
                <th>MINIMUM STAFF</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredProcesses.map((process) => (
                <tr key={process.id}>
                  <td><strong>{process.name}</strong></td>
                  <td>
                    <span className="process-code">{process.code}</span>
                  </td>
                  <td>{process.description}</td>
                  <td>{process.minimumCoverage ?? 1} employee(s)</td>
                  <td>
                    <span
                      className={`process-status ${process.status.toLowerCase()}`}
                    >
                      {process.status}
                    </span>
                  </td>
                  <td>
                    <div className="process-actions">
                      <button onClick={() => handleEdit(process)}>
                        Edit
                      </button>
                      <button
                        className="delete-process"
                        onClick={() => handleDelete(process.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProcesses.length === 0 && (
                <tr>
                  <td colSpan="6" className="process-empty">
                    No processes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="process-demo-note">
        Configure general and weekday-specific staffing requirements.
        The roster generator uses these values during staffing validation.
      </p>
    </div>
  );
}

export default Processes;

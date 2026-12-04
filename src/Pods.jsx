
import { useState } from "react";
import "./Pods.css";

const initialPods = [
  {
    id: 1,
    name: "Pod A",
    lead: "Aarav Sharma",
    description: "Customer support operations",
    status: "Active",
  },
  {
    id: 2,
    name: "Pod B",
    lead: "Priya Patel",
    description: "Order and cart operations",
    status: "Active",
  },
  {
    id: 3,
    name: "Pod C",
    lead: "Rahul Verma",
    description: "Retention operations",
    status: "Active",
  },
  {
    id: 4,
    name: "Pod D",
    lead: "Sneha Joshi",
    description: "Delivery and NDR operations",
    status: "Active",
  },
  {
    id: 5,
    name: "Pod E",
    lead: "Rohan Mehta",
    description: "General brand operations",
    status: "Active",
  },
];

function Pods({ pods, setPods }) {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    lead: "",
    description: "",
    status: "Active",
  };

  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const duplicate = pods.some(
      (pod) =>
        pod.name.toLowerCase() === form.name.trim().toLowerCase() &&
        pod.id !== editingId
    );

    if (duplicate) {
      alert("This pod name already exists.");
      return;
    }

    const cleanForm = {
      ...form,
      name: form.name.trim(),
      lead: form.lead.trim(),
    };

    if (editingId) {
      setPods(
        pods.map((pod) =>
          pod.id === editingId
            ? { ...cleanForm, id: editingId }
            : pod
        )
      );
    } else {
      setPods([
        ...pods,
        { ...cleanForm, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (pod) => {
    setForm({
      name: pod.name,
      lead: pod.lead,
      description: pod.description,
      status: pod.status,
    });

    setEditingId(pod.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this pod?")) {
      setPods(pods.filter((pod) => pod.id !== id));
    }
  };

  const filteredPods = pods.filter((pod) =>
    `${pod.name} ${pod.lead}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = pods.filter(
    (pod) => pod.status === "Active"
  ).length;

  return (
    <div className="pods-page">
      <div className="pods-heading">
        <div>
          <h2>Pod Directory</h2>
          <p>Organize employees into operational teams and assign pod leads.</p>
        </div>

        <button
          className="pod-primary-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Pod
        </button>
      </div>

      <div className="pod-stats">
        <div className="pod-stat-card">
          <span>Total Pods</span>
          <h2>{pods.length}</h2>
        </div>

        <div className="pod-stat-card">
          <span>Active Pods</span>
          <h2>{activeCount}</h2>
        </div>

        <div className="pod-stat-card">
          <span>Inactive Pods</span>
          <h2>{pods.length - activeCount}</h2>
        </div>
      </div>

      {showForm && (
        <form className="pod-form" onSubmit={handleSave}>
          <h3>{editingId ? "Edit Pod" : "Add New Pod"}</h3>

          <div className="pod-form-grid">
            <input
              name="name"
              placeholder="Pod name (example: Pod F)"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="lead"
              placeholder="Pod lead name"
              value={form.lead}
              onChange={handleChange}
              required
            />

            <input
              name="description"
              placeholder="Pod description"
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
          </div>

          <div className="pod-form-actions">
            <button
              type="button"
              className="pod-cancel-btn"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>

            <button type="submit" className="pod-primary-btn">
              {editingId ? "Update Pod" : "Save Pod"}
            </button>
          </div>
        </form>
      )}

      <div className="pod-table-panel">
        <div className="pod-table-heading">
          <div>
            <h3>All Pods</h3>
            <p>{filteredPods.length} pods found</p>
          </div>

          <input
            className="pod-search"
            placeholder="Search pods or pod leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="pod-table-wrapper">
          <table className="pod-table">
            <thead>
              <tr>
                <th>POD</th>
                <th>POD LEAD</th>
                <th>DESCRIPTION</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredPods.map((pod) => (
                <tr key={pod.id}>
                  <td><strong>{pod.name}</strong></td>
                  <td>{pod.lead}</td>
                  <td>{pod.description}</td>
                  <td>
                    <span className={`pod-status ${pod.status.toLowerCase()}`}>
                      {pod.status}
                    </span>
                  </td>
                  <td>
                    <div className="pod-actions">
                      <button onClick={() => handleEdit(pod)}>
                        Edit
                      </button>
                      <button
                        className="delete-pod"
                        onClick={() => handleDelete(pod.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPods.length === 0 && (
                <tr>
                  <td colSpan="5" className="pod-empty">
                    No pods found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="pod-demo-note">
        Sample pod records. Pod leads will be linked to actual employee records
        when we connect the database.
      </p>
    </div>
  );
}

export default Pods;

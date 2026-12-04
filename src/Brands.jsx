
import { useState } from "react";
import "./Brands.css";

function Brands({ brands, setBrands }) {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    client: "",
    staffing: "Single Resource",
    calendar: "365 Days",
    status: "Active",
  };

  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.client.trim()) {
      alert("Please enter the brand name and client name.");
      return;
    }

    if (editingId) {
      setBrands((previous) =>
        previous.map((brand) =>
          brand.id === editingId ? { ...form, id: editingId } : brand
        )
      );
    } else {
      setBrands((previous) => [
        ...previous,
        { ...form, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (brand) => {
    setForm({
      name: brand.name,
      client: brand.client,
      staffing: brand.staffing,
      calendar: brand.calendar,
      status: brand.status,
    });

    setEditingId(brand.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      setBrands((previous) =>
        previous.filter((brand) => brand.id !== id)
      );
    }
  };

  const filteredBrands = brands.filter((brand) =>
    `${brand.name} ${brand.client}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const singleCount = brands.filter(
    (brand) => brand.staffing === "Single Resource"
  ).length;

  const multiCount = brands.filter(
    (brand) => brand.staffing === "Multiple Resources"
  ).length;

  return (
    <div className="brands-page">
      <div className="brands-heading">
        <div>
          <h2>Brand Directory</h2>
          <p>Manage client brands and their operational requirements.</p>
        </div>

        <button
          className="brand-primary-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Brand
        </button>
      </div>

      <div className="brand-stats">
        <div className="brand-stat-card">
          <span>Total Brands</span>
          <h2>{brands.length}</h2>
        </div>

        <div className="brand-stat-card">
          <span>Single Resource Brands</span>
          <h2>{singleCount}</h2>
        </div>

        <div className="brand-stat-card">
          <span>Multi Resource Brands</span>
          <h2>{multiCount}</h2>
        </div>
      </div>

      {showForm && (
        <form className="brand-form" onSubmit={handleSave}>
          <h3>{editingId ? "Edit Brand" : "Add New Brand"}</h3>

          <div className="brand-form-grid">
            <input
              name="name"
              placeholder="Brand name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="client"
              placeholder="Client / Company name"
              value={form.client}
              onChange={handleChange}
              required
            />

            <select
              name="staffing"
              value={form.staffing}
              onChange={handleChange}
            >
              <option>Single Resource</option>
              <option>Multiple Resources</option>
            </select>

            <select
              name="calendar"
              value={form.calendar}
              onChange={handleChange}
            >
              <option>365 Days</option>
              <option>Public Holidays Off</option>
              <option>Sundays & Holidays Off</option>
            </select>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="brand-form-actions">
            <button
              type="button"
              className="brand-cancel-btn"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>

            <button type="submit" className="brand-primary-btn">
              {editingId ? "Update Brand" : "Save Brand"}
            </button>
          </div>
        </form>
      )}

      <div className="brand-table-panel">
        <div className="brand-table-heading">
          <div>
            <h3>All Brands</h3>
            <p>{filteredBrands.length} brands found</p>
          </div>

          <input
            className="brand-search"
            placeholder="Search brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="brand-table-wrapper">
          <table className="brand-table">
            <thead>
              <tr>
                <th>BRAND</th>
                <th>CLIENT</th>
                <th>STAFFING MODEL</th>
                <th>OPERATING CALENDAR</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredBrands.map((brand) => (
                <tr key={brand.id}>
                  <td><strong>{brand.name}</strong></td>
                  <td>{brand.client}</td>
                  <td>
                    <span className="staffing-tag">{brand.staffing}</span>
                  </td>
                  <td>{brand.calendar}</td>
                  <td>
                    <span className={`brand-status ${brand.status.toLowerCase()}`}>
                      {brand.status}
                    </span>
                  </td>
                  <td>
                    <div className="brand-actions">
                      <button onClick={() => handleEdit(brand)}>Edit</button>
                      <button
                        className="delete-brand"
                        onClick={() => handleDelete(brand.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredBrands.length === 0 && (
                <tr>
                  <td colSpan="6" className="brand-empty">
                    No brands found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="brand-demo-note">
        Sample brand data for RosterIQ. Employee assignments and process-level
        coverage will be configured in the upcoming modules.
      </p>
    </div>
  );
}

export default Brands;

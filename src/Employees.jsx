
import { useState } from "react";
import "./Employees.css";

function Employees({ employees, setEmployees }) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Customer Support",
    pod: "Pod A",
  });

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.role} ${employee.pod}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleSubmit(e) {
    e.preventDefault();

    const newEmployee = {
      id: Date.now(),
      ...form,
      status: "Active",
    };

    setEmployees((previous) => [...previous, newEmployee]);

    setForm({
      name: "",
      email: "",
      role: "Customer Support",
      pod: "Pod A",
    });

    setShowForm(false);
  }

  function deleteEmployee(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmed) {
      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );
    }
  }

  return (
    <div className="employee-page">
      <div className="employee-heading">
        <div>
          <h2>Employee Directory</h2>
          <p>Manage your workforce and employee information.</p>
        </div>

        <button
          className="add-employee-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Employee
        </button>
      </div>

      <div className="employee-stats">
        <div className="employee-stat">
          <span>Total Employees</span>
          <strong>{employees.length}</strong>
        </div>

        <div className="employee-stat">
          <span>Active Employees</span>
          <strong>
            {employees.filter((e) => e.status === "Active").length}
          </strong>
        </div>

        <div className="employee-stat">
          <span>Inactive Employees</span>
          <strong>
            {employees.filter((e) => e.status === "Inactive").length}
          </strong>
        </div>
      </div>

      {showForm && (
        <form className="employee-form" onSubmit={handleSubmit}>
          <h3>Add New Employee</h3>

          <div className="form-grid">
            <input
              placeholder="Employee full name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <select
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option>Customer Support</option>
              <option>Abandoned Cart</option>
              <option>Retention</option>
              <option>NDR Management</option>
              <option>Other Operations</option>
            </select>

            <select
              value={form.pod}
              onChange={(e) =>
                setForm({ ...form, pod: e.target.value })
              }
            >
              <option>Pod A</option>
              <option>Pod B</option>
              <option>Pod C</option>
              <option>Pod D</option>
              <option>Pod E</option>
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button type="submit" className="add-employee-btn">
              Save Employee
            </button>
          </div>
        </form>
      )}

      <div className="employee-table-panel">
        <div className="employee-table-heading">
          <div>
            <h3>All Employees</h3>
            <p>{filteredEmployees.length} employees found</p>
          </div>

          <input
            className="employee-search"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-scroll">
          <table className="employee-table">
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>PROCESS / ROLE</th>
                <th>OPERATIONAL POD</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <strong>{employee.name}</strong>
                    <small>{employee.email}</small>
                  </td>

                  <td>{employee.role}</td>
                  <td>{employee.pod}</td>

                  <td>
                    <span
                      className={`employee-status ${employee.status.toLowerCase()}`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteEmployee(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-table">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Employees;

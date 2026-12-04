
import { useState } from "react";
import "./Allocations.css";

function Allocations({
  employees,
  brands,
  processes,
  pods,
  allocations,
  setAllocations,
}) {
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    employee: "",
    brand: "",
    process: "",
    pod: "",
    resourceType: "Primary",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const alreadyExists = allocations.some(
      (item) =>
        item.employee === form.employee &&
        item.brand === form.brand &&
        item.process === form.process
    );

    if (alreadyExists) {
      alert("This allocation already exists!");
      return;
    }

    const newAllocation = {
      id: `allocation-${Date.now()}`,
      employee: form.employee,
      brand: form.brand,
      process: form.process,
      pod: form.pod,
      resourceType: form.resourceType,
    };

    setAllocations((previous) => [...previous, newAllocation]);

    setForm({
      employee: "",
      brand: "",
      process: "",
      pod: "",
      resourceType: "Primary",
    });

    setShowForm(false);
    alert("Allocation added successfully!");
  };

  const generateSampleAllocations = () => {
    if (allocations.length > 0) {
      const confirmReplace = window.confirm(
        "Replace existing allocations with new sample allocations?"
      );

      if (!confirmReplace) return;
    }

    const activeEmployees = employees.filter(
      (employee) => employee.status === "Active"
    );

    const activeBrands = brands.filter(
      (brand) => brand.status === "Active"
    );

    const activeProcesses = processes.filter(
      (process) => process.status === "Active"
    );

    const newAllocations = [];
    let employeeIndex = 0;

    activeBrands.forEach((brand) => {
      const resourceCount =
        brand.staffing === "Multiple Resources" ? 3 : 2;

      const selectedEmployees = [];

      for (let i = 0; i < resourceCount; i++) {
        if (activeEmployees.length === 0) break;

        const employee =
          activeEmployees[employeeIndex % activeEmployees.length];

        selectedEmployees.push(employee);
        employeeIndex++;
      }

      selectedEmployees.forEach((employee, index) => {
        activeProcesses.forEach((process) => {
          newAllocations.push({
            id: `${brand.id}-${employee.id}-${process.id}`,
            employee: employee.name,
            brand: brand.name,
            process: process.name,
            pod: employee.pod || pods[0]?.name || "",
            resourceType: index === 0 ? "Primary" : "Backup",
          });
        });
      });
    });

    setAllocations(newAllocations);
    alert("Generated allocations: " + newAllocations.length);
  };

  const assignedEmployees = new Set(
    allocations.map((item) => item.employee)
  );

  return (
    <div className="allocations-page">
      <div className="page-header">
        <div>
          <h1>Resource Allocations</h1>
          <p>Manage employee assignments across brands and processes.</p>
        </div>

        <div>
          <button
            className="add-allocation-btn"
            onClick={generateSampleAllocations}
          >
            Generate Sample Allocations
          </button>

          <button
            className="add-allocation-btn"
            onClick={() => setShowForm(!showForm)}
          >
            + Add Allocation
          </button>
        </div>
      </div>

      <div className="allocation-stats">
        <div className="allocation-card">
          <h3>Total Allocations</h3>
          <h2>{allocations.length}</h2>
        </div>

        <div className="allocation-card">
          <h3>Assigned Employees</h3>
          <h2>{assignedEmployees.size}</h2>
        </div>

        <div className="allocation-card">
          <h3>Unassigned Employees</h3>
          <h2>{employees.length - assignedEmployees.size}</h2>
        </div>
      </div>

      {showForm && (
        <form className="allocation-form" onSubmit={handleSubmit}>
          <h3>Create New Allocation</h3>

          <label>Employee Name</label>
          <select
            value={form.employee}
            onChange={(e) =>
              setForm({ ...form, employee: e.target.value })
            }
            required
          >
            <option value="">Select Employee</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.name}>
                {employee.name}
              </option>
            ))}
          </select>

          <label>Brand</label>
          <select
            value={form.brand}
            onChange={(e) =>
              setForm({ ...form, brand: e.target.value })
            }
            required
          >
            <option value="">Select Brand</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.name}>
                {brand.name} ({brand.staffing})
              </option>
            ))}
          </select>

          <label>Process</label>
          <select
            value={form.process}
            onChange={(e) =>
              setForm({ ...form, process: e.target.value })
            }
            required
          >
            <option value="">Select Process</option>
            {processes.map((process) => (
              <option key={process.id} value={process.name}>
                {process.name}
              </option>
            ))}
          </select>

          <label>Pod</label>
          <select
            value={form.pod}
            onChange={(e) =>
              setForm({ ...form, pod: e.target.value })
            }
            required
          >
            <option value="">Select Pod</option>
            {pods.map((pod) => (
              <option key={pod.id} value={pod.name}>
                {pod.name}
              </option>
            ))}
          </select>

          <label>Resource Type</label>
          <select
            value={form.resourceType}
            onChange={(e) =>
              setForm({ ...form, resourceType: e.target.value })
            }
            required
          >
            <option value="Primary">Primary</option>
            <option value="Backup">Backup</option>
          </select>

          <button type="submit" className="add-allocation-btn">
            Save Allocation
          </button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="allocation-table">
        <h3>Employee Allocation List</h3>

        {allocations.length === 0 ? (
          <p>No allocations added yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Brand</th>
                  <th>Process</th>
                  <th>Pod</th>
                  <th>Resource Type</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {allocations.map((item) => (
                  <tr key={item.id}>
                    <td>{item.employee}</td>
                    <td>{item.brand}</td>
                    <td>{item.process}</td>
                    <td>{item.pod}</td>
                    <td>{item.resourceType || "Not Set"}</td>
                    <td>
                      <button
                        className="delete-allocation"
                        onClick={() =>
                          setAllocations((previous) =>
                            previous.filter((a) => a.id !== item.id)
                          )
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Allocations;


import { useState } from "react";
import { generateRoster, validateRoster } from "./utils/rosterEngine";
import "./Roster.css";

function Roster({
  employees,
  brands,
  processes,
  allocations,
  availability,
  leaves,
  holidays,
  conflicts,
  setConflicts,
  rosterApproval,
  setRosterApproval,
}) {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(today.getFullYear());
  const [roster, setRoster] = useState([]);
  const [generated, setGenerated] = useState(false);

  const [employeeFilter, setEmployeeFilter] = useState("All");
  const [brandFilter, setBrandFilter] = useState("All");
  const [processFilter, setProcessFilter] = useState("All");
  const [podFilter, setPodFilter] = useState("All");

  const [editingKey, setEditingKey] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState("");

  const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  // Generate and validate monthly roster
  function handleGenerate() {
    const result = generateRoster({
      year,
      month,
      employees,
      brands,
      processes,
      allocations,
      availability,
      leaves,
      holidays,
    });

    const validationConflicts = validateRoster({
      roster: result.roster,
      employees,
      brands,
      processes,
      allocations,
      availability,
      leaves,
      holidays,
    });

    const allConflicts = [
      ...(result.conflicts || []),
      ...validationConflicts,
    ];

    setRoster(result.roster);
    setConflicts(allConflicts);
    setRosterApproval("Draft");
    setGenerated(true);
    setEditingKey(null);

    if (allConflicts.length > 0) {
      alert(
        `Roster generated with ${allConflicts.length} conflict(s). Please review the conflict table.`
      );
    } else {
      alert("Roster generated successfully. No conflicts detected!");
    }
  }

  const allAssignments = roster.flatMap((day) =>
    day.assignments.map((assignment, index) => ({
      ...assignment,
      date: day.date,
      day: day.day,
      status: day.status,
      originalIndex: index,
    }))
  );

  const filteredAssignments = allAssignments.filter((item) => {
    return (
      (employeeFilter === "All" || item.employee === employeeFilter) &&
      (brandFilter === "All" || item.brand === brandFilter) &&
      (processFilter === "All" || item.process === processFilter) &&
      (podFilter === "All" || item.pod === podFilter)
    );
  });

  const workingDays = roster.filter(
    (day) => day.assignments.length > 0
  ).length;

  function resetFilters() {
    setEmployeeFilter("All");
    setBrandFilter("All");
    setProcessFilter("All");
    setPodFilter("All");
  }

  function startEditing(item) {
    setEditingKey(`${item.date}-${item.originalIndex}`);
    setSelectedEmployee(item.employee);
  }

  function cancelEditing() {
    setEditingKey(null);
    setSelectedEmployee("");
  }

  // Save manual roster changes and validate
  function saveEdit(item) {
    const updatedRoster = roster.map(day => {
      if (day.date !== item.date) return day;

      const updatedAssignments = day.assignments.map((assignment, index) => {
        if (index !== item.originalIndex) return assignment;

        const employee = employees.find(
          person => person.name === selectedEmployee
        );

        const allocation = allocations.find(
          record =>
            record.employee === selectedEmployee &&
            record.brand === assignment.brand &&
            record.process === assignment.process
        );

        return {
          ...assignment,
          employee: selectedEmployee,
          pod: allocation?.pod || employee?.pod || "",
          resourceType: allocation?.resourceType || assignment.resourceType,
        };
      });

      return { ...day, assignments: updatedAssignments };
    });

    const validationConflicts = validateRoster({
      roster: updatedRoster,
      employees,
      brands,
      processes,
      allocations,
      availability,
      leaves,
      holidays,
    });

    setRoster(updatedRoster);
    setConflicts(validationConflicts);
    setRosterApproval("Draft");
    cancelEditing();

    if (validationConflicts.length > 0) {
      alert(
        `Changes saved, but ${validationConflicts.length} roster conflict(s) were detected. Please review the conflict table.`
      );
    } else {
      alert("Roster updated successfully. No conflicts detected.");
    }
  }

  // Export filtered roster as CSV
  function exportCSV() {
    if (filteredAssignments.length === 0) {
      alert("No roster assignments available to export.");
      return;
    }

    const headers = [
      "Date", "Day", "Status", "Employee",
      "Brand", "Process", "Pod", "Resource Type",
    ];

    const rows = filteredAssignments.map((item) => [
      item.date,
      item.day,
      item.status,
      item.employee,
      item.brand,
      item.process,
      item.pod,
      item.resourceType || "Primary",
    ]);

    const csvContent = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `RosterIQ_${monthNames[month - 1]}_${year}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function approveRoster() {
    if (conflicts.length > 0) {
      alert("Please resolve all roster conflicts before approval.");
      return;
    }

    setRosterApproval("Approved");
  }

  return (
    <div className="roster-page">
      <div className="panel">
        <div className="panel-heading">
          <div>
            <h3>Monthly Roster Generator</h3>
            <p>Generate and manage employee work schedules.</p>
          </div>

          <span className="issue-count">
            {conflicts.length} Conflicts
          </span>
        </div>

        <div className="roster-controls">
          <div>
            <label>Month</label>
            <select
              value={month}
              onChange={e => setMonth(Number(e.target.value))}
            >
              {monthNames.map((name, index) => (
                <option key={name} value={index + 1}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Year</label>
            <select
              value={year}
              onChange={e => setYear(Number(e.target.value))}
            >
              {[2026, 2027, 2028].map(value => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <button className="primary-btn" onClick={handleGenerate}>
            Generate Monthly Roster
          </button>
        </div>

        <div className="roster-approval">
          <span>
            Approval Status: <strong>{rosterApproval}</strong>
          </span>

          <button
            className="primary-btn"
            onClick={approveRoster}
            disabled={
              !generated ||
              conflicts.length > 0 ||
              rosterApproval === "Approved"
            }
          >
            Approve Roster
          </button>
        </div>
      </div>

      {generated && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <span>Total Employees</span>
              <h2>{employees.length}</h2>
            </div>

            <div className="stat-card">
              <span>Working Days</span>
              <h2>{workingDays}</h2>
            </div>

            <div className="stat-card">
              <span>Total Assignments</span>
              <h2>{allAssignments.length}</h2>
            </div>

            <div className="stat-card">
              <span>Roster Conflicts</span>
              <h2>{conflicts.length}</h2>
            </div>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Roster Filters</h3>
                <p>
                  Filter assignments by employee, brand, process or pod.
                </p>
              </div>

              <button className="text-btn" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>

            <div className="roster-filters">
              <select
                value={employeeFilter}
                onChange={e => setEmployeeFilter(e.target.value)}
              >
                <option value="All">All Employees</option>
                {employees.map(item => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

              <select
                value={brandFilter}
                onChange={e => setBrandFilter(e.target.value)}
              >
                <option value="All">All Brands</option>
                {brands.map(item => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

              <select
                value={processFilter}
                onChange={e => setProcessFilter(e.target.value)}
              >
                <option value="All">All Processes</option>
                {processes.map(item => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

              <select
                value={podFilter}
                onChange={e => setPodFilter(e.target.value)}
              >
                <option value="All">All Pods</option>
                {[...new Set(employees.map(item => item.pod).filter(Boolean))].map(pod => (
                  <option key={pod} value={pod}>
                    {pod}
                  </option>
                ))}
              </select>
            </div>

            <button className="primary-btn" onClick={exportCSV}>
              Export CSV
            </button>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Employee</th>
                    <th>Brand</th>
                    <th>Process</th>
                    <th>Pod</th>
                    <th>Resource Type</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAssignments.length === 0 ? (
                    <tr>
                      <td colSpan="8">No assignments found.</td>
                    </tr>
                  ) : (
                    filteredAssignments.map(item => {
                      const key = `${item.date}-${item.originalIndex}`;
                      const isEditing = editingKey === key;

                      return (
                        <tr key={key}>
                          <td>{item.date}</td>
                          <td>{item.day}</td>

                          <td>
                            {isEditing ? (
                              <select
                                value={selectedEmployee}
                                onChange={e => setSelectedEmployee(e.target.value)}
                              >
                                {employees
                                  .filter(employee =>
                                    allocations.some(allocation =>
                                      allocation.employee === employee.name &&
                                      allocation.brand === item.brand &&
                                      allocation.process === item.process
                                    )
                                  )
                                  .map(employee => (
                                    <option
                                      key={employee.id}
                                      value={employee.name}
                                    >
                                      {employee.name}
                                    </option>
                                  ))}
                              </select>
                            ) : (
                              item.employee
                            )}
                          </td>

                          <td>{item.brand}</td>
                          <td>{item.process}</td>
                          <td>{item.pod}</td>
                          <td>{item.resourceType}</td>

                          <td>
                            {isEditing ? (
                              <>
                                <button
                                  className="primary-btn"
                                  onClick={() => saveEdit(item)}
                                >
                                  Save
                                </button>

                                <button
                                  className="text-btn"
                                  onClick={cancelEditing}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                className="text-btn"
                                onClick={() => startEditing(item)}
                              >
                                Edit
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="panel">
            <h3>Roster Conflict Validation</h3>

            {conflicts.length === 0 ? (
              <p>No conflicts detected in this generated roster.</p>
            ) : (
              <div className="table-container">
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
                    {conflicts.map((item, index) => (
                      <tr key={index}>
                        <td>{item.date}</td>
                        <td>{item.brand}</td>
                        <td>{item.process}</td>
                        <td>{item.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Roster;

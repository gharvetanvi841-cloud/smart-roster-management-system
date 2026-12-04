
import { useState } from "react";
import "./LeaveManagement.css";

function LeaveManagement({ employees, leaves, setLeaves }) {

  const [form, setForm] = useState({
    employee: "",
    leaveType: "Planned Leave",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.endDate < form.startDate) {
      alert("End date cannot be before start date.");
      return;
    }

    const employee = employees.find(
      (item) => String(item.id) === form.employee
    );

    if (!employee) return;

    setLeaves((previous) => [
      ...previous,
      {
        ...form,
        employee: employee.name,
        id: Date.now(),
        status: "Pending",
      },
    ]);

    setForm({
      employee: "",
      leaveType: "Planned Leave",
      startDate: "",
      endDate: "",
      reason: "",
    });
  };

  const updateStatus = (id, status) => {
    setLeaves((previous) =>
      previous.map((leave) =>
        leave.id === id ? { ...leave, status } : leave
      )
    );
  };

  const deleteLeave = (id) => {
    setLeaves((previous) =>
      previous.filter((leave) => leave.id !== id)
    );
  };

  return (
    <div className="leave-page">
      <h2>Leave & Holiday Management</h2>
      <p>Manage employee leaves and compensatory offs.</p>

      <div className="leave-stats">
        <div><span>Total Requests</span><h2>{leaves.length}</h2></div>
        <div><span>Pending</span><h2>{leaves.filter(l => l.status === "Pending").length}</h2></div>
        <div><span>Approved</span><h2>{leaves.filter(l => l.status === "Approved").length}</h2></div>
      </div>

      <form className="leave-form" onSubmit={handleSubmit}>
        <h3>Add Leave / Comp-off Request</h3>

        <label>Employee</label>
        <select
          value={form.employee}
          onChange={(e) => setForm({ ...form, employee: e.target.value })}
          required
        >
          <option value="">Select Employee</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </select>

        <label>Leave Type</label>
        <select
          value={form.leaveType}
          onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
        >
          <option>Planned Leave</option>
          <option>Emergency Leave</option>
          <option>Comp-off</option>
        </select>

        <label>Start Date</label>
        <input
          type="date"
          value={form.startDate}
          onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          required
        />

        <label>End Date</label>
        <input
          type="date"
          min={form.startDate || undefined}
          value={form.endDate}
          onChange={(e) => setForm({ ...form, endDate: e.target.value })}
          required
        />

        <label>Reason</label>
        <input
          type="text"
          placeholder="Enter reason"
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
          required
        />

        <button type="submit">Submit Request</button>
      </form>

      <div className="leave-table">
        <h3>Leave Requests</h3>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>Start</th>
                <th>End</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.employee}</td>
                  <td>{leave.leaveType}</td>
                  <td>{leave.startDate}</td>
                  <td>{leave.endDate}</td>
                  <td>{leave.reason}</td>
                  <td>{leave.status}</td>
                  <td>
                    {leave.status === "Pending" && (
                      <>
                        <button type="button" onClick={() => updateStatus(leave.id, "Approved")}>Approve</button>
                        <button type="button" onClick={() => updateStatus(leave.id, "Rejected")}>Reject</button>
                      </>
                    )}
                    <button type="button" onClick={() => deleteLeave(leave.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {leaves.length === 0 && <p>No leave requests yet.</p>}
      </div>
    </div>
  );
}

export default LeaveManagement;

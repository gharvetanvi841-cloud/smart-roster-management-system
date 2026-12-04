
import { useEffect, useState } from "react";
import "./Availability.css";

function Availability({ employees, availability, setAvailability }) {

  const [form, setForm] = useState({
    employee: "",
    weeklyOff: "Sunday",
    status: "Available",
    shift: "General",
  });

  // Automatically include newly added employees.
  useEffect(() => {
    setAvailability((previous) => {
      const existingIds = new Set(previous.map((item) => item.id));

      const newEmployees = employees
        .filter((employee) => !existingIds.has(employee.id))
        .map((employee) => ({
          id: employee.id,
          employee: employee.name,
          weeklyOff: "Sunday",
          status: "Available",
          shift: "General",
        }));

      return [...previous, ...newEmployees];
    });
  }, [employees]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedEmployee = employees.find(
      (employee) => String(employee.id) === String(form.employee)
    );

    if (!selectedEmployee) return;

    setAvailability((previous) =>
      previous.map((item) =>
        item.id === selectedEmployee.id
          ? {
              ...item,
              weeklyOff: form.weeklyOff,
              status: form.status,
              shift: form.shift,
            }
          : item
      )
    );

    setForm({
      employee: "",
      weeklyOff: "Sunday",
      status: "Available",
      shift: "General",
    });
  };

const autoAssignWeeklyOffs = () => {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  setAvailability((previous) =>
    previous.map((item, index) => ({
      ...item,
      weeklyOff: days[index % 7],
    }))
  );

  alert("Weekly offs distributed successfully!");
};


  const availableCount = availability.filter(
    (item) => item.status === "Available"
  ).length;

  const unavailableCount = availability.length - availableCount;

  return (
    <div className="availability-page">
      <div className="availability-heading">
        <div>
          <h2>Employee Availability</h2>
          <p>Manage weekly offs, working shifts and employee availability.</p>
        </div>
      </div>

      <div className="availability-stats">
        <div className="availability-card">
          <span>Total Employees</span>
          <h2>{availability.length}</h2>
        </div>

        <div className="availability-card">
          <span>Available</span>
          <h2>{availableCount}</h2>
        </div>

        <div className="availability-card">
          <span>Unavailable</span>
          <h2>{unavailableCount}</h2>
        </div>
      </div>

      <form className="availability-form" onSubmit={handleSubmit}>
        <h3>Update Employee Schedule</h3>

        <div className="availability-fields">
          <div>
            <label>Employee</label>
            <select
              value={form.employee}
              onChange={(e) =>
                setForm({ ...form, employee: e.target.value })
              }
              required
            >
              <option value="">Select Employee</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Weekly Off</label>
            <select
              value={form.weeklyOff}
              onChange={(e) =>
                setForm({ ...form, weeklyOff: e.target.value })
              }
            >
              {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day) => (
                <option key={day}>{day}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Availability</label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option>Available</option>
              <option>Unavailable</option>
            </select>
          </div>

          <div>
            <label>Working Shift</label>
            <select
              value={form.shift}
              onChange={(e) =>
                setForm({ ...form, shift: e.target.value })
              }
            >
              <option>General</option>
              <option>Morning</option>
              <option>Evening</option>
              <option>Night</option>
            </select>
          </div>
        </div>

        <button type="submit" className="availability-save">
          Save Schedule
        </button>
        <button
  type="button"
  className="availability-save"
  onClick={autoAssignWeeklyOffs}
>
  Auto Assign Weekly Offs
</button>
      </form>

      <div className="availability-table">
        <h3>Employee Availability List</h3>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Weekly Off</th>
                <th>Availability</th>
                <th>Shift</th>
              </tr>
            </thead>

            <tbody>
              {availability.map((item) => (
                <tr key={item.id}>
                  <td>{item.employee}</td>
                  <td>{item.weeklyOff}</td>
                  <td>
                    <span className={`availability-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>{item.shift}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {availability.length === 0 && (
          <p>No employees available. Add employees first.</p>
        )}
      </div>
    </div>
  );
}

export default Availability;

import { useState } from "react";
import "./Holidays.css";

function Holidays({ holidays, setHolidays }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (holidays.some((holiday) => holiday.date === form.date)) {
      alert("A holiday already exists on this date.");
      return;
    }

    setHolidays((previous) => [
      ...previous,
      { ...form, id: Date.now() },
    ]);

    setForm({ name: "", date: "", description: "" });
  };

  const deleteHoliday = (id) => {
    setHolidays((previous) =>
      previous.filter((holiday) => holiday.id !== id)
    );
  };

  return (
    <div className="holidays-page">
      <h2>Public Holiday Calendar</h2>
      <p>Manage public holidays that should be excluded from roster scheduling.</p>

      <div className="holiday-count">
        <span>Total Public Holidays</span>
        <h2>{holidays.length}</h2>
      </div>

      <form className="holiday-form" onSubmit={handleSubmit}>
        <h3>Add Public Holiday</h3>

        <label>Holiday Name</label>
        <input
          type="text"
          placeholder="Example: Republic Day"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <label>Holiday Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />

        <label>Description</label>
        <input
          type="text"
          placeholder="Optional description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button type="submit">Add Holiday</button>
      </form>

      <div className="holiday-list">
        <h3>Holiday List</h3>

        {holidays.length === 0 ? (
          <p>No public holidays added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Holiday</th>
                <th>Date</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {holidays
                .slice()
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((holiday) => (
                  <tr key={holiday.id}>
                    <td>{holiday.name}</td>
                    <td>{holiday.date}</td>
                    <td>{holiday.description || "—"}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => deleteHoliday(holiday.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Holidays;
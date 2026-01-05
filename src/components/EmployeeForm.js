import { useState, useEffect } from "react";

export default function EmployeeForm({ onSave, editing }) {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    state: "",
    active: true,
    image: ""
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleImage = (e) => {
    const reader = new FileReader();
    reader.onload = () => setForm({ ...form, image: reader.result });
    reader.readAsDataURL(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.gender) return alert("Fill required fields");
    onSave(form);
    setForm({ name: "", gender: "", dob: "", state: "", active: true, image: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <input placeholder="Full Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <select value={form.gender}
        onChange={e => setForm({ ...form, gender: e.target.value })}>
        <option value="">Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input type="date" value={form.dob}
        onChange={e => setForm({ ...form, dob: e.target.value })} />

      <select value={form.state}
        onChange={e => setForm({ ...form, state: e.target.value })}>
        <option value="">Select State</option>
        <option>Telangana</option>
        <option>Karnataka</option>
        <option>Tamil Nadu</option>
      </select>

      <input type="file" onChange={handleImage} />
      {form.image && <img src={form.image} alt="" className="preview" />}

      <label>
        <input type="checkbox" checked={form.active}
          onChange={() => setForm({ ...form, active: !form.active })} />
        Active
      </label>

      <button type="submit">Save</button>
    </form>
  );
}

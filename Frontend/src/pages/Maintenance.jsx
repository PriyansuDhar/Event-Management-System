import { useState } from "react";

export default function Maintenance() {
  const [duration, setDuration] = useState("6 months");
  const [active, setActive] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Membership Created");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Maintenance Module (Admin Only)</h2>

      <form onSubmit={handleSubmit}>
        <h3>Add Membership</h3>

        <input type="text" placeholder="Membership Number" required />
        <br /><br />

        <label>
          <input
            type="radio"
            value="6 months"
            checked={duration === "6 months"}
            onChange={(e) => setDuration(e.target.value)}
          />
          6 Months
        </label>

        <label>
          <input
            type="radio"
            value="1 year"
            checked={duration === "1 year"}
            onChange={(e) => setDuration(e.target.value)}
          />
          1 Year
        </label>

        <label>
          <input
            type="radio"
            value="2 years"
            checked={duration === "2 years"}
            onChange={(e) => setDuration(e.target.value)}
          />
          2 Years
        </label>

        <br /><br />

        <label>
          <input
            type="checkbox"
            checked={active}
            onChange={() => setActive(!active)}
          />
          Active Membership
        </label>

        <br /><br />

        <button type="submit">Save Membership</button>
      </form>
    </div>
  );
}

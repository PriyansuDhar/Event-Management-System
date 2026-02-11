import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Dashboard</h2>

      {role === "admin" && (
        <>
          <Link to="/maintenance">Maintenance Module</Link>
          <br /><br />
        </>
      )}

      <Link to="/reports">Reports</Link>
      <br /><br />

      <Link to="/transactions">Transactions</Link>
      <br /><br />

      <button onClick={logout}>Logout</button>
    </div>
  );
}

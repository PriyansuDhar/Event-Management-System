import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Admin Panel</h2>
      <p>Maintenance Menu (Admin Only)</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

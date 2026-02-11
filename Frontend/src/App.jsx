import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";

function AdminPage() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Admin Dashboard</h2>
      <p>Maintenance | Reports | Transactions</p>
    </div>
  );
}

function UserPage() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>User Dashboard</h2>
      <p>Reports | Transactions</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/user" element={<UserPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

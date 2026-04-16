import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Register from "./component/Register";
import Login from "./component/Login";
import Dashboard from "./component/Dashborad";
import AdminDashboard from "./component/Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

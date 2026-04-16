import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/pending-users");
    const data = await res.json();
    setUsers(data);
  };

  const approveUser = async (id) => {
    const res = await fetch(`http://localhost:5000/approve/${id}`, {
      method: "PUT"
    });
    const data = await res.json();
    alert(data.message);
    fetchUsers(); // refresh list
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Pending Users</h2>
      {users.length === 0 ? (
        <p>No pending users</p>
      ) : (
        users.map((user) => (
          <div key={user._id} className="flex justify-between items-center border p-2 mb-2">
            <p>{user.username} ({user.email})</p>
            <button
              onClick={() => approveUser(user._id)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Approve
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;

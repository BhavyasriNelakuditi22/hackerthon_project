import React, { useMemo, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function AdminPanel() {
  const { users, addUser, updateUserRole, currentUser } = useAuth();
  const [name, setName] = useState('');
  const [role, setRole] = useState('citizen');
  const [search, setSearch] = useState('');

  function create() {
    const trimmed = name.trim();
    if (!trimmed) {
      alert('Enter a valid name');
      return;
    }
    const id = 'u_' + Math.random().toString(36).slice(2, 9);
    addUser({ id, name: trimmed, role });
    setName('');
    setRole('citizen');
  }

  // Small summary for admin dashboard
  const stats = useMemo(() => {
    const base = { total: users.length, citizen: 0, politician: 0, moderator: 0, admin: 0 };
    users.forEach((u) => {
      if (base[u.role] !== undefined) base[u.role] += 1;
    });
    return base;
  }, [users]);

  // Filter users by search (name or role)
  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [users, search]);

  function handleRoleChange(user, nextRole) {
    // Optional safety: confirm when promoting to admin
    if (user.role !== 'admin' && nextRole === 'admin') {
      const ok = window.confirm(`Make "${user.name}" an admin?`);
      if (!ok) return;
    }

    // Optional: prevent changing your own role (for safety)
    if (currentUser && currentUser.id === user.id && user.role === 'admin' && nextRole !== 'admin') {
      alert('You cannot remove your own admin role.');
      return;
    }

    updateUserRole(user.id, nextRole);
  }

  return (
    <div className="page admin">
      <h2>Admin Panel</h2>
      <p className="read-the-docs">
        Manage users, roles, and get a quick overview of the system.
      </p>

      {/* Summary cards */}
      <section className="card admin-summary">
        <h3>Overview</h3>
        <div className="hero-right">
          <div className="stat">
            <h3>{stats.total}</h3>
            <small>Total Users</small>
          </div>
          <div className="stat">
            <h3>{stats.citizen}</h3>
            <small>Citizens</small>
          </div>
          <div className="stat">
            <h3>{stats.politician}</h3>
            <small>Politicians</small>
          </div>
          <div className="stat">
            <h3>{stats.moderator}</h3>
            <small>Moderators</small>
          </div>
          <div className="stat">
            <h3>{stats.admin}</h3>
            <small>Admins</small>
          </div>
        </div>
      </section>

      {/* Create user */}
      <section className="card">
        <h3>Create User</h3>
        <div className="form-actions">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="citizen">Citizen</option>
            <option value="politician">Politician</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
          </select>
          <button className="btn-primary-local" onClick={create}>
            Create
          </button>
        </div>
      </section>

      {/* Users list */}
      <section className="card">
        <h3>Users</h3>

        {/* search box */}
        <div className="form-actions" style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Search by name or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredUsers.length === 0 ? (
          <p>No users match this search.</p>
        ) : (
          <ul>
            {filteredUsers.map((u) => (
              <li key={u.id} style={{ marginBottom: '8px' }}>
                <strong>{u.name}</strong>{' '}
                <span className={`role-badge role-${u.role}`}>
                  {u.role}
                </span>
                <select
                  value={u.role}
                  onChange={(e) => handleRoleChange(u, e.target.value)}
                  style={{ marginLeft: '8px' }}
                >
                  <option value="citizen">Citizen</option>
                  <option value="politician">Politician</option>
                  <option value="moderator">Moderator</option>
                  <option value="admin">Admin</option>
                </select>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
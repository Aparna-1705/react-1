import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, useParams, useNavigate } from 'react-router-dom';

// Mock users data
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', bio: 'Frontend developer who loves React.' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', bio: 'Product designer and coffee enthusiast.' },
  { id: 3, name: 'Ali Khan', email: 'ali@example.com', bio: 'Backend engineer, Node.js fan.' },
  { id: 4, name: 'Priya Patel', email: 'priya@example.com', bio: 'Full-stack developer and traveler.' },
];

// Persistent Navigation bar
function NavBar() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">Product Listing App</div>
        <div className="links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
          <NavLink to="/users" className={({ isActive }) => (isActive ? 'active' : '')}>
            Users
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

// Home page
function Home() {
  return (
    <main className="container">
      <h1>Welcome!</h1>
      <p>This sample React app demonstrates multi-page routing with <code>react-router-dom</code>.</p>
      <div className="card-row">
        <div className="card">
          <h3>About the App</h3>
          <p>Navigate to the About page to learn more, or browse Users to see parameterized routes.</p>
          <NavLink to="/about" className="btn">About</NavLink>
        </div>
        <div className="card">
          <h3>Users</h3>
          <p>View a list of users and click any user to see their detail page (URL param).</p>
          <NavLink to="/users" className="btn">Users</NavLink>
        </div>
      </div>
    </main>
  );
}

// About page
function About() {
  return (
    <main className="container">
      <h1>About this App</h1>
      <p>
        This app is a small demonstration of client-side routing with React Router. It shows how to
        create a persistent navigation bar, highlight the active route, and use parameterized routes
        to render dynamic pages like <code>/users/:id</code>.
      </p>
      <NavLink to="/" className="btn">Back to Home</NavLink>
    </main>
  );
}

// Users list page
function Users() {
  return (
    <main className="container">
      <h1>Users</h1>
      <p>Click a user to view details.</p>
      <ul className="user-list">
        {users.map((u) => (
          <li key={u.id} className="user-item">
            <div>
              <strong>{u.name}</strong>
              <div className="muted">{u.email}</div>
            </div>
            <NavLink to={`/users/${u.id}`} className="link">View</NavLink>
          </li>
        ))}
      </ul>
    </main>
  );
}

// User detail page
function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const uid = Number(id);
  const user = users.find((u) => u.id === uid);

  if (!user) {
    return (
      <main className="container">
        <h1>User not found</h1>
        <p>No user exists with id: {id}</p>
        <button className="btn" onClick={() => navigate('/users')}>Back to Users</button>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>{user.name}</h1>
      <p className="muted">{user.email}</p>
      <p>{user.bio}</p>
      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={() => navigate(-1)}>Go Back</button>
        <button className="btn ghost" onClick={() => navigate('/users')}>Back to Users</button>
      </div>
    </main>
  );
}

// NotFound page
function NotFound() {
  return (
    <main className="container">
      <h1>404 — Not found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <NavLink to="/" className="btn">Home</NavLink>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <NavBar />
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="users">
            <Route index element={<Users />} />
            <Route path=":id" element={<UserDetail />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* Simple component-scoped CSS so this file is standalone */}
      <style>{`
        :root{ --accent:#4f46e5; --muted:#6b7280; --bg:#f8fafc }
        *{ box-sizing:border-box }
        body{ margin:0; font-family:Inter, Roboto, -apple-system, 'Segoe UI', system-ui, 'Helvetica Neue', Arial }
        .app-root{ min-height:100vh; background:var(--bg); color:#0f172a }
        .nav{ background:white; box-shadow:0 1px 0 rgba(2,6,23,0.06); position:sticky; top:0; z-index:20 }
        .nav-inner{ max-width:1000px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; padding:12px }
        .brand{ font-weight:700 }
        .links a{ margin-left:14px; text-decoration:none; padding:8px 10px; border-radius:8px }
        .links a.active{ background:rgba(79,70,229,0.1); color:var(--accent); font-weight:600 }
        .container{ max-width:1000px; margin:28px auto; padding:0 16px }
        h1{ margin:0 0 8px 0 }
        .muted{ color:var(--muted); font-size:0.95rem }
        .card-row{ display:flex; gap:16px; flex-wrap:wrap; margin-top:14px }
        .card{ background:white; padding:16px; border-radius:12px; box-shadow:0 4px 18px rgba(2,6,23,0.06); flex:1; min-width:220px }
        .btn{ display:inline-block; margin-top:12px; text-decoration:none; padding:8px 12px; background:var(--accent); color:white; border-radius:8px }
        .btn.ghost{ background:transparent; color:var(--accent); border:1px solid rgba(79,70,229,0.12); margin-left:8px }
        .user-list{ list-style:none; padding:0; margin:16px 0 0 0; display:flex; flex-direction:column; gap:10px }
        .user-item{ display:flex; justify-content:space-between; align-items:center; background:white; padding:12px 14px; border-radius:10px; box-shadow:0 6px 20px rgba(2,6,23,0.04) }
        .link{ text-decoration:none; padding:6px 8px; border-radius:8px; background:transparent; border:1px solid rgba(15,23,42,0.04) }

        /* Responsive */
        @media (max-width:600px){
          .nav-inner{ padding:10px }
          .links a{ margin-left:8px; padding:6px 8px }
          .card-row{ flex-direction:column }
        }
      `}</style>
    </BrowserRouter>
  );
}

import { Link, Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <div>
      <header className="p-4 ">
        <nav className="flex  gap-4">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}

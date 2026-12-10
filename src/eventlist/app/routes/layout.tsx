import React from 'react';
import { Link, Outlet } from 'react-router';

export default function Layout() {
  return (
    <div className="page mx-auto max-w-2xl px-5">
      <header className="navbar px-0 pt-5">
        <div className="flex-1 text-lg font-semibold tracking-tight">
          Event List
        </div>
        <Link className="btn btn-sm btn-outline" to="/events/submissions">
          + Submit an event
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

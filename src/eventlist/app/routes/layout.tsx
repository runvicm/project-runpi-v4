import React from 'react';
import { Outlet } from 'react-router';

export default function Layout() {
  return (
    <div className="page mx-auto max-w-2xl px-5">
      <header className="navbar px-0 pt-5">
        <div className="flex-1 text-lg font-semibold tracking-tight">
          Event List
        </div>
        <a className="btn btn-sm btn-outline" href="#">
          + Submit an event
        </a>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

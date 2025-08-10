"use client";
import { useState } from "react";
import { Menu } from "lucide-react";

export default function Header({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="container flex items-center justify-between py-3">
        <button className="btn btn-outline" onClick={() => setOpen(!open)}>
          <Menu size={18} />
        </button>
        <h1 className="text-lg font-semibold">{title}</h1>
        <div className="w-10" />
      </div>
      {open && (
        <div className="container pb-3">
          <div className="card p-3 grid gap-2">
            <a className="text-sm" href="/onboarding">Onboarding</a>
            <a className="text-sm" href="/login">Login</a>
            <a className="text-sm" href="/ajustes">Ajustes (demo)</a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dumbbell, ClipboardList, BarChart3, Users2, Salad } from "lucide-react";

export default function BottomNav() {
  const path = usePathname();
  const link = (href: string, label: string, Icon: any) => {
    const active = path === href;
    return (
      <Link href={href} className={`navlink ${active ? "navlink-active" : ""}`}>
        <Icon size={20} />
        <span>{label}</span>
      </Link>
    );
  };
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="container py-2 grid grid-cols-5 gap-2">
        {link("/hoy", "Hoy", Dumbbell)}
        {link("/plan", "Plan", ClipboardList)}
        {link("/progreso", "Progreso", BarChart3)}
        {link("/comunidad", "Comunidad", Users2)}
        {link("/nutricion", "Nutrición", Salad)}
      </div>
    </nav>
  );
}

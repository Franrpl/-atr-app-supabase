"use client";
import Header from "@/components/Header";
import { useApp } from "@/lib/store";

export default function AjustesPage() {
  const { profile, setProfile } = useApp();
  return (
    <main className="min-h-screen pb-24">
      <Header title="Ajustes" />
      <div className="container mt-4 grid gap-4">
        <div className="card p-4 grid gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Idioma</label>
              <select className="input" value={profile.idioma} onChange={(e)=>setProfile({idioma:e.target.value as any})}>
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </div>
            <div>
              <label className="label">Frecuencia</label>
              <input className="input" type="number" value={profile.frecuencia||3} onChange={(e)=>setProfile({frecuencia:parseInt(e.target.value)})} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

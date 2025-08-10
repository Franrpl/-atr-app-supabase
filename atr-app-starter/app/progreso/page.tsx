"use client";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useState } from "react";

export default function ProgresoPage() {
  const [tab, setTab] = useState<"marcas"|"volumen">("marcas");
  return (
    <main className="min-h-screen pb-24">
      <Header title="Progreso" />
      <div className="container mt-4 grid gap-4">
        <div className="card p-3 flex gap-2">
          <button className={`btn ${tab==='marcas'?'btn-primary':'btn-outline'}`} onClick={()=>setTab('marcas')}>Mejores marcas</button>
          <button className={`btn ${tab==='volumen'?'btn-primary':'btn-outline'}`} onClick={()=>setTab('volumen')}>Volumen</button>
        </div>
        {tab==='marcas' ? (
          <div className="card p-4">
            <h3 className="font-semibold mb-2">PRs (demo)</h3>
            <ul className="text-sm text-gray-700 list-disc pl-4">
              <li>Sentadilla con barra — 100 kg x 5</li>
              <li>Press banca — 80 kg x 3</li>
              <li>Peso muerto rumano — 110 kg x 6</li>
            </ul>
          </div>
        ):(
          <div className="card p-4">
            <h3 className="font-semibold mb-2">Volumen total semanal (demo)</h3>
            <p className="text-sm text-gray-600">Integraremos un gráfico aquí (Recharts) mostrando volumen por grupo muscular.</p>
          </div>
        )}
      </div>
      <BottomNav />
    </main>
  );
}

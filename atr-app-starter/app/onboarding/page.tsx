"use client";
import Header from "@/components/Header";
import { useApp, Nivel, Objetivo } from "@/lib/store";
import { useState } from "react";

export default function OnboardingPage() {
  const { profile, setProfile } = useApp();
  const [step, setStep] = useState(1);
  const [local, setLocal] = useState(profile);

  function next() {
    setProfile(local);
    setStep(step+1);
  }

  return (
    <main className="min-h-screen pb-24">
      <Header title="Onboarding" />
      <div className="container mt-6 grid gap-4">
        {step===1 && (
          <div className="card p-6 grid gap-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Nombre</label>
                <input className="input" value={local.nombre||""} onChange={(e)=>setLocal({...local, nombre:e.target.value})} />
              </div>
              <div>
                <label className="label">Idioma</label>
                <select className="input" value={local.idioma} onChange={(e)=>setLocal({...local, idioma:e.target.value as any})}>
                  <option value="es">Español</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div>
                <label className="label">Edad</label>
                <input type="number" className="input" value={local.edad||""} onChange={(e)=>setLocal({...local, edad:parseInt(e.target.value)})} />
              </div>
              <div>
                <label className="label">Sexo</label>
                <select className="input" value={local.sexo||"Hombre"} onChange={(e)=>setLocal({...local, sexo:e.target.value as any})}>
                  <option>Hombre</option>
                  <option>Mujer</option>
                  <option>Otro</option>
                </select>
              </div>
              <div>
                <label className="label">Altura (cm)</label>
                <input type="number" className="input" value={local.altura_cm||""} onChange={(e)=>setLocal({...local, altura_cm:parseFloat(e.target.value)})} />
              </div>
              <div>
                <label className="label">Peso (kg)</label>
                <input type="number" className="input" value={local.peso_kg||""} onChange={(e)=>setLocal({...local, peso_kg:parseFloat(e.target.value)})} />
              </div>
              <div>
                <label className="label">Objetivo</label>
                <select className="input" value={local.objetivo||"Hipertrofia"} onChange={(e)=>setLocal({...local, objetivo:e.target.value as any})}>
                  <option>Hipertrofia</option>
                  <option>Fuerza</option>
                </select>
              </div>
              <div>
                <label className="label">Nivel</label>
                <select className="input" value={local.nivel||"Principiante"} onChange={(e)=>setLocal({...local, nivel:e.target.value as any})}>
                  <option>Principiante</option>
                  <option>Intermedio</option>
                  <option>Avanzado</option>
                </select>
              </div>
              <div>
                <label className="label">Frecuencia (días/sem)</label>
                <input type="number" className="input" value={local.frecuencia||3} onChange={(e)=>setLocal({...local, frecuencia:parseInt(e.target.value)})} />
              </div>
            </div>
            <button className="btn btn-primary w-full" onClick={next}>Siguiente</button>
          </div>
        )}
        {step===2 && (
          <div className="card p-6 grid gap-3">
            <p className="text-sm text-gray-600">¡Listo! Tu plan se generará con metodología ATR en 12 semanas. Puedes ajustar 1RM en la sección RM.</p>
            <a className="btn btn-primary" href="/hoy">Ir a Hoy</a>
          </div>
        )}
      </div>
    </main>
  );
}

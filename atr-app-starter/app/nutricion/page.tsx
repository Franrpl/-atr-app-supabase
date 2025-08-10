"use client";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useApp } from "@/lib/store";
import { tmbMifflin, tdeeHarrisBenedict, macrosDesdeObjetivo } from "@/lib/nutrition";
import { useMemo, useState } from "react";

export default function NutricionPage() {
  const { profile } = useApp();
  const [actividad, setActividad] = useState(1.55);
  const [objetivo, setObjetivo] = useState("deficit-10");
  const tmb = useMemo(()=>{
    if (!profile.sexo || !profile.peso_kg || !profile.altura_cm || !profile.edad) return 0;
    return Math.round(tmbMifflin(profile.sexo as any, profile.peso_kg, profile.altura_cm, profile.edad));
  }, [profile]);
  const tdee = Math.round(tdeeHarrisBenedict(tmb, actividad));
  const macros = useMemo(()=>{
    if (!profile.peso_kg) return {kcal:0, prote:0, fat:0, carbs:0};
    return macrosDesdeObjetivo(tdee, objetivo as any, profile.peso_kg);
  }, [tdee, objetivo, profile.peso_kg]);

  return (
    <main className="min-h-screen pb-24">
      <Header title="Nutrición" />
      <div className="container mt-4 grid gap-4">
        <div className="card p-4 grid gap-3">
          <div className="grid md:grid-cols-3 gap-3">
            <div>
              <label className="label">Actividad</label>
              <select className="input" value={actividad} onChange={(e)=>setActividad(parseFloat(e.target.value))}>
                <option value={1.2}>Sedentario (1.2)</option>
                <option value={1.375}>Ligero (1.375)</option>
                <option value={1.55}>Moderado (1.55)</option>
                <option value={1.725}>Alto (1.725)</option>
                <option value={1.9}>Muy alto (1.9)</option>
              </select>
            </div>
            <div>
              <label className="label">Objetivo</label>
              <select className="input" value={objetivo} onChange={(e)=>setObjetivo(e.target.value)}>
                <option value="deficit-10">Déficit -10%</option>
                <option value="deficit-20">Déficit -20%</option>
                <option value="mantenimiento">Mantenimiento</option>
                <option value="superavit-5">Superávit +5%</option>
                <option value="superavit-10">Superávit +10%</option>
              </select>
            </div>
            <div className="flex items-end">
              <div className="badge">TMB: {tmb} kcal</div>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-3">
            <Stat label="TDEE" value={`${tdee} kcal`} />
            <Stat label="Objetivo" value={`${macros.kcal} kcal`} />
            <Stat label="Proteína" value={`${macros.prote} g`} />
            <Stat label="Grasas" value={`${macros.fat} g`} />
            <Stat label="Carbohidratos" value={`${macros.carbs} g`} />
          </div>
          <p className="text-xs text-gray-500">* Esta herramienta es educativa y no sustituye el consejo de un profesional sanitario.</p>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}

function Stat({ label, value }:{label:string; value:string}){
  return (
    <div className="p-3 rounded-xl border bg-white">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}

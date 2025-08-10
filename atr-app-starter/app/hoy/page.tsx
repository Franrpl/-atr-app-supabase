"use client";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ExerciseCard from "@/components/ExerciseCard";
import { useEffect, useMemo, useState } from "react";
import exercises from "@/data/exercises.json";
import Toast from "@/components/Toast";
import { useApp } from "@/lib/store";

export default function HoyPage() {
  const [week, setWeek] = useState(1);
  const [message, setMessage] = useState<string|undefined>(undefined);
  const { profile } = useApp();

  useEffect(()=>{
    const last = localStorage.getItem("last-improvement");
    if (last) {
      setMessage(last);
      localStorage.removeItem("last-improvement");
    }
  }, []);

  const todays = useMemo(()=> exercises.slice(0,6), []);

  return (
    <main className="min-h-screen pb-24">
      <Header title="Hoy" />
      <div className="container mt-4 grid gap-4">
        <div className="card p-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Semana</div>
            <div className="text-xl font-semibold">{week} / 12</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline" onClick={()=>setWeek(Math.max(1,week-1))}>-</button>
            <button className="btn btn-outline" onClick={()=>setWeek(Math.min(12,week+1))}>+</button>
          </div>
        </div>
        {todays.map((e:any) => (
          <ExerciseCard key={e.id} id={e.id} name={e.name_es} week={week} video={e.video} />
        ))}
        <button className="btn btn-primary" onClick={()=>{
          setMessage("¡Enhorabuena! Mejoraste tu marca esta semana 🎉");
          localStorage.setItem("last-improvement","¡Enhorabuena! Mejoraste tu marca esta semana 🎉");
        }}>Registrar sesión</button>
      </div>
      <BottomNav />
      <Toast message={message} />
    </main>
  );
}

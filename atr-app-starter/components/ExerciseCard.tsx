"use client";
import { useState } from "react";
import { PlayCircle } from "lucide-react";
import { useApp } from "@/lib/store";
import { intensidades, redondearPeso } from "@/lib/atr";

type Props = {
  id: string;
  name: string;
  week: number;
  rmDefault?: number;
  reps?: string;
  video?: string;
};

export default function ExerciseCard({ id, name, week, rmDefault = 50, reps = "4x8-12", video }: Props) {
  const { profile, rm } = useApp();
  const [open, setOpen] = useState(false);
  const pct = intensidades(profile.objetivo || "Hipertrofia", week).pct;
  const oneRM = rm[id] ?? rmDefault;
  const target = redondearPeso(oneRM * pct);
  return (
    <div className="card p-4 flex items-center justify-between gap-4">
      <div>
        <div className="text-sm text-gray-500">{reps}</div>
        <div className="text-base font-semibold">{name}</div>
        <div className="text-sm text-gray-600">Objetivo: {Math.round(pct*100)}% 1RM → <span className="font-medium">{target} kg</span></div>
      </div>
      {video && (
        <button className="btn btn-outline" onClick={() => setOpen(true)}>
          <PlayCircle size={18} className="mr-2" /> Ver vídeo
        </button>
      )}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-2xl w-full max-w-xl" onClick={(e)=>e.stopPropagation()}>
            <div className="p-3 border-b flex justify-between">
              <div className="font-semibold">{name}</div>
              <button className="btn btn-outline" onClick={()=>setOpen(false)}>Cerrar</button>
            </div>
            <div className="p-3">
              <div className="aspect-video w-full overflow-hidden rounded-xl">
                <iframe className="w-full h-full" src={video.replace("watch?v=", "embed/")} allowFullScreen />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

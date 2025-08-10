"use client";
import { useApp } from "@/lib/store";
import { useState } from "react";

export default function RMSetter({ id, name }: { id: string; name: string }) {
  const { rm, setRM } = useApp();
  const [value, setValue] = useState<number>(rm[id] ?? 0);
  return (
    <div className="flex items-end gap-3">
      <div>
        <label className="label">{name} — 1RM (kg)</label>
        <input type="number" className="input" value={value} onChange={(e)=>setValue(parseFloat(e.target.value))} />
      </div>
      <button className="btn btn-primary" onClick={()=>setRM(id, value)}>Guardar</button>
    </div>
  );
}

import type { Objetivo } from "./store";

export function fasePorSemana(semana: number) {
  if (semana <= 6) return "Acumulación";
  if (semana <= 10) return "Transformación";
  return "Realización";
}

export function intensidades(objetivo: Objetivo, semana: number) {
  // Returns % of 1RM (0..1)
  const fase = fasePorSemana(semana);
  const seqHip = [0.60,0.625,0.65,0.675,0.70,0.725, 0.70,0.75,0.775,0.80, 0.825,0.875];
  const seqFor = [0.65,0.675,0.70,0.725,0.75,0.775, 0.80,0.825,0.85,0.875, 0.90,0.95];
  const idx = Math.min(Math.max(semana-1,0),11);
  const pct = objetivo === "Hipertrofia" ? seqHip[idx] : seqFor[idx];
  return { fase, pct };
}

export function volumenSemanalSets(nivel: "Principiante" | "Intermedio" | "Avanzado") {
  if (nivel === "Principiante") return 12;
  if (nivel === "Intermedio") return 15;
  return 20;
}

export function redondearPeso(peso: number, incremento: number = 2.5) {
  const m = Math.round(peso / incremento) * incremento;
  return Number(m.toFixed(2));
}

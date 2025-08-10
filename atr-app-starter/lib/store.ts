"use client";
import { create } from "zustand";

export type Nivel = "Principiante" | "Intermedio" | "Avanzado";
export type Objetivo = "Fuerza" | "Hipertrofia";

export interface UserProfile {
  nombre?: string;
  idioma: "es" | "en";
  edad?: number;
  sexo?: "Hombre" | "Mujer" | "Otro";
  altura_cm?: number;
  peso_kg?: number;
  objetivo?: Objetivo;
  nivel?: Nivel;
  frecuencia?: number; // 2..6
}

export interface RMMap {
  [exerciseId: string]: number; // 1RM en kg
}

export interface AppState {
  profile: UserProfile;
  rm: RMMap;
  setProfile: (p: Partial<UserProfile>) => void;
  setRM: (id: string, value: number) => void;
}

const initial: UserProfile = { idioma: "es", frecuencia: 3, nivel: "Principiante", objetivo: "Hipertrofia" };

export const useApp = create<AppState>((set, get) => ({
  profile: (typeof window !== "undefined" && localStorage.getItem("profile"))
    ? JSON.parse(localStorage.getItem("profile") as string)
    : initial,
  rm: (typeof window !== "undefined" && localStorage.getItem("rm"))
    ? JSON.parse(localStorage.getItem("rm") as string)
    : {},
  setProfile: (p) => set((state) => {
    const merged = { ...state.profile, ...p };
    if (typeof window !== "undefined") localStorage.setItem("profile", JSON.stringify(merged));
    return { profile: merged };
  }),
  setRM: (id, value) => set((state) => {
    const rm = { ...state.rm, [id]: value };
    if (typeof window !== "undefined") localStorage.setItem("rm", JSON.stringify(rm));
    return { rm };
  }),
}));

export type Sexo = "Hombre" | "Mujer";
export function tmbMifflin(sexo: Sexo, pesoKg: number, alturaCm: number, edad: number) {
  if (sexo === "Hombre") return 10*pesoKg + 6.25*alturaCm - 5*edad + 5;
  return 10*pesoKg + 6.25*alturaCm - 5*edad - 161;
}

export function tdeeHarrisBenedict(tmb: number, factor: number) {
  return tmb * factor;
}

export function macrosDesdeObjetivo(tdee: number, objetivo: "deficit-10"|"deficit-20"|"mantenimiento"|"superavit-5"|"superavit-10", pesoKg: number) {
  let mult = 1;
  if (objetivo === "deficit-10") mult = 0.9;
  if (objetivo === "deficit-20") mult = 0.8;
  if (objetivo === "superavit-5") mult = 1.05;
  if (objetivo === "superavit-10") mult = 1.10;
  const kcal = Math.round(tdee * mult);
  const prote = Math.round(pesoKg * 2.0); // 2.0 g/kg por defecto
  const fatKcal = Math.round(kcal * 0.27);
  const fat = Math.round(fatKcal / 9);
  const carbKcal = kcal - (prote*4 + fat*9);
  const carbs = Math.max(0, Math.round(carbKcal / 4));
  return { kcal, prote, fat, carbs };
}

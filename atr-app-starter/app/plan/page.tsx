import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import exercises from "@/data/exercises.json";

export default function PlanPage() {
  return (
    <main className="min-h-screen pb-24">
      <Header title="Plan (ATR 12 semanas)" />
      <div className="container mt-4 grid gap-4">
        <div className="card p-4">
          <div className="grid md:grid-cols-3 gap-3">
            <Phase title="Acumulación" weeks="1–6" desc="Volumen alto, 60–72,5% 1RM, técnica y base." />
            <Phase title="Transformación" weeks="7–10" desc="70–80% 1RM, 6–10 reps (hipertrofia) / 3–5 (fuerza)." />
            <Phase title="Realización" weeks="11–12" desc="Picos de intensidad, tests y PRs controlados." />
          </div>
        </div>
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Biblioteca (sample)</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {exercises.map((e:any)=>(
              <div key={e.id} className="p-3 rounded-xl border hover:shadow-soft">
                <div className="text-sm text-gray-500">{e.name_en}</div>
                <div className="font-medium">{e.name_es}</div>
                <a className="text-brand-700 text-sm" href={e.video} target="_blank">Ver vídeo</a>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}

function Phase({ title, weeks, desc }:{title:string; weeks:string; desc:string}){
  return (
    <div className="p-3 rounded-xl border bg-white">
      <div className="text-xs uppercase text-gray-500">{weeks}</div>
      <div className="text-lg font-semibold">{title}</div>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

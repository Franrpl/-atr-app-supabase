import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

export default function ComunidadPage() {
  return (
    <main className="min-h-screen pb-24">
      <Header title="Comunidad & Retos" />
      <div className="container mt-4 grid gap-4">
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Retos activos</h3>
          <div className="grid md:grid-cols-3 gap-3">
            <ChallengeCard title="Más volumen de piernas" desc="Suma kg en cuádriceps/glúteo este mes." />
            <ChallengeCard title="Racha 4 semanas" desc="Entrena 3+ días/sem 4 semanas seguidas." />
            <ChallengeCard title="Reps al alza" desc="Mejora 1+ rep en 3 básicos por semana." />
          </div>
        </div>
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Feed</h3>
          <ul className="text-sm text-gray-700 list-disc pl-4">
            <li>Ana subió +2,5 kg en Sentadilla.</li>
            <li>Carlos completó la semana 6 (Acumulación).</li>
            <li>Lucía alcanzó PR en Jalón al pecho.</li>
          </ul>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}

function ChallengeCard({ title, desc }:{title:string; desc:string}){
  return (
    <div className="p-3 rounded-xl border bg-white">
      <div className="text-lg font-semibold">{title}</div>
      <p className="text-sm text-gray-600">{desc}</p>
      <button className="btn btn-primary mt-2">Unirme</button>
    </div>
  );
}

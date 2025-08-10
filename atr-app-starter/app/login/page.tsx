import Header from "@/components/Header";

export default function LoginPage() {
  return (
    <main className="min-h-screen pb-24">
      <Header title="Acceder" />
      <div className="container mt-6 grid gap-4">
        <div className="card p-6 grid gap-3">
          <label className="label">Email</label>
          <input className="input" placeholder="tucorreo@ejemplo.com" />
          <label className="label">Contraseña</label>
          <input className="input" placeholder="••••••••" type="password" />
          <button className="btn btn-primary mt-2">Entrar</button>
          <div className="text-sm text-gray-600 mt-2">o continua con</div>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn btn-outline">Google</button>
            <button className="btn btn-outline">Apple</button>
          </div>
        </div>
      </div>
    </main>
  );
}

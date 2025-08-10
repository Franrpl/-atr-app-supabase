# ATR App Starter (Next.js + Tailwind)

MVP inspirado visualmente en TrueCoach (layout simple, tarjetas, foco en el plan diario) para planes ATR de 12 semanas.

## Cómo ejecutar
```bash
npm install
npm run dev
# abre http://localhost:3000
```

## Qué incluye
- Next.js (app router), TypeScript, Tailwind.
- Páginas: Hoy, Plan, Progreso, Comunidad, Nutrición, Login, Onboarding.
- Estado con Zustand; datos en localStorage (demo).
- Lógica ATR (% por semana) y calculadoras TMB/TDEE + macros.
- Biblioteca de ejercicios (muestra) con vídeos embebidos.
- Estilo minimal: tarjetas, navegación inferior, cabecera con blur.

## Siguientes pasos
- Integrar Supabase (Auth social y Postgres).
- Persistencia real de entrenos, RM, retos, nutrición.
- Gráficos (Recharts) y notificaciones (OneSignal/Web Push).
- Pasarela de pagos (Stripe/PayPal) y prueba gratuita.

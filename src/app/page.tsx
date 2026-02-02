import Link from 'next/link';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const { userId } = await auth();

  // Si ya está autenticado, redirigir al dashboard
  if (userId) {
    redirect('/dashboard');
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-b from-blue-50 to-white">
      <div className="text-center space-y-6 px-4">
        <h1 className="text-5xl font-bold tracking-tight">
          Project Manager Pro
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Gestiona tus proyectos de forma profesional con autenticación segura
        </p>

        <div className="flex gap-4 justify-center pt-4">
          <Link
            href="/sign-in"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/sign-up"
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-50 transition"
          >
            Crear Cuenta
          </Link>
        </div>
      </div>
    </div>
  );
}

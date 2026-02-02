import { ProfileCard } from '@/features/auth/components/profile-card';
import { currentUser } from '@clerk/nextjs/server';

export default async function DashboardPage() {
  // Obtener info del usuario actual
  const user = await currentUser();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">
          ¡Bienvenido, {user?.firstName || 'Usuario'}! 👋
        </h2>
        <p className="text-gray-600">
          Este es tu dashboard de proyectos
        </p>
      </div>

      <ProfileCard />

      {/* Placeholder para lista de proyectos */}
      <div className="rounded-lg border border-dashed border-gray-300 p-12 text-center">
        <p className="text-gray-500">
          Tus proyectos aparecerán aquí
        </p>
      </div>

    </div>
  );
}

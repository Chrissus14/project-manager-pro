import { currentUser } from "@clerk/nextjs/server";
import Image from "next/image";

export const ProfileCard = async () => {
  const user = await currentUser();

  if (!user) {
    return (
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <div className="flex flex-col items-center justify-center space-y-4">
           <p className="text-muted-foreground">No usuario autenticado</p>
        </div>
      </div>
    );
  }

  // Format creation date
  const createdAt = user.createdAt ? new Date(user.createdAt).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : 'Fecha desconocida';

  return (
    <div className="max-w-md w-full rounded-lg border bg-white dark:bg-zinc-950 text-card-foreground shadow-sm p-6 transition-all hover:shadow-md">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-primary/10">
          {user.imageUrl ? (
            <Image
              src={user.imageUrl}
              alt={user.fullName || "Avatar de usuario"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
             <div className="h-full w-full flex items-center justify-center bg-muted text-muted-foreground text-2xl font-bold">
               {user.firstName?.charAt(0) || user.emailAddresses[0]?.emailAddress?.charAt(0) || "?"}
             </div>
          )}
        </div>

        <div className="text-center space-y-1">
          <h2 className="text-xl font-bold tracking-tight">
            {user.fullName || "Usuario sin nombre"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {user.primaryEmailAddress?.emailAddress || user.emailAddresses[0]?.emailAddress}
          </p>
        </div>

        <div className="w-full pt-4 border-t">
            <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Miembro desde:</span>
                <span className="font-medium">{createdAt}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// Define rutas públicas (que NO requieren autenticación)
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)', // Para webhooks de Clerk
]);

export default clerkMiddleware(async (auth, request) => {
  // Si la ruta NO es pública, requiere autenticación
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Protege todas las rutas excepto Next.js internals y archivos estáticos
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Siempre ejecuta para API routes
    '/(api|trpc)(.*)',
  ],
};

# Stack tecnológico
| Capa | Selección |
|---|---|
| Frontend | Angular + Ionic, TypeScript, standalone components |
| Estilos | Tailwind CSS, SCSS, CSS custom properties |
| Datos complejos | PrimeNG, principalmente Backoffice |
| UI propia | RESTOBAR UI interna |
| Fuente/iconos | Inter / Ionicons |
| Catálogo | Storybook |
| Plataformas | Responsive web, PWA y Capacitor cuando corresponda |
| Mock | Servicios locales TypeScript, fixtures, estado en memoria |
| Backend futuro | NestJS, REST, Socket.IO, monolito modular |
| Datos futuros | PostgreSQL + Prisma, Redis solo si necesario |
| Infraestructura futura | Docker, GitHub Actions, HTTPS, OpenAPI |

No fijar versiones sin comprobar compatibilidad Angular/Ionic/PrimeNG/Tailwind/Storybook. No introducir Nx, microservicios, Kubernetes ni base de datos en esta etapa. Angular Signals para estado local y Reactive Forms para formularios son propuestas. La arquitectura multiempresa futura deberá aislar datos en servidor y base de datos; el mock no ofrece seguridad real.

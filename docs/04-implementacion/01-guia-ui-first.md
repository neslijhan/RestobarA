# Guía de implementación UI-First
## Objetivo
Construir todas las pantallas navegables con mocks antes de backend real. No iniciar NestJS, PostgreSQL, Prisma, autenticación real, pagos ni impresión física. Esta guía no ejecuta instalación ni genera código.

## Estructura propuesta
```text
restobar-frontend/
  src/
    app/
      core/                 # contratos, servicios, estado transversal
      layouts/
      shared/ui/            # componentes genéricos
      features/
        auth/
        pos/components/
        pos/pages/
        backoffice/
        super-admin/
      mocks/                # backend simulado independiente
        fixtures/
        services/
        state/
        scenarios/
    theme/
      tokens/               # colores, tipografía, spacing, radius, shadows, motion, breakpoints
      light.scss
      dark.scss
      variables.scss
      ionic-overrides.scss
      primeng-theme.ts
    assets/fonts/
    assets/images/
    global.scss
  .storybook/
  docs/
```
La ubicación src/app/mocks es propuesta concreta de carpeta propia, sin servidor separado ni dependencias externas. Contratos en core, no importar fixtures desde páginas.

## Secuencia
1. Validar diseños de alta fidelidad y estados del mozo en móvil/tablet/desktop.
2. Comprobar versiones compatibles; inicializar Angular/Ionic standalone cuando se autorice código. Configurar Tailwind, PrimeNG, SCSS, Inter, Ionicons, lint y pruebas.
3. Implementar tokens y temas; verificar reset CSS, contraste, foco y safe areas.
4. Construir app shell, rutas, layouts y componentes mínimos derivados de vistas.
5. Definir contratos y mock simple; fixtures y escenarios; inyectar servicios simulados.
6. Implementar login, mesas, apertura, carta, detalle, pedido, comanda, cuenta, acciones y precuenta. Añadir Storybook conforme se extraen componentes.
7. Validar flujos completos, responsive, estados de error y accesibilidad. Después diseñar e implementar pantallas para llevar, delivery, caja, Backoffice y Super Admin con mocks.
8. Congelar contratos de interfaz revisados; recién entonces planificar backend real y migrar adaptadores.

## Definition of Done por pantalla
Diseño aprobado; tokens sin estilos arbitrarios; componentes reutilizados; navegación y acciones reales sobre mock; loading/empty/error/success; teclado y foco; mobile/tablet/desktop; pruebas de flujo; documentación actualizada. No declarar integración real ni seguridad real.

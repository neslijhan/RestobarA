# RESTOBAR · UI First

Aplicación Ionic 8 + Angular 21 standalone. Flujo del mozo hasta la precuenta con NestJS y SQLite local. Basada en `RESTOBAR-especificacion-ui-first.md` y las referencias de `docs/03-ux-ui/imagenes`.

## Ejecutar

Usar Node 22.23.2. El backend utiliza node:sqlite, experimental en esta versión.

```sh
npm ci
npm ci --prefix backend
npm run api
```

En otra terminal ejecutar `npm start` y abrir http://localhost:4200. Empresa `empresa-a`, usuario `carlos` (mesas impares) o `andrea` (pares), contraseña `demo`. El servidor escucha en 127.0.0.1:3000 y Angular reenvía /api. Los datos son de prueba.

```sh
npm run build
npm test
npm test --prefix backend
npm run check:architecture
npx playwright install chromium
npm run e2e
npm run storybook
npm run build-storybook
```

Para E2E detener los dos servidores locales. Playwright inicia ambos con una base de pruebas independiente.

## Flujo implementado

Seleccionar una mesa Libre lleva a la carta. Guardar el primer producto ocupa la mesa. Cada ronda conserva las líneas y precios enviados. La impresora es simulada. La precuenta deja la mesa Por cobrar. Reabrir permite agregar otra ronda.

Si el borrador queda vacío antes de la primera comanda, el mozo puede confirmar la cancelación para liberar la mesa. Los cambios requieren la versión vigente de la mesa. El salón se actualiza cada cinco minutos y al seleccionar una mesa se consulta el estado actual.

La base se crea en `backend/data/restobar.sqlite`. Recargar el navegador conserva los pedidos. Reiniciar NestJS requiere iniciar sesión de nuevo y conserva las rondas y precuentas. Para una prueba desde cero, iniciar la API con `RESTOBAR_DB=./data/prueba.sqlite npm run api` usando un nombre de archivo nuevo.

## Arquitectura

- `core`: contratos compartidos, modelos, sesión de prueba y cliente HTTP.
- `features/auth`: login con Reactive Forms.
- `features/pos`: página orquestadora y componentes visuales locales `rb-table-card`, `rb-product-card`.
- `shared/ui`: iconos y diálogo de confirmación.
- `mocks`: fixtures y adaptador de las pruebas anteriores. La aplicación usa RestaurantApi mediante `RESTAURANT`.
- `theme`: tokens semánticos claro/oscuro, compartidos con Ionic; SCSS responsive y utilidades Tailwind sin preflight.
- `.storybook`: catálogo de componentes extraídos con tema claro/oscuro.

La verificación de imports (`check:architecture`) aplica las fronteras principales. Precios en céntimos; rondas enviadas conservadas; cancelación de atención vacía y validación de versión.

## Alcance pendiente

Esta entrega no completa todo el roadmap del producto. Pendientes: edición de comensales/responsable, copias de comanda, división, selector multiempresa/sede, para llevar, delivery, caja, cobros, Backoffice y Super Admin. PrimeNG se incorporará con las tablas administrativas que lo necesiten; no se instala sin consumidor. PWA, Capacitor, autenticación de producción, impresión física, traslados, unión y anulación de productos enviados quedan pendientes.

Los SVG documentales se usaron como referencia; el diseño implementado aún necesita revisión del propietario. El contraste y accesibilidad integral no se declaran certificados. Fotografías ilustrativas y tipografía locales: ver `src/assets/images/README.md`.

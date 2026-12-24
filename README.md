# RESTOBAR · UI First

Aplicación Ionic 8 + Angular 21 standalone. Primera entrega: flujo del mozo, datos ficticios y estado en memoria. Basada en `RESTOBAR-especificacion-ui-first.md` y las referencias de `docs/03-ux-ui/imagenes`.

## Ejecutar

Node 22.12 o posterior de la rama 22 (desarrollado con 22.23.2).

```sh
npm ci
npm start
```

Abrir http://localhost:4200. Usuario `carlos` o `andrea`, contraseña `demo`. La aplicación identifica siempre la sesión como simulada. Al recargar se reinician sesión y datos.

```sh
npm run build
npm test
npm run check:architecture
npx playwright install chromium
npm run e2e
npm run storybook
npm run build-storybook
```

## Flujo implementado

Login → salones/mesas → apertura → carta y configuración → borrador editable → confirmación → trabajos simulados Cocina/Barra → cuenta y rondas → precuenta. También mis mesas, perfil, tema oscuro, traslado/unión, historial y anulación mediante autorización demo `SUPERVISOR`.

En móvil el pedido abre en un panel; en tablet/escritorio comparte pantalla con la carta. El estado no depende del viewport. Plano de consulta y cuadrícula usan las mismas mesas; el plano muestra una distribución conceptual, no coordenadas reales del local.

El laboratorio al pie permite simular catálogo vacío, carga fallida, impresión parcial/incierta, desconexión y permiso denegado, y restablecer fixtures. En desconexión el borrador solo vive en memoria: no hay sincronización offline ni persistencia.

## Arquitectura

- `core`: contratos compartidos, modelos y sesión simulada.
- `features/auth`: login con Reactive Forms.
- `features/pos`: página orquestadora y componentes visuales locales `rb-table-card`, `rb-product-card`.
- `shared/ui`: iconos técnicos sin negocio.
- `mocks`: fixtures y adaptador inyectado mediante `RESTAURANT`. Las vistas no importan fixtures ni el adaptador.
- `theme`: tokens semánticos claro/oscuro, compartidos con Ionic; SCSS responsive y utilidades Tailwind sin preflight.
- `.storybook`: catálogo de componentes extraídos con tema claro/oscuro.

La verificación de imports (`check:architecture`) aplica las fronteras principales. Precios en céntimos; rondas enviadas conservadas; anulaciones mediante ajustes; guardado independiente del resultado de impresión.

## Alcance pendiente

Esta entrega no completa todo el roadmap del producto. Pendientes: edición de comensales/responsable, copias de comanda, división, selector multiempresa/sede, para llevar, delivery, caja, cobros, Backoffice y Super Admin. PrimeNG se incorporará con las tablas administrativas que lo necesiten; no se instala sin consumidor. PWA, Capacitor, backend, autenticación segura, impresión física y pagos están diferidos.

Los SVG documentales se usaron como referencia; el diseño implementado aún necesita revisión del propietario. El contraste y accesibilidad integral no se declaran certificados. Fotografías ilustrativas y tipografía locales: ver `src/assets/images/README.md`.

## Apertura y primer pedido

El flujo valida capacidad, disponibilidad, cantidades y confirmación sin duplicados, conserva el borrador ante fallos simulados y permite volver a la mesa ocupada con su pedido. [Cambios, decisiones y resultados de calidad](docs/reviews/apertura-primer-pedido.md).

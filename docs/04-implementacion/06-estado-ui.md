# Estado de implementación UI

Primera entrega ejecutable del flujo del mozo. Referencias: especificación consolidada, skill `angular-architecture` y SVG conceptuales de `docs/03-ux-ui/imagenes`. El diseño implementado requiere validación visual del propietario.

| Vista | Implementación |
|---|---|
| MZ-01 | Login con validación, mostrar contraseña, recuperación informativa y sesión demo |
| MZ-02 | Salones, búsqueda, estados, contadores, cuadrícula y distribución conceptual de consulta |
| MZ-03 | Apertura con comensales, capacidad, referencia y mozo de la sesión |
| MZ-04 | Carta con búsqueda, categorías, fotografías locales, agotados, carga/vacío/error |
| MZ-05 | Variante obligatoria, extra queso, observaciones, cantidad y edición |
| MZ-06 | Pedido con cantidades, edición, retirada, subtotal y panel móvil |
| MZ-07 | Confirmación, rondas y trabajos por estación, error/incierto y reintento |
| MZ-08 | Cuenta acumulada, rondas conservadas y nuevas rondas |
| MZ-09 | Traslado/unión, historial y anulación autorizada; edición de comensales/responsable y copia pendientes |
| MZ-10 | Precuenta simulada a caja, bloqueo con pendientes y reapertura |
| MZ-11 | Filtro de mesas asignadas al usuario actual |
| MZ-12 | Perfil, tema y cierre de sesión confirmado |

## Contratos de componentes extraídos

`rb-table-card`: entrada `table` (nombre, capacidad, estado y responsable), `consumption` en céntimos; salida `select`. Botón nativo, teclado Enter/Space, foco visible, estados no disponibles deshabilitados. Estado comunicado por texto y color. Ancho fluido, dos columnas móvil, tres/cuatro en pantallas mayores. Storybook documenta libre, ocupada, por cobrar, limpieza y bloqueada.

`rb-product-card`: entrada `product`; salida `select`. Nombre, descripción, precio y disponibilidad independientes de la fotografía. Botón agregar con nombre accesible; agotado deshabilitado; columnas responsive; Storybook para disponible, agotado y nombre largo. No consume servicios ni mock.

`rb-icon`: entrada `name`, icono decorativo Ionicons con `aria-hidden`; el control contenedor aporta el nombre accesible.

## Dependencias justificadas

Angular 21.2.27 / TypeScript 5.9 / Ionic 8.8.21: componentes standalone, Router e integración Ionic. Zone.js requerido por la configuración elegida. Inter e imágenes distribuidas localmente. Tailwind 4 mediante PostCSS con utilidades sin preflight para preservar Ionic. Storybook Angular 10 y sus peers de Angular para aislar componentes. Playwright para verificación real en navegador; tsx para pruebas del mock con el runner de Node. Prettier para formato. No se agregan PrimeNG, Capacitor ni PWA hasta implementar un consumidor concreto.

La selección se contrastó con los peers del registro npm y la documentación oficial:
- https://v21.angular.dev/reference/versions
- https://ionicframework.com/docs/angular/build-options

## Verificación

`npm test`: apertura/capacidad, variantes/agotados, doble confirmación, estaciones/nuevas rondas, fallo y reintento, borrador sin conexión, precuenta con pendientes, reset y anulación autorizada.

`npm run e2e`: flujo login → apertura → configuración obligatoria → pedido → comanda → cuenta → precuenta en Chromium a 1440 y 390 píxeles. Comprueba errores JavaScript y ausencia de desbordamiento horizontal; capturas locales en `test-results`.

`npm run check:architecture`: fronteras principales de imports UI/core/mock/shared.

Pendientes de validación: recorrido exhaustivo con lector de pantalla, auditoría WCAG/contraste de todas las combinaciones, dispositivos físicos y aceptación visual. Los checks del mock no prueban seguridad ni aislamiento real.

## Límites

Una empresa y sede visibles. Estado en memoria sin persistencia. Autorización `SUPERVISOR` exclusivamente demostrativa. La comanda enviada es una simulación, jamás confirmación física. Plano sin editor/coordenadas reales. Tickets no fiscales. Las pantallas de otros canales, caja, administración y SaaS corresponden a siguientes entregas del roadmap.

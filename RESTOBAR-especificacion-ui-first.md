# RESTOBAR — Especificación consolidada UI-First

# Visión y alcance
RESTOBAR es un SaaS multiempresa para restobares, preparado para múltiples sucursales y web, tablet y móvil. Alta manual de empresas por Super Admin. Conectividad online con soporte offline progresivo.

## Alcance confirmado
- Canales: consumo local, para llevar y delivery.
- Mesas: cuadrícula y plano editable.
- Comandas: solo impresoras térmicas; KDS excluido.
- Facturación SUNAT e inventario/recetas: segunda fase.
- UI primero; backend real después de todas las pantallas. Mock simple en carpeta propia.
- Identidad azul petróleo y menta; componentes propios dentro del proyecto.

## Espacios funcionales
Super Admin: empresas, planes y activación. Backoffice: catálogo, configuración, usuarios, reportes. POS: mozo, mesas, pedidos, caja y cobros. Servicio de impresión futuro, no una cuarta aplicación visual.

## Fases de producto
MVP: operación comercial, administración SaaS manual, pedidos, comandas, caja, ventas, auditoría y reportes básicos. Fase 2: inventario, recetas, compras, promociones, reservas, facturación, offline ampliado. Fase 3: QR, pedidos públicos, integraciones delivery, autoservicio y suscripciones recurrentes.

Los tickets internos no reemplazan comprobantes tributarios. Antes de operación comercial validar obligaciones peruanas y solución de facturación complementaria.


---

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


---

# Requerimientos funcionales

Todos son alcance funcional de producto; en UI-First se simulan, no se implementa infraestructura real.

## RF-01 — Administración SaaS
- RF-01.01: Alta manual de empresas.
- RF-01.02: asignar planes y límites.
- RF-01.03: propietario inicial.
- RF-01.04: activar/suspender/reactivar.
- RF-01.05: vigencia y consulta de suscripciones.

## RF-02 — Empresa y sucursal
- RF-02.01: Datos comerciales, RUC, logotipo.
- RF-02.02: sedes.
- RF-02.03: moneda, zona horaria, impuestos.
- RF-02.04: horarios y jornada comercial.
- RF-02.05: canales.
- RF-02.06: numeración interna.

## RF-03 — Usuarios y permisos
- RF-03.01: Login/logout y recuperación.
- RF-03.02: empleados.
- RF-03.03: roles y permisos por acción.
- RF-03.04: sucursales.
- RF-03.05: autorización de supervisor.
- RF-03.06: auditoría.

## RF-04 — Carta
- RF-04.01: Categorías/subcategorías.
- RF-04.02: platos, bebidas y cócteles.
- RF-04.03: fotos, precios, variantes, extras, modificadores.
- RF-04.04: estaciones.
- RF-04.05: agotados.
- RF-04.06: precios por sede/canal propuestos.

## RF-05 — Mesas
- RF-05.01: Zonas, capacidad, plano arrastrable y cuadrícula.
- RF-05.02: estado y consumo.
- RF-05.03: abrir, asignar, trasladar, unir, bloquear.

## RF-06 — Pedidos
- RF-06.01: Local, agregar rondas.
- RF-06.02: cantidades y observaciones.
- RF-06.03: variantes.
- RF-06.04: envío parcial/completo.
- RF-06.05: cancelaciones autorizadas.
- RF-06.06: historial y reimpresión.

## RF-07 — Impresión
- RF-07.01: Impresoras por sede.
- RF-07.02: estaciones.
- RF-07.03: enrutamiento.
- RF-07.04: trabajos separados.
- RF-07.05: modificación/anulación.
- RF-07.06: estado, error, reintento, copia.
- RF-07.07: formato de ticket.

## RF-08 — Para llevar
- RF-08.01: Sin mesa.
- RF-08.02: referencia cliente.
- RF-08.03: número atención.
- RF-08.04: hora recojo.
- RF-08.05: preparación y entrega manual.
- RF-08.06: pago anticipado o al recoger.

## RF-09 — Delivery
- RF-09.01: Cliente, teléfono, dirección.
- RF-09.02: zonas y costo.
- RF-09.03: repartidor.
- RF-09.04: despacho, entrega, incidencia.
- RF-09.05: estado pago independiente.
- RF-09.06: cancelación.

## RF-10 — Caja
- RF-10.01: Caja física.
- RF-10.02: apertura, saldo inicial.
- RF-10.03: ingresos/egresos.
- RF-10.04: arqueo, importes declarados, diferencias.
- RF-10.05: cierre e historial.

## RF-11 — Cobros
- RF-11.01: Precuenta.
- RF-11.02: dividir por producto o importe.
- RF-11.03: pagos parciales/mixtos.
- RF-11.04: efectivo, tarjeta, Yape, Plin.
- RF-11.05: vuelto.
- RF-11.06: descuentos, propinas.
- RF-11.07: ticket y liberación.

## RF-12 — Ventas
- RF-12.01: Historial y filtros.
- RF-12.02: detalle productos/pagos.
- RF-12.03: reimpresión.
- RF-12.04: anulación/devolución.
- RF-12.05: motivos y exportación.

## RF-13 — Reportes
- RF-13.01: Jornada, canal, método de pago, productos, mozo, ticket promedio, descuentos, caja y exportación.

## RF-14 — Auditoría
- RF-14.01: Acciones críticas, cambios de precios/permisos, autorizaciones, impresión, turnos y parámetros.

Roles propuestos: Super Admin, propietario, administrador, supervisor, cajero, mozo, cocinero/bartender (sin sesión obligatoria), almacenero y contador. Los últimos roles se habilitan según módulos.


---

# Reglas de negocio
## RN-01 Multiempresa
Aislar empresas y sucursales; validar permisos en backend futuro; soporte Super Admin auditado; suspensión conserva datos; límites por plan.
## RN-02 Usuarios
Cuenta individual; permisos por acción; autorización registra solicitante y autorizador; desactivación conserva historial.
## RN-03 Productos
Agotados/inactivos no se agregan; variantes obligatorias; extras actualizan precio; líneas conservan precio, descripción e impuestos originales; estación requerida para productos preparados.
## RN-04 Mesas
Una cuenta principal abierta por mesa con divisiones asociadas; no eliminar mesa ocupada; traslado conserva historial; unión no duplica; no liberar con pendientes; editar plano no altera cuentas.
## RN-05 Pedidos
Empresa, sede y canal obligatorios; local asociado a mesa o cuenta de barra (modalidad pendiente); otros canales sin mesa; borradores editables; enviados no se eliminan silenciosamente; anulación con motivo/autorización; nueva ronda solo envía novedades; evitar duplicados.
## RN-06 Impresión
Distribuir por estación; varios trabajos por comanda; fallo no borra pedido; copia identificada; distinguir envío de confirmación física; cancelación genera aviso a estación. Sin KDS: preparación manual si se registra.
## RN-07 Caja (diferido)
Un turno abierto por caja física; cobro con turno autorizado; saldo inicial; movimientos con motivo; cierre conserva diferencias e historial; jornada puede cruzar medianoche.
## RN-08 Pagos (diferido)
Pagos aplicados no superan saldo; efectivo recibido puede generar vuelto; descuentos autorizados; propina separada; saldo cero implica pagado; devolución referencia pago original; no eliminar pagos confirmados.
## RN-09 Otros canales
Delivery requiere contacto y dirección; envío separado; entrega independiente de pago; incidencias registradas; cancelación pagada requiere resolver pago. Para llevar admite pago anticipado o al recojo.
## RN-10 Integridad
Auditar cambios críticos; conservar datos históricos; evitar operaciones duplicadas y conflictos; tickets internos no fiscales.

## Estados separados
- Mesa: libre, ocupada, por cobrar, limpieza, bloqueada; reservada futura.
- Cuenta: abierta, por cerrar, cerrada, cancelada.
- Comanda: borrador, confirmada, enviada; modificaciones y anulaciones como eventos.
- Impresión: pendiente, procesando, enviada, confirmada si verificable, error, incierta.
- Pago: pendiente, parcial, pagado, reembolso parcial/reembolsado.
- Delivery: recibido, preparando, listo, en camino, entregado, incidencia, cancelado.

Las reglas de caja se conservan para diseño posterior; no desarrollar cobros reales ahora.


---

# Requerimientos no funcionales
UI actual: responsive, navegación táctil, accesibilidad WCAG 2.2 AA como objetivo, foco visible, teclado, estados no dependientes solo del color, movimiento reducido, errores y recuperación, datos ficticios, pruebas de componentes y flujos, formatos de moneda y fechas configurables.

Futuro backend: aislamiento multiempresa, HTTPS, hash seguro de contraseñas, sesiones y permisos, transacciones atómicas, idempotencia, backups y restauración, logs/métricas, auditoría, privacidad, sincronización offline y escalabilidad. Objetivos propuestos no garantizados: API habitual <500 ms bajo carga definida y disponibilidad central 99.9% mensual. Validar infraestructura y carga antes de comprometerlos.


---

# Foundations
Inter (400 regular, 500 medium, 600 semibold, 700 bold); Ionicons outline, relleno para selección. Números tabulares para importes. Fuente local o distribución autorizada; no depender de red en operación.

## Tipografía
| Token | Tamaño px | Línea px | Peso | Tracking px |
|---|---:|---:|---:|---:|
| display |48|56|700|-1.44|
| heading-1 |32|40|700|-0.80|
| heading-2 |28|36|600|-0.56|
| heading-3 |24|32|600|-0.48|
| heading-4 |20|28|600|-0.30|
| heading-5 |18|26|600|-0.18|
| body-lg |16|24|400|0|
| body-md |14|22|400|0|
| body-sm |13|20|400|0|
| caption |12|18|400|0|
| overline |11|16|600|0.88|
| label-lg |16|24|500|0|
| label-md |14|20|500|0|
| label-sm |12|18|500|0|
| button-lg |16|24|600|0|
| button-md |14|20|600|0|
| button-sm |13|18|600|0|
| price-lg |32|40|700|-0.64|
| price-md |20|28|600|-0.20|
| price-sm |14|20|600|0|
Usar rem para fuentes, respetar zoom; no truncar información crítica.

## Espaciado
Base 4px; escala 0,2,4,8,12,16,20,24,32,40,48,64,80,96. Icono/texto 8; etiqueta/input 6–8; campos 16; tarjetas 12/16/24; secciones 24–32; márgenes mobile 16, tablet 24, desktop 24–32.
## Radios
0,4,6,8,12,16,24,full. Botones/input 8; tarjetas/paneles 12; modal 16; bottom sheet superior 24; badges 6; avatar circular.
## Elevación
0 none; 1: 0 1px 3px #142D3A12; 2: 0 4px 12px #142D3A16; 3: 0 8px 24px #142D3A20; 4: 0 16px 40px #142D3A26. Preferir bordes sutiles.
## Tamaños
SM 32/12/16/13; MD 40/16/18/14; LG 48/20/20/16; XL 56/24/24/16 (altura/padding horizontal/icono/fuente en px). Área táctil objetivo 48×48. Iconos 12,16,20,24,32,48.
## Responsive
Base 320–639: 4 columnas; sm 640: 4; md 768: 8; lg 1024: 12; xl 1280: 12; 2xl 1536: 12. Header móvil 56, desktop 64; bottom nav 64 + safe area; sidebar 240/72; panel pedido 320–400; modales máximo 400/560/800.
## Motion
0/100/180/250/350 ms para instantáneo, feedback, hover, modal, transición. Respetar reduced motion.
## Imaginería
Fotografías de producto consistentes, recorte 5:4 o cuadrado, buena iluminación, placeholders sin emoji en diseño final; usar activos propios o autorizados. No depender de fotos para identificar productos.


---

# Colores y temas
Marca confirmada: azul petróleo #176B87 y menta #64CCC5. Escalas propuestas (50,100,200,300,400,500,600,700,800,900,950):
- Primary: #EDF8FA, #D4EEF3, #A9DDE7, #77C5D6, #42A4BD, #24849F, #176B87, #15576E, #154758, #143B4A, #0C2632.
- Secondary: #F0FCFA, #D6F5F0, #AFEAE3, #87DDD5, #64CCC5, #3DB3AA, #28948E, #247873, #225F5C, #204F4C, #102D2B.
- Neutral (0,50,100,200,300,400,500,600,700,800,900,950): #FFFFFF, #F7FAFC, #F1F6F9, #E2EAF0, #CBD8E0, #94A6B2, #647985, #465E6B, #304A58, #203946, #142D3A, #0B1D26.

| Token | Light | Dark |
|---|---|---|
| background |#F1F6F9|#0B1D26|
| surface |#FFFFFF|#142D3A|
| surface-raised |#FFFFFF|#203946|
| surface-muted |#F7FAFC|#203946|
| text-primary |#142D3A|#F1F6F9|
| text-secondary |#465E6B|#CBD8E0|
| text-muted |#647985|#94A6B2|
| border |#E2EAF0|#304A58|
| action-primary |#176B87|#64CCC5|
| action-primary-text |#FFFFFF|#142D3A|
| action-hover |#15576E|#87DDD5|
| focus-ring |#176B87|#64CCC5|

Semánticos light: success #15803D / #DCFCE7; warning #B45309 / #FEF3C7; danger #DC2626 / #FEE2E2; info #2563EB / #DBEAFE. Mesas libre verde, ocupada ámbar, por cobrar azul, limpieza/bloqueada gris, reserva futura violeta. Añadir texto/icono. Definir equivalentes dark y validar contraste AA (4.5:1 texto normal, 3:1 texto grande y elementos gráficos relevantes); no asumir que toda combinación es válida. Menta sobre blanco no se usa como texto normal sin validación. Marca operativa fija; personalización de cliente para tickets y futura carta pública propuesta.


---

# Catálogo RESTOBAR UI
Crear componentes a partir de pantallas validadas, no todo el catálogo por adelantado. Standalone Angular, prefijo rb-, sin lógica de acceso a datos en componentes visuales.

| Grupo | Componentes candidatos |
|---|---|
| Primitivos | rb-button, rb-icon-button, rb-input, rb-textarea, rb-select, rb-checkbox, rb-radio, rb-switch, rb-badge, rb-avatar, rb-card, rb-divider, rb-spinner, rb-skeleton |
| Compuestos | rb-dialog, rb-bottom-sheet, rb-toast, rb-confirm-dialog, rb-search-bar, rb-data-table, rb-pagination, rb-date-picker, rb-filter-panel, rb-empty-state, rb-error-state, rb-quantity-selector, rb-file-upload |
| Layout | rb-app-shell, rb-sidebar, rb-header, rb-bottom-nav, rb-page-header, rb-tabs, rb-breadcrumb, rb-split-layout, rb-page-container |
| POS | rb-table-card, rb-table-grid, rb-floor-plan, rb-zone-selector, rb-product-card, rb-product-grid, rb-category-tabs, rb-product-modifiers, rb-order-item, rb-order-summary, rb-order-status, rb-order-bottom-bar, rb-command-ticket, rb-print-status, rb-customer-selector, rb-table-actions |
| Admin | rb-stat-card, rb-chart-card, rb-sales-table, rb-user-selector, rb-permission-matrix, rb-report-filter, rb-export-menu, rb-activity-timeline |

## Contrato de cada componente
Propósito, anatomía, entradas/salidas, variantes, tamaños, estados (normal, hover, focus, disabled, loading, error según aplique), teclado, accesibilidad, responsive, tokens, ejemplos y pruebas. Storybook con temas claro/oscuro y estados extremos.

## Primeros componentes
rb-button: primary/secondary/outline/ghost/danger, SM/MD/LG/XL, icono opcional, loading evita doble acción, disabled semántico. rb-input: etiqueta, ayuda, error, required, accesibilidad. rb-table-card: nombre, capacidad, estado, mozo, consumo, evento seleccionar. rb-product-card: imagen, nombre, precio, disponibilidad, agregar. rb-order-item: cantidad, configuración, precio histórico, estado, eventos editar/quitar. rb-order-summary: totales, pendientes, evento confirmar. Componentes de dominio no llaman directamente al mock.


---

# Personalización de Ionic, Tailwind y PrimeNG
Una fuente de verdad: tokens semánticos CSS; mapear a variables Ionic, tema Tailwind y preset PrimeNG según versiones compatibles. No duplicar hexadecimales en páginas.
- Ionic: navegación, ion-app/content/router-outlet directos; tabs, modales, inputs táctiles, toast, alertas. Personalizar mediante variables públicas y CSS Shadow Parts; no modificar node_modules.
- Tailwind: grids, flex, responsive, espaciado, composición y componentes propios. Controlar preflight/reset y orden de capas CSS; evitar conflictos con Ionic.
- PrimeNG: tablas, filtros, calendarios y selectores avanzados principalmente en administración. Mapear preset a tokens y selector dark común; evitar mezclar dos sistemas de modal para una misma interacción.
- Angular: standalone, Reactive Forms, Signals para estado local propuesto; wrappers de formulario compatibles con accesibilidad y formularios Angular.
- Storybook: catálogo aislado, controles, estados, responsive y temas; validar integración con estilos globales.

No envolver todo Ionic: crear wrappers solo cuando aporten contrato, consistencia o comportamiento reutilizable. No fijar APIs específicas de versiones hasta validar compatibilidad. Mantener estilos propios y evitar selectores privados/deep.


---

# Mapa de pantallas
## Mozo (primera prioridad)
| ID | Vista |
|---|---|
| MZ-01 | Login |
| MZ-02 | Salones y mesas |
| MZ-03 | Apertura de mesa |
| MZ-04 | Carta |
| MZ-05 | Detalle y modificadores |
| MZ-06 | Pedido actual |
| MZ-07 | Confirmación de comanda |
| MZ-08 | Cuenta de mesa |
| MZ-09 | Acciones de mesa |
| MZ-10 | Precuenta |
| MZ-11 | Mis mesas |
| MZ-12 | Perfil |
## Posteriores (diseñar antes del backend)
POS: para llevar, delivery, caja, turnos, cobros, división, historial. Backoffice: dashboard, catálogo, categorías, variantes, estaciones, impresoras, salones/plano editor, usuarios, permisos, sucursales, reportes y auditoría. Super Admin: empresas, alta manual, planes, límites, estado y soporte.

Mobile: bottom navigation, carta y pedido separados, bottom sheets. Tablet/PC: carta y pedido simultáneos, sidebar o navegación adaptada. Mantener mismo estado al cambiar tamaño. No todas las vistas son rutas; modales y paneles cuando convenga.


---

# Flujos del mozo
## Principal
Login simulado → salón → mesa libre → comensales/referencia opcional → carta → producto (directo si no requiere configuración; detalle si requiere) → borrador → revisar → confirmar → trabajos cocina/barra simulados → cuenta abierta → nuevas rondas → solicitar precuenta. No cobrar en esta etapa del mozo (propuesto).
## Mesa ocupada
Abrir cuenta existente; ver rondas y pendientes; agregar nuevos productos; confirmar solo novedades. Mis mesas filtra por responsable. Traslado/unión conserva historial; autorización para anular enviado.
## Excepciones
Agotado: impedir agregar. Borrador editable. Enviado: modificación/anulación con motivo. Error de impresión: conservar pedido, mostrar incidencia y reintento controlado. Sin red: simular borrador recuperable; no prometer operación offline real. Solicitar cuenta con pendientes: advertir y resolver antes de cerrar. Si cliente pide otra ronda, permitir reabrir atención según permisos y estado.
## Para llevar / delivery
Sin mesa; referencia y recojo para llevar; contacto/dirección/costo para delivery; preparación y entrega manuales; estados separados de pago. Integraciones externas fuera del MVP.


---

# Especificación de vistas del mozo
Dirección visual: SaaS gastronómico premium, fotos reales autorizadas, superficies claras, azul petróleo, menta, tipografía Inter; no apariencia de wireframe. Diseñar mobile y tablet/desktop antes de implementar. No se incluyen archivos Figma ni imágenes finales en esta entrega.

| Vista | Contenido y acciones | Estados a diseñar |
|---|---|---|
| MZ-01 Login | Marca, usuario, contraseña visible/oculta, recuperar, iniciar | vacío, error, loading, sesión simulada |
| MZ-02 Mesas | saludo, sede, contadores, zonas, mis mesas, cuadrícula/plano, tarjetas | libre, ocupada, por cobrar, limpieza, bloqueada, vacío |
| MZ-03 Apertura | mesa, capacidad, comensales +/- , referencia opcional, mozo | capacidad excedida, confirmar/cancelar |
| MZ-04 Carta | búsqueda, categorías, fotos, precio, agregar, barra de pedido | agotado, sin resultados, loading, carrito vacío |
| MZ-05 Producto | variante, acompañamiento, extras, observaciones, cantidad, total | obligatorio sin elegir, válido, agotado |
| MZ-06 Pedido | líneas configuradas, cantidades, subtotal, editar/quitar, confirmar | vacío, borrador, error, confirmando |
| MZ-07 Comanda | resumen por estación, confirmar y resultado | éxito simulado, parcial, error, incierto |
| MZ-08 Cuenta | consumo acumulado, rondas enviadas, pendientes, agregar | abierta, pendientes, por cobrar |
| MZ-09 Acciones | traslado, unión, comensales, mozo, dividir, copia, historial, anular | permiso denegado, autorización, confirmación |
| MZ-10 Precuenta | detalle, total, solicitar a caja | pendientes, solicitada, reabrir según permiso |
| MZ-11 Mis mesas | filtro de asignación, acceso a cuenta | vacío, ocupadas, por cobrar |
| MZ-12 Perfil | empleado, sede, sesión, salir | confirmación, sesión simulada |

## Reglas visuales
Mobile: CTA inferior accesible, safe area, scroll sin ocultar acciones, detalle en sheet o ruta. Tablet/desktop: panel de pedido 320–400px, catálogo flexible, navegación lateral. Plano y cuadrícula muestran misma fuente de datos. Editor de plano reservado a administrador; arrastre con alternativa accesible. Evitar gráficos financieros en inicio del mozo. Mostrar estado mediante texto e icono además de color.


---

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


---

# Backend simulado (mock simple)
## Alcance
Carpeta src/app/mocks/ independiente del UI. Sin NestJS, servidor HTTP, base de datos ni credenciales reales. Servicios TypeScript implementan contratos definidos en core; inyección Angular permite reemplazarlos posteriormente. Retornos asíncronos simulados con latencia configurable; estado en memoria y reset explícito. Persistencia local opcional posterior, no requisito inicial.

## Fixtures
Empresas A/B ficticias, sede Centro, usuarios Carlos/Andrea y roles, zonas Principal/Terraza/VIP/Barra, mesas en estados variados, productos y modificadores, estaciones Cocina/Barra/Caja, cuentas, rondas, trabajos de impresión. Ejemplo: hamburguesa 25, alitas 28, Pisco Sour 22, cerveza 12 PEN. Sin datos personales reales.
## Contratos conceptuales (no API definitiva)
Auth: login/logout/sesión simulada. Tables: listar por sede/zona, abrir, trasladar, unir. Catalog: categorías, buscar, disponibilidad. Orders: consultar cuenta, agregar/editar/quitar borrador, confirmar ronda, solicitar anulación/precuenta. Print: listar trabajos, simular resultado, reintentar/copia. Otros módulos se agregan cuando se diseñen sus vistas.
## Estado y consistencia
Identificadores estables, tenantId/branchId en registros relevantes, cantidades positivas, precios en céntimos enteros para cálculos, totales derivados, líneas configuradas distintas, rondas inmutables tras envío, idempotencia simulada con identificador de operación. El mock filtra empresa/sede para UX, no es una barrera de seguridad. Separar estados de mesa, cuenta, comanda e impresión.
## Escenarios
Normal; catálogo vacío; agotado; latencia; error de carga; impresión parcial/error/incierta; doble confirmación; permiso simulado denegado; desconexión simulada; reset. Confirmar pedido guarda ronda y genera trabajos por estación; no imprime físicamente. Reintento conserva identificador cuando corresponda y copia explícita genera nuevo trabajo marcado. No mostrar éxito físico sin confirmación.
## Migración futura
Sustituir implementación mock por adaptadores HTTP/tiempo real; mantener contratos de UI, revisar DTO y errores; mover reglas críticas y permisos al servidor; no copiar mock como backend de producción.


---

# Guía para agentes IA y desarrolladores
Leer README, alcance, foundations, colores, catálogo, mapa de vistas y guía antes de modificar. Priorizar decisiones confirmadas; no convertir propuestas en hechos sin aprobación.

- No desarrollar backend real ni instalar infraestructura de datos durante UI-First.
- No añadir dependencias sin justificar y validar compatibilidad.
- No introducir colores, tipografías o espaciados arbitrarios; usar tokens.
- No duplicar componentes; revisar catálogo y extraer solo patrones reales.
- No importar fixtures desde componentes visuales; consumir contratos/servicios.
- Mantener lógica de negocio simulada fuera de componentes presentacionales.
- No usar datos reales, credenciales ni pagos reales; identificar impresión simulada.
- Respetar responsive, safe areas, foco, teclado, contraste y movimiento reducido.
- Mantener documentación y Storybook sincronizados con cambios.
- Implementar una vista/flujo por vez; informar decisiones, limitaciones y pruebas realizadas.

## Plantilla de tarea
Objetivo; IDs RF/MZ; diseño de referencia; componentes existentes; datos mock; estados; criterios de aceptación; exclusiones; pruebas; archivos afectados. No ampliar alcance sin confirmación.


---

# Criterios de aceptación UI
| ID | Dado | Cuando | Entonces |
|---|---|---|---|
| CA-01 | Sesión mock | Selecciona sede autorizada | Solo muestra datos simulados de esa sede |
| CA-02 | Mesa libre | Confirma comensales | Cuenta abierta y mesa ocupada |
| CA-03 | Producto con variante obligatoria | Intenta agregar sin elegir | Bloquea y explica |
| CA-04 | Pedido con plato y bebida | Confirma | Genera trabajos simulados por estación |
| CA-05 | Ronda enviada | Agrega otra ronda | Solo novedades generan comanda |
| CA-06 | Impresora mock falla | Confirma | Pedido conservado e incidencia visible |
| CA-07 | Producto enviado | Intenta quitar sin permiso | Solicita autorización simulada |
| CA-08 | Confirmación en curso | Pulsa dos veces | No duplica ronda |
| CA-09 | Cuenta con pendientes | Solicita precuenta | Advierte y exige resolver pendientes |
| CA-10 | Cambio de viewport | Pasa de tablet a móvil | Conserva pedido y selección |
| CA-11 | Tema oscuro | Navega por vistas | Contraste y foco verificables |
| CA-12 | Datos vacíos/error | Abre carta o mesas | Estado comprensible y recuperación |
| CA-13 | Reset mock | Reinicia escenario | Fixtures iniciales reproducibles |

Futuro: aislamiento real entre empresas, cobros concurrentes, pagos parciales, jornada nocturna, auditoría persistente y confirmación de impresión física requieren pruebas de backend/integración; no se consideran satisfechos por estos mocks.


---

# Roadmap y decisiones pendientes
## Orden
1. Documentación y foundations (esta entrega).
2. Diseño alta fidelidad del mozo y aprobación.
3. Implementación UI y mock del mozo.
4. Diseño e implementación UI de para llevar/delivery/caja.
5. Backoffice y Super Admin UI.
6. Revisión integral de pantallas, accesibilidad y contratos.
7. Backend real y modelo de dominio definitivo.
8. Integraciones y piloto.

## Pendientes explícitos
Modalidad de barra (cuentas/asientos/ambas), PIN o credenciales supervisor, propinas, número de cajas, corte de jornada, precios por canal/sede, repartidores propios/externos, registro manual o integración de pagos. Las opciones sugeridas previamente no fueron confirmadas. Validar si mozo puede cobrar (propuesta: no), planes comerciales y permisos detallados. Confirmar versiones, contraste dark, tipografía y diseños finales. Prueba de concepto impresión ESC/POS LAN y agente local posterior; no KDS. Facturación SUNAT e inventario segunda fase; validar obligaciones antes de uso comercial. Offline real diferido; mock no garantiza sincronización.

## Entregables no incluidos
Código Angular, backend, archivos Figma, imágenes finales, pruebas ejecutadas, esquema SQL, instalación o publicación. Esta entrega es documentación consolidada y guía de implementación.

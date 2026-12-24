# RESTOBAR — Entrega de desarrollo UI First

**Versión de la aplicación:** 0.1.0.  
**Fecha del informe:** 16 de diciembre de 2026, zona America/Lima.  
**Repositorio:** [neslijhan/RestobarA](https://github.com/neslijhan/RestobarA).  
**Base de código documentada:** commit [`34c3a8c`](https://github.com/neslijhan/RestobarA/commit/34c3a8c), rama `main`.  
**Referencia funcional:** [RESTOBAR-especificacion-ui-first.md](RESTOBAR-especificacion-ui-first.md).

## 1. Resultado de la entrega

Se creó una aplicación ejecutable desde una carpeta que inicialmente contenía la especificación y la documentación de producto. La entrega implementa el flujo principal del mozo en Angular e Ionic, con navegación, componentes propios, diseño responsive y un servicio de datos simulado en memoria.

El usuario puede iniciar una sesión ficticia, consultar mesas, abrir una mesa libre, configurar productos, preparar un pedido, confirmar rondas, revisar trabajos de impresión simulada, consultar la cuenta y solicitar una precuenta. También puede filtrar sus mesas, trasladar o unir cuentas, registrar anulaciones con autorización de demostración y consultar su perfil.

El alcance corresponde a la primera implementación del mozo. No equivale a la implementación completa del SaaS descrito en la especificación.

## 2. Tecnologías y configuración

| Elemento | Implementación |
|---|---|
| Framework | Angular 21, componentes standalone |
| Plataforma de interfaz | Ionic 8, modo Material Design |
| Lenguaje | TypeScript 5.9, modo estricto y plantillas estrictas |
| Estado | Angular Signals y valores derivados con `computed` |
| Formularios | Reactive Forms en login; FormsModule en interacciones POS |
| Navegación | Angular Router, carga diferida e IonicRouteStrategy |
| Detección de cambios | Zone.js y `provideZoneChangeDetection` |
| Estilos | SCSS, variables CSS y Tailwind CSS 4 mediante PostCSS |
| Fuente | Inter 400, 500, 600 y 700 distribuida localmente |
| Iconos | Ionicons registrados explícitamente |
| Catálogo visual | Storybook Angular 10 |
| Pruebas de reglas | Runner de Node mediante tsx |
| Pruebas de navegador | Playwright y Chromium |
| Formato | Prettier |
| Dependencias reproducibles | `package-lock.json` |

Durante la implementación se verificaron Angular 21.2.27 e Ionic 8.8.21 instalados. Los rangos declarados están en `package.json`; el lockfile fija las resoluciones de la entrega. El entorno utilizado fue Node 22.23.2.

Tailwind incorpora tema y utilidades sin preflight para evitar sustituir el reset de Ionic. PrimeNG se difiere hasta que existan pantallas administrativas que necesiten sus componentes.

## 3. Pantallas y funciones implementadas

| ID | Vista | Comportamiento disponible |
|---|---|---|
| MZ-01 | Login | Usuario y contraseña, validación requerida, contraseña visible/oculta, error de credenciales, estado de inicio en curso y recuperación informativa |
| MZ-02 | Salones y mesas | Saludo, sede, contadores, filtro por salón y estado, búsqueda, cuadrícula y distribución conceptual de plano |
| MZ-03 | Apertura | Comensales, validación de capacidad, referencia opcional, asignación al usuario actual y creación de cuenta |
| MZ-04 | Carta | Categorías, búsqueda, descripción, fotografía, precio, estación, disponibilidad y estados de carga/vacío/error |
| MZ-05 | Producto | Variante obligatoria en hamburguesa, extra queso, observaciones, cantidad, precio y edición de borrador |
| MZ-06 | Pedido actual | Líneas configuradas, subtotal, cantidades, retirada al llegar a cero, edición y acceso a confirmación |
| MZ-07 | Comanda | Revisión previa, confirmación de ronda, agrupación de trabajos por estación, resultado simulado y reintento |
| MZ-08 | Cuenta | Rondas enviadas, consumo acumulado, productos pendientes, nueva ronda y acceso a acciones |
| MZ-09 | Acciones | Traslado, unión de cuentas, historial y anulación de productos enviados con motivo y autorización demo |
| MZ-10 | Precuenta | Detalle del consumo enviado, total, solicitud simulada a caja, bloqueo con borrador pendiente y reapertura de atención |
| MZ-11 | Mis mesas | Filtro de cuentas ocupadas o por cobrar asignadas al usuario actual |
| MZ-12 | Perfil | Usuario, rol, empresa/sede de demostración, cambio de tema y confirmación de cierre de sesión |

MZ-09 es parcial: edición de comensales/responsable, división y copias de comanda siguen pendientes. La recuperación de contraseña solo informa cómo acceder a la demo; no envía correos.

### Flujo principal

1. Iniciar sesión con uno de los usuarios de demostración.
2. Seleccionar una mesa libre.
3. Indicar comensales y referencia opcional.
4. Abrir la mesa y consultar la carta.
5. Seleccionar un producto y completar su configuración.
6. Agregar productos al borrador y revisar cantidades y subtotal.
7. Revisar y confirmar la nueva ronda.
8. Consultar los trabajos simulados de Cocina y/o Barra.
9. Agregar otra ronda si corresponde: solo se envían las novedades.
10. Consultar la precuenta y solicitarla a caja cuando no existan pendientes.

### Rutas

| Ruta | Resultado |
|---|---|
| `/login` | Página de acceso simulada, cargada de forma diferida |
| `/pos` | Operación del mozo; redirige a login si falta sesión |
| `/` | Redirección a `/pos` |
| Cualquier otra | Redirección a `/pos` |

Mesas, carta, cuenta y perfil se coordinan como vistas internas del POS. Las interacciones de apertura, producto, confirmación, precuenta, acciones, historial, traslado, anulación y salida usan un modal Ionic. No se crearon doce rutas independientes.

## 4. Arquitectura aplicada

Se utilizó la skill `angular-architecture` para conservar los límites entre vistas, componentes visuales, contratos y datos simulados, sin introducir capas sin consumidor.

```text
src/
  main.ts                         Arranque y proveedores
  app/
    app.ts                        ion-app y ion-router-outlet
    routes.ts                     Rutas y guard de sesión demo
    core/
      contracts.ts                Modelos, puerto y token RESTAURANT
      session.ts                  Sesión simulada compartida
    features/
      auth/login.page.ts          Login con Reactive Forms
      pos/
        pos.page.ts               Coordinación del caso de uso
        pos.page.html             Plantilla del POS y diálogos
        components/
          table-card.ts           Presentación de una mesa
          product-card.ts         Presentación de un producto
          *.stories.ts            Estados para Storybook
    mocks/
      fixtures/restaurant.ts      Datos reproducibles
      services/restaurant.mock.ts Implementación de RestaurantPort
    shared/ui/icon.ts             Icono técnico decorativo
  theme/tokens.scss               Tokens y temas
  assets/images/                  Fotografías locales y procedencia
  global.scss                     Estilos, responsive e integración
```

### Dependencias y responsabilidades

- `PosPage` coordina la vista y consume el token `RESTAURANT`; no importa fixtures ni la clase mock.
- `RestaurantPort` define el contrato que implementa `RestaurantMock`.
- `main.ts` configura la inyección de la implementación simulada.
- Los componentes de mesa y producto reciben entradas y emiten eventos; no consultan datos.
- Los elementos del dominio POS permanecen dentro de su feature.
- `shared/ui` contiene únicamente el icono técnico compartido.
- `core` no depende de páginas, componentes visuales ni mocks.

El script `scripts/check-architecture.mjs` comprueba algunas direcciones de importación: features hacia mocks, shared hacia dominio, core hacia capas superiores y componentes hacia servicios/sesión. Es una comprobación basada en patrones, no un analizador completo del grafo de dependencias.

## 5. Modelos y contrato del mock

| Modelo | Responsabilidad |
|---|---|
| `Table` | Identidad, empresa/sede, salón, capacidad, estado, responsable, comensales y referencia |
| `Product` | Identidad, nombre, descripción, categoría, precio, estación, disponibilidad y variantes |
| `Line` | Producto seleccionado, precio de la línea, cantidad, configuración, observación y estación |
| `PrintJob` | Identidad, estación, estado simulado y campo de copia |
| `Round` | Identidad, líneas enviadas, trabajos y hora |
| `Account` | Mesa, borrador, rondas, estado e historial |
| `Scenario` | Escenario seleccionado para la demostración |

El campo `copy` existe en el contrato, pero la creación de copias no está implementada. Los identificadores de empresa y sede presentes en mesas no constituyen aislamiento multiempresa completo.

### Operaciones de RestaurantPort

| Operación | Función |
|---|---|
| `load` | Simular espera y errores de carga |
| `setScenario` | Cambiar el escenario |
| `reset` | Restaurar fixtures y escenario normal |
| `open` | Abrir una mesa libre y crear su cuenta |
| `add` | Agregar o editar una línea de borrador |
| `quantity` | Cambiar cantidad y retirar líneas en cero |
| `confirm` | Guardar una ronda y crear trabajos por estación |
| `retry` | Reintentar un trabajo fallido o incierto |
| `prebill` | Solicitar precuenta y actualizar los estados |
| `reopen` | Reabrir atención después de solicitar precuenta |
| `transfer` | Trasladar una cuenta o unirla con otra |
| `cancelSent` | Registrar un ajuste de anulación con motivo y autorización |

### Reglas simuladas

- Los importes se almacenan y calculan en céntimos enteros; se presentan en soles.
- Una apertura exige mesa libre y un número entero de comensales dentro de su capacidad.
- Al abrir una mesa se asigna el mozo de la sesión actual.
- Productos agotados, cantidades inválidas y variantes obligatorias incompletas se rechazan.
- El extra de queso agrega 400 céntimos a cada unidad de la línea.
- Cada configuración agregada se conserva como una línea; editar actúa sobre su identificador.
- Las líneas enviadas conservan nombre, precio y configuración de la ronda.
- Una confirmación guarda únicamente el borrador actual y luego lo vacía.
- Un conjunto de operaciones pendientes por mesa evita duplicar confirmaciones simultáneas en esta instancia del mock.
- Los trabajos se generan para las estaciones presentes en la ronda.
- Un fallo de impresión simulado no elimina la ronda guardada.
- El reintento conserva el identificador del trabajo.
- Las anulaciones exigen motivo y el texto de autorización demo `SUPERVISOR`; conservan la línea original y agregan una ronda de ajuste negativo con aviso a estación.
- Una segunda anulación de la misma línea se rechaza.
- La precuenta exige consumo enviado y ausencia de productos pendientes.
- Solicitar precuenta cambia la cuenta a `Por cerrar` y la mesa a `Por cobrar`.
- Reabrir cambia la cuenta a `Abierta` y la mesa a `Ocupada`.
- El traslado exige destino libre; la unión exige destino ocupado; se rechaza la propia mesa como destino.
- El historial se conserva durante traslado/unión y la mesa de origen se libera.

La protección de doble confirmación es local y en memoria: no implementa idempotencia distribuida, transacciones ni concurrencia de servidor.

## 6. Datos de demostración

- Empresa: `empresa-a`.
- Sede: `centro`, presentada como Sede Centro, Lima.
- Usuarios: Carlos y Andrea.
- Mesas: 20, desde M01 hasta M20.
- Salones: Principal, Terraza, VIP y Barra, con cinco mesas cada uno.
- Capacidades: cuatro o seis personas.
- Estados iniciales: ocho libres, seis ocupadas, dos por cobrar, dos en limpieza y dos bloqueadas.
- Las cuentas ocupadas/por cobrar incluyen una ronda inicial de dos Alitas BBQ, por S/ 56.00, con trabajo simulado de Cocina.

| Producto | Precio | Estación | Particularidad |
|---|---:|---|---|
| Hamburguesa de la casa | S/ 25.00 | Cocina | Término obligatorio; extra de queso opcional |
| Alitas BBQ | S/ 28.00 | Cocina | Disponible |
| Papas de la casa | S/ 16.00 | Cocina | Disponible |
| Pisco Sour | S/ 22.00 | Barra | Disponible |
| Cerveza artesanal | S/ 12.00 | Barra | Disponible |
| Limonada de hierbabuena | S/ 10.00 | Barra | Disponible |
| Lomo saltado | S/ 38.00 | Cocina | Agotado |

Los datos son ficticios. El estado desaparece al recargar la aplicación. Cerrar sesión no reinicia el servicio de datos que sigue vivo en la misma ejecución.

## 7. Laboratorio de escenarios

Se añadió una sección desplegable al pie del POS para cambiar el escenario y reiniciar datos.

| Escenario | Efecto |
|---|---|
| Normal | Operación habitual con espera simulada de aproximadamente 300 ms en operaciones asíncronas del servicio |
| Catálogo vacío | La vista de carta presenta su estado sin productos |
| Error de carga | La carga y las operaciones que usan la espera del servicio fallan con mensaje recuperable |
| Impresión parcial | El primer trabajo generado queda en error; otros trabajos, si existen, quedan enviados de forma simulada |
| Impresión incierta | Los trabajos generados quedan con estado incierto |
| Sin conexión | Las operaciones asíncronas que usan la espera fallan; el borrador existente permanece en memoria |
| Permiso denegado | Se rechaza la anulación aunque se escriba la autorización de demostración |
| Reiniciar datos | Acción que restaura fixtures y escenario normal |

La desconexión es un escenario de UI. No existe detección de red, caché persistente ni sincronización offline. La latencia no tiene un selector configurable en esta entrega.

## 8. Diseño visual, responsive y accesibilidad

### Identidad y tokens

- Marca azul petróleo y menta, con tokens semánticos en `src/theme/tokens.scss`.
- Temas claro y oscuro mediante la clase `dark` en el elemento raíz.
- Variables de Ionic enlazadas a los tokens de la aplicación.
- Tipografía Inter y números tabulares en importes.
- Estados de mesa comunicados con texto y color.
- Superficies, bordes, radios, separación y elevación definidos mediante estilos compartidos.
- Fotografías incluidas localmente; no requieren solicitudes externas durante la navegación.

### Composición responsive

- Escritorio: barra lateral, cabecera, cuadrícula y carta con panel de pedido simultáneo.
- Tablet: navegación lateral compacta y adaptación de columnas/paneles.
- Móvil: navegación inferior, cuadrículas de dos columnas y botón de acceso al pedido.
- El pedido móvil se muestra en un panel dedicado dentro del POS.
- Diálogos Ionic para las interacciones que requieren foco.
- Navegación inferior y acciones consideran `safe-area-inset-bottom`.
- El estado reside fuera de la disposición CSS y no se reinicia por cambiar el ancho de pantalla; no hay una prueba automática específica de cambio de viewport durante el mismo pedido.
- El modo plano es una distribución conceptual de consulta, sin coordenadas físicas ni arrastre/editor.

### Medidas de accesibilidad

Controles nativos, nombres accesibles en acciones con iconos, foco visible, campos etiquetados, mensajes de error con `role="alert"`, avisos con `role="status"`, iconos decorativos ocultos a tecnologías asistivas y respeto de `prefers-reduced-motion`.

No se ha certificado conformidad WCAG ni se ha completado una auditoría de lector de pantalla, contraste de todas las combinaciones o dispositivos físicos.

## 9. Componentes y Storybook

| Componente | Entradas | Salidas | Función |
|---|---|---|---|
| `rb-table-card` | `table`, `consumption` en céntimos | `select` | Estado, capacidad, responsable, consumo y selección de mesa |
| `rb-product-card` | `product` | `select` | Fotografía, nombre, descripción, estación, precio y disponibilidad |
| `rb-icon` | `name` | Ninguna | Icono Ionicons decorativo |

`rb-root`, `rb-login` y `rb-pos` son componentes de aplicación/página. No se creó por adelantado todo el catálogo `rb-*` propuesto en la especificación.

Storybook incluye:

- Mesa: libre, ocupada, por cobrar, limpieza y bloqueada.
- Producto: disponible, agotado y nombre largo.
- Selector global de tema claro/oscuro.
- Estilos globales compartidos con la aplicación y assets locales.
- Configuración TypeScript propia y compilación mediante el builder Angular de Storybook.

## 10. Ejecución local y comandos

### Instalación y aplicación

```sh
npm ci
npm start
```

Abrir [http://localhost:4200](http://localhost:4200).

| Tipo | Valor de demostración |
|---|---|
| Usuario | `carlos` o `andrea` |
| Contraseña | `demo` |
| Autorización de anulación | `SUPERVISOR` |

Estas cadenas solo sirven para la simulación local; no existe autenticación o autorización segura.

### Verificación y herramientas

```sh
# Compilación de producción
npm run build

# Reglas del mock: seis casos con el runner de Node
npm test

# Comprobación básica de fronteras de imports
npm run check:architecture

# Instalar navegador y ejecutar el flujo en móvil/escritorio
npx playwright install chromium
npm run e2e

# Catálogo de componentes
npm run storybook
npm run build-storybook

# Formato
npm run format
npm run format:check
```

La compilación de la aplicación se genera en `dist/restobar`; Storybook en `storybook-static`. Los resultados de Playwright y sus capturas se guardan en `test-results`. Estas carpetas, `node_modules`, `.angular`, `out-tsc`, `playwright-report` y `.DS_Store` se excluyen de Git.

## 11. Pruebas y resultados de la implementación

Los siguientes resultados corresponden a las ejecuciones realizadas al preparar la entrega de código; la redacción de este informe no implica una nueva ejecución de pruebas.

| Verificación | Resultado registrado |
|---|---|
| Compilación de producción | Correcta |
| Compilación de Storybook | Correcta |
| Pruebas del mock | 6 correctas |
| Flujo Playwright | 2 ejecuciones correctas: escritorio y móvil |
| Fronteras de arquitectura | Correctas según las reglas del script |
| Comprobación de formato | Correcta |
| Revisión visual | Capturas de mesas, carta y cuenta revisadas durante el desarrollo |

### Cobertura de las seis pruebas del mock

1. Apertura dentro de capacidad y rechazo de apertura sobre mesa ocupada.
2. Bloqueo de variantes incompletas y productos agotados.
3. Doble confirmación sin duplicado, separación por estaciones y segunda ronda con novedades.
4. Conservación del pedido ante error de impresión y reintento con el mismo identificador.
5. Bloqueo de precuenta con pendientes, conservación del borrador en desconexión simulada y reset reproducible.
6. Autorización de anulación, conservación de la ronda original, ajuste del total y rechazo de anulación repetida.

### Cobertura de navegador

Un mismo flujo se ejecuta en Chromium a 1440 × 1000 y 390 × 844 píxeles: login, apertura, selección de hamburguesa, validación de variante, agregado, revisión, confirmación, consulta de impresión simulada y solicitud de precuenta. Comprueba ausencia de errores JavaScript y de desbordamiento horizontal al finalizar.

Las pruebas no cubren exhaustivamente todas las acciones, todos los escenarios ni todos los criterios de aceptación del producto. Traslado/unión, selección de tema y accesibilidad integral requieren ampliar su validación.

## 12. Documentación y activos entregados

| Archivo o carpeta | Contenido |
|---|---|
| `RESTOBAR-especificacion-ui-first.md` | Especificación consolidada original; describe también alcance futuro |
| `README.md` | Inicio rápido, arquitectura, flujo y pendientes |
| `docs/01-producto/` | Visión, stack, requisitos, reglas y requisitos no funcionales |
| `docs/02-design-system/` | Foundations, temas, componentes e integración UI |
| `docs/03-ux-ui/` | Mapa de pantallas, flujos, vistas y seis referencias SVG conceptuales |
| `docs/04-implementacion/` | Guía UI First, mock, reglas, aceptación, roadmap y estado implementado |
| `docs/04-implementacion/06-estado-ui.md` | Resumen técnico del estado de la primera entrega |
| `.storybook/` | Configuración del catálogo y selector de tema |
| `src/assets/images/README.md` | Procedencia y uso ilustrativo de fotografías |
| `scripts/check-architecture.mjs` | Verificación básica de imports |
| `tests/restaurant.test.ts` | Pruebas de reglas del mock |
| `tests/e2e/waiter.spec.ts` | Prueba del flujo del mozo |
| `ENTREGA-DESARROLLO.md` | Este informe consolidado |

Las fotografías son ilustrativas de Unsplash y no representan necesariamente el producto exacto del negocio. Su procedencia y licencia se referencian en el README de imágenes. La fuente Inter se distribuye desde el paquete Fontsource con su licencia correspondiente.

## 13. Control de versiones y publicación del código

Se inicializó Git en la carpeta del proyecto y se configuró:

```text
Rama: main
Remoto origin: https://github.com/neslijhan/RestobarA.git
Commit inicial: 34c3a8c
Mensaje: feat: implementar UI inicial del mozo en Ionic y Angular
```

El commit inicial contiene 69 archivos y se publicó mediante `git push -u origin main`. La rama local quedó siguiendo `origin/main`.

La publicación corresponde al código en GitHub. No se realizó despliegue de la aplicación a un servicio de hosting, publicación de PWA ni distribución móvil. Este informe se crea después del commit inicial y no forma parte de ese commit.

## 14. Pendientes y límites de esta entrega

### Funciones del mozo por completar

- Edición posterior de comensales y responsable.
- Copias y reimpresión de comanda con identificación explícita.
- División de cuentas y permisos detallados.
- Selector de empresa y sucursal con fixtures de varias empresas.
- Plano con coordenadas reales y editor reservado a administración.
- Persistencia de borradores y recuperación después de recargar.
- Escenarios de latencia configurables y pruebas más amplias de interacciones.
- Revisión funcional detallada de traslado/unión, incluidos comensales, capacidad y estados de destino.
- Aprobación visual y validación completa de accesibilidad.

### Módulos siguientes del producto

- Para llevar y delivery.
- Caja, apertura/cierre de turnos, movimientos y arqueo.
- Cobros, división, pagos parciales/mixtos, descuentos y propinas.
- Historial de ventas y devoluciones.
- Backoffice: catálogo, configuración, usuarios, permisos, sucursales, estaciones, impresoras, reportes y auditoría.
- Super Admin: empresas, planes, límites, activación y soporte.

### Infraestructura e integraciones diferidas

- NestJS, API REST, Socket.IO y backend real.
- PostgreSQL, Prisma y persistencia de servidor.
- Autenticación, permisos y aislamiento multiempresa reales.
- Transacciones, concurrencia e idempotencia de servidor.
- Servicio de impresión e integración con impresoras físicas.
- Pagos reales y comprobantes tributarios.
- PWA, Capacitor y sincronización offline.
- Inventario, recetas y facturación SUNAT de las fases posteriores.
- Automatización CI/CD y despliegue público.

Los tickets de demostración no son comprobantes tributarios. El estado de impresión indica un resultado simulado; no acredita impresión física. La solicitud de precuenta no cobra, no cierra fiscalmente la venta y no libera la mesa por pago.

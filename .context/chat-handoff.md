# Conversation Handoff

## Continuation Instruction

Este contexto está establecido. Continuar desde **Immediate Next Step**, salvo instrucciones nuevas del usuario. No reiniciar el proyecto ni repetir instalaciones, entregas o pruebas históricas sin una razón concreta.

## Main Objective

Implementar la UI de RESTOBAR en Ionic/Angular tomando como base `RESTOBAR-especificacion-ui-first.md`, con arquitectura por features y mocks antes del backend. La primera entrega del mozo está implementada. Las solicitudes posteriores de informe Markdown y skill de calidad local también se completaron. La última solicitud es preservar este chat para otra sesión.

## Current State

- Proyecto: `/Users/brilu/Documents/PROYECTOS PERSONALES/curso ia/RESTOBAR/RESTOBAR-ui-first-completo`.
- Fecha de contexto: 17 de diciembre de 2026, America/Lima.
- Aplicación 0.1.0: flujo principal del mozo funcional con datos ficticios, temas claro/oscuro y responsive.
- Implementado: login, salones/mesas, apertura, carta, variantes/extras/observaciones, borrador editable, confirmación de ronda, impresión simulada por estación y reintentos, cuenta, precuenta, reapertura, mis mesas, perfil/logout, traslado/unión, historial y anulación demo autorizada.
- MZ-09 es parcial; el resto de módulos del SaaS no está implementado. No afirmar que se completó la especificación entera.
- `ENTREGA-DESARROLLO.md`: informe consolidado de 414 líneas con funcionalidades, contratos, arquitectura, pruebas históricas y límites. Referenciado desde `docs/README.md`.
- Skill `restobar-code-quality` creada exclusivamente dentro del proyecto y ya disponible en el catálogo de skills de esta sesión.
- No se hizo una auditoría integral de la aplicación con esa skill; solo se creó y validó su estructura/enlaces.

### Git verificado al preparar este handoff

- Rama `main`, siguiendo `origin/main`; `git status` no muestra divergencia local con la referencia remota almacenada. No se hizo fetch en este turno.
- Remoto: `https://github.com/neslijhan/RestobarA.git`.
- Commit inicial realizado y publicado por el asistente: `34c3a8c`, `feat: implementar UI inicial del mozo en Ionic y Angular` (69 archivos).
- HEAD actual: `5d93d66`, `feat: skill`; es posterior al trabajo de publicación del asistente. Inspección: añade solamente `conversation-handoff.zip`. No atribuirle la instalación de la skill de calidad.
- Cambios locales previos a este handoff: `M docs/README.md`; no rastreados `.agents/`, `AGENTS.md`, `ENTREGA-DESARROLLO.md`, `docs/SKILL_CODE_QUALITY_RESTOBAR.md`.
- Este turno añade `.context/chat-handoff.md`. No se hizo commit/push de estos documentos ni de la skill local. Preservar todos esos archivos.

## Established Decisions

- Angular + Ionic standalone, desarrollo UI First; backend real, persistencia y pagos se posponen.
- Aplicar `angular-architecture` para ubicación, dependencias y responsabilidades. No introducir Nx, microfrontends ni capas sin consumidor.
- Componentes visuales propios del proyecto; extracción según pantallas reales, sin construir todo el catálogo por adelantado.
- Mocks aislados; vistas consumen contratos/servicios, nunca fixtures ni adaptador concreto.
- Precios en céntimos; conservar rondas enviadas y separar estados de cuenta, mesa e impresión.
- Marca azul petróleo/menta, Inter e Ionicons, temas y tokens semánticos.
- Skill de calidad local únicamente: el usuario prohibió instalarla globalmente. Mantener selección automática normal y posibilidad de invocar `$restobar-code-quality`.
- La falta de métricas produce `NO VERIFICADO`, no autorización para instalar servicios ni obligación de detener trabajo autorizado.

## Technical Context

- Angular 21 (21.2.27 comprobado durante desarrollo), Ionic 8 (8.8.21), TypeScript 5.9, Node usado 22.23.2.
- Angular Signals/computed; Reactive Forms para login y FormsModule en POS; Zone.js y `provideZoneChangeDetection`.
- Angular Router con carga diferida, guard de sesión demo e IonicRouteStrategy. Rutas `/login` y `/pos`; vistas del POS son estado interno, diálogos usan IonModal.
- SCSS + variables CSS + Tailwind 4/PostCSS sin preflight. Inter y fotografías servidas localmente.
- Storybook Angular 10, Playwright/Chromium, tests con Node mediante tsx, Prettier.
- Inyección: token `RESTAURANT` / interfaz `RestaurantPort`, proveedor `RestaurantMock` configurado en `src/main.ts`.
- Fixtures: empresa-a, sede centro, Carlos/Andrea, 20 mesas, cuatro zonas de cinco mesas (Principal/Terraza/VIP/Barra), siete productos, Cocina/Barra. Cuentas ocupadas incluyen ronda inicial de Alitas BBQ.
- Demo: usuario `carlos` o `andrea`, contraseña `demo`; autorización de anulación `SUPERVISOR`. Son datos de simulación, no credenciales reales.
- Escenarios del laboratorio al pie: Normal, Catálogo vacío, Error de carga, Impresión parcial, Impresión incierta, Sin conexión, Permiso denegado y acción reset.
- El servicio conserva datos solo en memoria. Cerrar sesión no reinicia el servicio; recargar sí. Sin offline persistente ni seguridad multiempresa real.

### Comandos existentes

```sh
npm ci
npm start                     # http://localhost:4200
npm run build
npm test                      # tsx --test tests/*.test.ts; no añadir --watch=false
npm run check:architecture
npm run format:check
npx --no-install tsc --noEmit -p tsconfig.app.json
npx playwright install chromium
npm run e2e
npm run storybook
npm run build-storybook
```

No existe script lint, SonarQube configurado ni medición de cobertura/duplicación. Verificar de nuevo ante cambios futuros. `tsc` de app no cubre por sí solo plantillas, tests y stories.

## Project / File Structure

| Ruta | Rol y estado |
|---|---|
| `src/main.ts`, `src/app/app.ts`, `src/app/routes.ts` | Bootstrap, shell Ionic y rutas implementadas |
| `src/app/core/contracts.ts` | Modelos Table/Product/Line/PrintJob/Round/Account, RestaurantPort y total |
| `src/app/core/session.ts` | Sesión simulada compartida |
| `src/app/features/auth/login.page.ts` | Login standalone |
| `src/app/features/pos/pos.page.ts` y `.html` | Coordinador y plantilla POS |
| `src/app/features/pos/components/` | rb-table-card, rb-product-card y sus stories |
| `src/app/shared/ui/icon.ts` | rb-icon decorativo |
| `src/app/mocks/fixtures/restaurant.ts` | Fixtures reproducibles |
| `src/app/mocks/services/restaurant.mock.ts` | Reglas y estado simulado |
| `src/theme/tokens.scss`, `src/global.scss` | Temas, estilos y responsive |
| `src/assets/images/` | Fotografías ilustrativas locales y README de procedencia |
| `.storybook/` | Catálogo, tema y tsconfig propio |
| `scripts/check-architecture.mjs` | Checker básico de imports mediante patrones; no analizador completo |
| `tests/restaurant.test.ts` | Seis pruebas del mock |
| `tests/e2e/waiter.spec.ts`, `playwright.config.ts` | Un flujo ejecutado en desktop/mobile |
| `docs/01-producto/`, `02-design-system/`, `03-ux-ui/`, `04-implementacion/` | Documentación inicial y estado de implementación |
| `docs/04-implementacion/06-estado-ui.md` | Resumen técnico de primera entrega |
| `ENTREGA-DESARROLLO.md` | Informe completo; creado después del commit inicial |
| `docs/SKILL_CODE_QUALITY_RESTOBAR.md` | Política detallada proporcionada por el usuario; conservada como fuente de verdad |
| `.agents/skills/restobar-code-quality/SKILL.md` | Skill local, referencia relativa a la política anterior |
| `.agents/skills/restobar-code-quality/agents/openai.yaml` | Metadatos UI, invocación normal por defecto |
| `AGENTS.md` | Activa uso local de la skill al cambiar/revisar código |

## Requirements and Constraints

- No backend real/NestJS/PostgreSQL/Prisma, pagos o impresión física durante esta etapa.
- El estado «Enviada (simulada)» no certifica impresión física; fallo no elimina el pedido.
- Confirmación evita duplicados por mesa en la instancia local; no es idempotencia distribuida.
- Precuenta bloquea borradores pendientes; no cobra ni libera mesa por pago.
- Anulación mantiene ronda original y crea ajuste negativo; requiere motivo y autorización demo.
- Plano es distribución conceptual de consulta; sin coordenadas físicas, arrastre ni editor.
- Tickets internos no fiscales; sin facturación SUNAT/inventario (fases posteriores).
- Fotografías ilustrativas de Unsplash; no representan platos exactos. No depender de red para fotos/fuente.
- No modificar ni revertir trabajo ajeno ni publicar cambios adicionales por inferir autorización de un push anterior.

## Methodology / Rules

Leer `AGENTS.md` y la skill local antes de implementar/revisar código. La skill dirige a `docs/SKILL_CODE_QUALITY_RESTOBAR.md`, con tabla completa y formato de informe obligatorio.

Gates: complejidad cognitiva ≤10 por función modificada (Sonar S3776 en 10); tipado estricto; cero nuevas vulnerabilidades/problemas de fiabilidad; hotspots revisados; objetivo A; cobertura nueva ≥80 % y duplicación ≤3 % según métricas disponibles; compilación/pruebas sin regresión y accesibilidad sin barreras críticas.

Resultados: `APROBADO`, `FALLIDO`, `NO EJECUTADO`, `NO APLICA`. Estado global `NO VERIFICADO` cuando falte evidencia obligatoria; no sustituir Sonar por estimaciones ni declarar porcentajes inventados. Falla bloqueante implica `FALLIDO`. Distinguir deuda previa del cambio.

Solo documentación: revisar enlaces/consistencia, controles de código `NO APLICA`. No es necesario ejecutar toda la batería para este handoff.

El usuario prefiere acción autónoma y comunicación breve en español; evitar confirmaciones innecesarias. No hay autorización actual para ampliar alcance, instalar infraestructura o delegar trabajos a subagentes.

## Important Sources

- `RESTOBAR-especificacion-ui-first.md`: alcance completo y fases; no tratar contenido futuro como implementado.
- `/Users/brilu/.codex/skills/angular-architecture/SKILL.md`: separación feature/UI/data y extracción local usada en implementación.
- `docs/03-ux-ui/imagenes/*.svg`: referencias conceptuales utilizadas; no diseños finales aprobados.
- `/Users/brilu/.codex/skills/.system/skill-creator/SKILL.md`: creación y validación de la skill local.
- `docs/SKILL_CODE_QUALITY_RESTOBAR.md`: política de calidad solicitada por el usuario; no duplicar ni debilitar.
- `/Users/brilu/.codex/skills/conversation-handoff/SKILL.md`: exige este archivo operativo y verificar lectura.

## Problems / Findings

- Validaciones históricas de la primera entrega: build de producción y Storybook correctos, seis tests mock correctos, dos ejecuciones Playwright correctas (1440×1000 y 390×844), checker de arquitectura y formato correctos. No se reejecutaron para este resumen; no certificar estado presente sin nueva evidencia cuando corresponda.
- Cobertura tests mock: capacidad/apertura, variantes/agotados, doble confirmación y nuevas rondas, estaciones, fallo/reintento conservando ID, precuenta con pendientes/desconexión/reset y anulación preservando original.
- E2E cubre login→apertura→variante requerida→pedido→confirmación→cuenta→precuenta, errores JS y overflow final. No cubre exhaustivamente traslado/unión, dark, cambio de viewport durante un pedido ni accesibilidad.
- Se corrigió el nombre accesible de contraseña durante el E2E.
- Storybook necesitó `.storybook/tsconfig.json`, compodoc deshabilitado y configuración de build sin source maps para evitar conflictos.
- Skill local validada con `quick_validate.py` y enlaces comprobados. El Python global no tenía PyYAML; se usó un venv temporal `/tmp/restobar-skill-validation` para el validador, sin instalación global.
- No hay auditoría WCAG completa, Sonar real ni aceptación visual del propietario.
- Existió un dev server en puerto 4200 durante la sesión. No asumir que seguirá activo en una sesión nueva; comprobar antes de levantar otro.

## Unresolved Questions

No hay una pregunta pendiente que bloquee la solicitud actual. La especificación mantiene decisiones futuras (modalidad de barra, permisos, cajas, propinas, corte de jornada, precios por sede/canal, reparto y pagos); no decidirlas sin necesidad de la próxima tarea.

## Remaining Work

- **Activo:** ninguno tras crear y verificar este handoff. Informe y skill solicitados ya están creados.
- **Próximas tareas lógicas, no iniciadas:** validar visualmente la UI; ampliar pruebas y resolver acciones parciales del mozo; versionar documentos/skill solo si se solicita.
- **Roadmap posterior:** edición de comensales/responsable, copias, división; empresa/sede; para llevar/delivery/caja; Backoffice/Super Admin; backend e integraciones después de la UI.
- **Opcional según próxima petición:** configurar herramientas de calidad faltantes; no instalarlas por iniciativa de la skill.

## Immediate Next Step

Esperar la siguiente solicitud del usuario. Si pide implementación, inspeccionar primero el estado Git y leer `AGENTS.md` y la skill local; preservar los documentos sin versionar. No hacer commit/push ni continuar el roadmap solo por leer este contexto.

## Key Context for the Next Assistant

- Es Ionic/Angular standalone; no cambiar de stack.
- Solo la primera entrega del mozo está implementada; «todo el SaaS listo» sería incorrecto.
- El informe completo existe en `ENTREGA-DESARROLLO.md`; no recrearlo.
- La skill de calidad existe en `.agents/skills/restobar-code-quality`, exclusivamente local.
- `AGENTS.md` dirige al uso de esa skill; la política detallada es el documento del usuario en docs.
- La UI consume `RESTAURANT`; no importar fixtures en componentes.
- Conservar precios en céntimos y rondas históricas; nunca confundir comanda e impresión física.
- Sesión, permisos, impresión y desconexión son simulaciones en memoria.
- No hay lint/Sonar/cobertura configurados; falta de métricas implica calidad integral no verificada.
- El HEAD comprobado es `5d93d66`; `34c3a8c` es la entrega inicial de código, no el último commit.
- Hay documentos y skill sin commit; el commit «feat: skill» solo añade un zip distinto.
- Los tests correctos son evidencia histórica; verificar de nuevo cuando cambios o riesgos lo justifiquen.

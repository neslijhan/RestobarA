---
name: restobar-code-quality
description: Revisa y corrige la calidad de código nuevo o modificado del frontend Ionic/Angular de RESTOBAR antes de entregar una implementación, refactorización o PR. Aplica la política local de complejidad cognitiva máxima 10, tipado, pruebas, seguridad y accesibilidad con evidencia real.
metadata:
  version: "1.0.0"
---

# RESTOBAR · Calidad de código

Skill local de este repositorio. No instalarla en directorios globales ni extender sus reglas a otros proyectos.

## Política y alcance

Leer la [política del proyecto](../../../docs/SKILL_CODE_QUALITY_RESTOBAR.md) antes de revisar código. Contiene los gates, severidades y el formato obligatorio del informe; mantener esa política como fuente de verdad, sin duplicarla en otros archivos.

Aplicar después de crear, editar, refactorizar o eliminar código, incluidos componentes, rutas, estilos, tokens, servicios y mocks; antes de entregar una implementación o preparar un PR. Para documentación solamente, comprobar consistencia y enlaces; los gates de código, compilación y cobertura son `NO APLICA`.

La revisión se limita a los cambios de la tarea y sus rutas afectadas. Separar deuda preexistente de regresiones. No convertir la revisión en una refactorización integral ni introducir backend, dependencias, configuración de servidor o publicación sin que la tarea lo requiera.

## Revisar los cambios reales

- Inspeccionar `git status --short`, `git diff --stat`, `git diff` y `git diff --cached`. Leer directamente los archivos nuevos no rastreados. Para un PR, usar su base real; no asumir una rama inexistente.
- Revisar comportamiento, casos de error, tipado, responsabilidades, duplicación, efectos secundarios y pruebas del código afectado.
- Mantener componentes visuales sin acceso al mock; las páginas consumen el contrato `RESTAURANT`, los fixtures permanecen en `src/app/mocks` y los tokens visuales en `src/theme`.
- Preservar precios en céntimos, rondas enviadas, separación de cuenta/mesa/impresión, prevención de doble confirmación y conservación del pedido ante fallo de impresión cuando la tarea toque estos flujos.
- Las credenciales `carlos`/`andrea`, `demo` y `SUPERVISOR` están documentadas como fixtures de simulación; no confundirlas con secretos de producción. Revisar cualquier credencial nueva y no presentar la sesión mock como seguridad real.
- Identificar cada hallazgo con archivo/línea, severidad, impacto y corrección. Corregir bloqueantes dentro de la tarea y volver a ejecutar los controles afectados; preservar cambios ajenos.

## Gates

Aplicar los límites y estados de la política enlazada:

- Complejidad cognitiva máxima **10** por función/método nuevo o modificado, medida por Sonar `typescript:S3776` configurado en 10. Una estimación manual no certifica la puntuación.
- Mantener TypeScript estricto y `strictTemplates`; evitar nuevos `any`, supresiones, casts inseguros o aserciones no nulas para ocultar errores.
- Cero problemas nuevos de fiabilidad y vulnerabilidades; hotspots nuevos revisados al 100 %; objetivo A de fiabilidad, seguridad y mantenibilidad. Hallazgos nuevos altos/bloqueantes impiden aprobar.
- Cobertura de código nuevo **≥80 %** y duplicación nueva **≤3 %** cuando existan métricas. Las pruebas correctas no demuestran cobertura; Prettier y el script de arquitectura no sustituyen lint ni Sonar.
- Sin regresiones de compilación, tipos o pruebas. Revisar las barreras críticas de accesibilidad en la UI modificada, estados de interacción, teclado y foco.

No activar nuevas opciones estrictas para todo el repositorio de forma incidental: conservar la configuración vigente y evaluar cambios de configuración según el alcance. No rebajar reglas ni excluir código para aprobar.

## Verificaciones disponibles

Ejecutar desde la raíz y volver a inspeccionar `package.json` y las configuraciones antes de elegir comandos: la infraestructura puede cambiar.

| Control | Comando actual | Cuándo |
|---|---|---|
| Tipado de la aplicación | `npx --no-install tsc --noEmit -p tsconfig.app.json` | Cambios TypeScript de la aplicación; no cubre por sí solo plantillas, stories ni tests |
| Compilación Angular y plantillas | `npm run build` | Cambios de aplicación, estilos o configuración de build |
| Fronteras básicas | `npm run check:architecture` | Cambios de imports, ubicación o responsabilidades |
| Formato | `npm run format:check` | Archivos de código/configuración incluidos en su script |
| Reglas del mock | `npm test` | Cambios de comportamiento, contratos o datos que afecten estas pruebas; no añadir flags de otro runner |
| Flujo en navegador | `npm run e2e` | Cambios en navegación o interacción del mozo y responsive |
| Catálogo | `npm run build-storybook` | Componentes documentados, stories, estilos globales o integración de Storybook |

Actualmente no hay script `lint`, escáner/configuración SonarQube ni medición de cobertura/duplicación configurados. Revalidar esta situación al usar la skill. Si faltan herramientas, navegador, acceso o métricas, registrar `NO EJECUTADO` con la causa; no instalar infraestructura automáticamente ni afirmar que pasó.

Las pruebas nuevas deben cubrir comportamiento y riesgos del cambio, no reproducir la implementación. Una corrección de formato o documentación no exige agregar pruebas de comportamiento. No repetir verificaciones satisfactorias salvo nuevos cambios o riesgos sin resolver.

## Informe y decisión

Usar el formato **RESTOBAR · Revisión de calidad** de la política, con alcance/base, tabla de controles y evidencia, hallazgos, correcciones, comandos/resultados y pendientes. Indicar cuando no haya hallazgos o correcciones.

- `FALLIDO` / `BLOQUEAR`: existe un gate bloqueante incumplido, aunque falten otras mediciones.
- `NO VERIFICADO` / `PENDIENTE DE VERIFICACIÓN`: no se conocen fallos bloqueantes, pero falta evidencia obligatoria. No declarar aprobación integral ni certificación Sonar.
- `APROBADO` / `APROBAR`: todos los controles obligatorios aplicables tienen evidencia satisfactoria y no quedan bloqueantes.
- `NO APLICA`: el control no corresponde a los archivos o comportamiento de esta tarea; explicar por qué.

Entregar las correcciones y los resultados verificables aunque el gate quede pendiente por herramientas ausentes. Un resultado no verificado no obliga por sí solo a pedir permiso, detener trabajo autorizado ni configurar servicios externos. No solicitar confirmaciones adicionales por esta skill; respetar las autorizaciones y el alcance de la tarea.

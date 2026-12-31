---
name: restobar-code-quality
version: 1.0.0
description: >
  Audita todos los cambios de código realizados en RESTOBAR antes de dar una tarea
  por terminada. Aplica gates de calidad inspirados en SonarQube, complejidad cognitiva
  máxima de 10, TypeScript estricto, pruebas y revisión de seguridad, accesibilidad
  y mantenibilidad. Utilizar después de implementar o modificar código y antes de
  informar que el trabajo está completo.
---

# Skill: RESTOBAR Code Quality Gate

## Objetivo

Garantizar que **cada implementación o modificación** de RESTOBAR se revise sobre **los cambios reales** (no solo sobre la intención del desarrollo), evitando deuda técnica nueva y regresiones. Esta skill funciona como un **gate de aprobación**: si un requisito bloqueante falla, la tarea no se declara completada.

## Contexto técnico del proyecto

- **Frontend:** Ionic + Angular + TypeScript con componentes propios y estilos/tokens de RESTOBAR (incluido el tema azul petróleo).
- **UI:** componentes reutilizables dentro del proyecto, sin introducir librerías visuales nuevas sin justificación.
- **Datos temporales:** mocks sencillos aislados en su carpeta. **No exigir backend real** mientras se construyen las pantallas.
- **Alcance de esta skill:** frontend, componentes compartidos, utilidades, tests y mocks; adaptar los comandos al repositorio real.
- **Principio central:** validar primero el **código nuevo o modificado** y evitar atribuir al cambio defectos preexistentes.

## Cuándo ejecutar

**Ejecutar obligatoriamente:**

1. Después de crear, editar, refactorizar o eliminar código fuente.
2. Después de modificar componentes, servicios, estilos, tokens, rutas o mocks.
3. Antes de cerrar una tarea, entregar una funcionalidad o preparar un PR.
4. Después de corregir problemas detectados por esta misma skill: **repetir la verificación**.

Si solo cambió documentación sin código, revisar integridad de enlaces y consistencia, pero señalar como `NO APLICA` los gates de compilación o cobertura.

## Procedimiento obligatorio

### 1. Identificar exactamente los cambios

- Inspeccionar `git status --short`, `git diff --stat`, `git diff`, `git diff --cached` y, si es necesario, el diff contra la rama base del PR (`git diff <base>...HEAD`).
- Incluir **archivos nuevos no rastreados**: `git diff` no los muestra. Revisarlos directamente.
- Determinar el conjunto de archivos modificados, dependencias afectadas y rutas de ejecución impactadas.
- No modificar ni revertir archivos ajenos a la tarea sin consentimiento.
- No asumir que una herramienta ha pasado sin ejecutar su comando y observar su salida.

### 2. Revisar código línea por línea

Para cada cambio, evaluar:

- Comportamiento correcto y casos límite (nulos, errores, cargas, estados vacíos, reintentos).
- Claridad de nombres, responsabilidades y separación de lógica/presentación.
- Duplicaciones evitables, funciones largas, anidaciones y efectos secundarios.
- Limpieza de imports, variables, ramas muertas, `console.log` de depuración y código comentado.
- Gestión de errores sin `catch` vacío ni silenciamiento de excepciones.
- Contratos de componentes, inputs/outputs, reactividad y limpieza de suscripciones/recursos.
- Compatibilidad con arquitectura, convenciones y tokens visuales definidos para RESTOBAR.
- Tests correspondientes al comportamiento nuevo o modificado.

### 3. Ejecutar verificaciones automáticas disponibles

Detectar los scripts reales en `package.json`; no inventar scripts ni afirmar ejecuciones inexistentes. Priorizar:

```bash
npm run lint
npx tsc --noEmit -p tsconfig.json
npm run test -- --watch=false
npm run build
```

**Nota:** los comandos son orientativos. Angular puede usar `ng test`, configuraciones `tsconfig.app.json` o herramientas como Vitest/Jest; usar la configuración real. Si falta una herramienta, registrar `NO EJECUTADO` y la causa, sin presentar el gate como aprobado.

Cuando SonarQube/SonarCloud esté configurado, ejecutar el escaneo del proyecto o consultar sus resultados y **verificar el Quality Gate real**. No simular su resultado.

### 4. Evaluar gates y corregir

Documentar cada infracción con `ruta:línea`, severidad, regla y propuesta. Corregir todos los bloqueantes dentro del alcance y **volver a ejecutar** las validaciones afectadas. No reducir la cobertura, excluir archivos o desactivar reglas para forzar un resultado favorable.

## Gates obligatorios

La siguiente tabla establece la **política de RESTOBAR**. Se inspira en los indicadores de SonarQube para código nuevo, pero **no representa una configuración universal ni afirma ser el Quality Gate instalado**: verificar y configurar el servidor si existe.

| Gate | Política RESTOBAR | Resultado si incumple |
|---|---|---|
| Complejidad cognitiva | **Máximo 10 por función/método** en código nuevo o modificado; regla Sonar `typescript:S3776` con umbral configurado en **10**. | **BLOQUEA** |
| Tipado TypeScript | `strict: true`; no introducir `any` explícito o implícito, `@ts-ignore`, casts inseguros o `!` para eludir nulabilidad. Excepciones justificadas y revisadas. | **BLOQUEA** |
| Bugs y fiabilidad | **0 nuevos problemas de fiabilidad**; objetivo de clasificación **A** en código nuevo. | **BLOQUEA** |
| Vulnerabilidades y seguridad | **0 vulnerabilidades nuevas**; objetivo de clasificación **A**. Ningún secreto o credencial en repositorio. | **BLOQUEA** |
| Security Hotspots | **100 % revisados** en código nuevo. Una revisión puede concluir que el riesgo es seguro o requiere corrección; no equivale automáticamente a vulnerabilidad. | **BLOQUEA** si quedan sin revisar |
| Mantenibilidad | **0 issues nuevos de severidad bloqueante/alta** y objetivo de clasificación **A**. Corregir los demás issues nuevos o documentar la excepción. | **BLOQUEA** ante severidad alta/bloqueante |
| Cobertura | **≥ 80 %** de cobertura del código nuevo, cuando la infraestructura proporciona la métrica; priorizar ramas y lógica. | **BLOQUEA** si es medible y está por debajo |
| Duplicación | **≤ 3 %** de líneas duplicadas en código nuevo, según medición SonarQube. | **BLOQUEA** si es medible y supera el límite |
| Lint y compilación | Sin errores de lint, verificación de tipos ni build derivados del cambio. | **BLOQUEA** |
| Pruebas | Sin pruebas existentes rotas; tests nuevos para cambios de comportamiento y casos críticos. | **BLOQUEA** |
| Accesibilidad UI | Controles con nombre accesible, navegación por teclado, estados visibles, semántica y contraste suficiente; revisar lo modificado. | **BLOQUEA** ante barreras críticas |

**Regla de medición:** distinguir `APROBADO`, `FALLIDO`, `NO EJECUTADO` y `NO APLICA`. Si un gate obligatorio no se puede medir, el resultado general será **NO VERIFICADO**, nunca `APROBADO`. Los objetivos medidos por SonarQube requieren análisis real; la revisión manual no sustituye métricas objetivas.

## Normas específicas de TypeScript / Angular

### Tipado estricto

Mantener o adoptar, según el `tsconfig` real:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

- Preferir tipos explícitos para contratos públicos, respuestas mock, eventos, props y estados.
- Preferir `unknown` + validación/narrowing a `any` para datos externos.
- Evitar `as Tipo` como solución para ocultar un contrato incorrecto y evitar aserciones no nulas `!`.
- Modelar estados con *discriminated unions* cuando haya `loading | success | error`.
- Mantener `strictTemplates` en Angular cuando esté disponible y evitar expresiones de plantilla inseguras.
- No relajar configuración estricta existente para hacer pasar la compilación.

### Complejidad cognitiva ≤ 10

- Evaluar **cada función, método, callback complejo, guard o transformador** nuevo o modificado.
- Reducir condicionales anidados con *guard clauses*, funciones pequeñas con nombres claros y separación de responsabilidades.
- No dividir funciones artificialmente para ocultar complejidad: cada extracción debe representar una unidad coherente.
- La fuente de verdad de la puntuación es la regla Sonar `S3776` configurada en 10. Sin analizador, hacer revisión aproximada y marcar la puntuación como **no verificada automáticamente**.

### Angular / Ionic / UI propia

- Preferir componentes RESTOBAR reutilizables y sus tokens a estilos o colores repetidos en cada pantalla.
- Componentes con responsabilidad acotada; lógica de negocio fuera de las plantillas.
- Proteger estados `loading`, `empty`, `error`, `disabled` y confirmaciones cuando correspondan.
- Validar formularios y no confiar en la validación del navegador como única barrera.
- Usar correctamente los ciclos de vida, señales/observables y limpieza de suscripciones o efectos.
- Evitar `innerHTML` con datos no confiables, bypass de sanitización y exposición de secretos.
- Mantener semántica accesible, foco visible y uso correcto de componentes interactivos Ionic.
- Para mocks: datos tipados, consistentes y ubicados en carpeta aislada; no acoplar vistas a valores hardcodeados de producción.

## Clasificación de hallazgos

- **BLOCKER:** vulnerabilidad nueva, exposición de secretos, error de compilación, datos corruptos, complejidad >10, incumplimiento grave de tipos, cobertura/duplicación fuera del gate o falla de prueba.
- **HIGH:** fallo funcional relevante, regresión, problema grave de accesibilidad, mantenibilidad alta.
- **MEDIUM:** duplicación localizada, falta de test no crítico, manejo incompleto de estados, diseño difícil de extender.
- **LOW:** mejoras menores de legibilidad o consistencia.

Los hallazgos `BLOCKER` o `HIGH` impiden declarar la tarea aprobada. Cuando exista una excepción legítima, describir riesgo, motivo, responsable y acción futura; **una excepción documentada no convierte un gate fallido en aprobado**.

## Formato obligatorio del informe al finalizar cada uso

```markdown
## RESTOBAR · Revisión de calidad

**Estado global:** APROBADO | FALLIDO | NO VERIFICADO
**Alcance:** [archivos nuevos, modificados, eliminados y base de comparación]

| Control | Estado | Evidencia |
|---|---|---|
| Complejidad cognitiva ≤ 10 | ... | ... |
| TypeScript strict / strictTemplates | ... | ... |
| SonarQube: bugs / vulnerabilidades / hotspots / mantenibilidad | ... | ... |
| Cobertura nueva ≥ 80 % | ... | ... |
| Duplicación nueva ≤ 3 % | ... | ... |
| Lint / typecheck / build | ... | ... |
| Pruebas | ... | ... |
| Accesibilidad / seguridad UI | ... | ... |

### Hallazgos
- [SEVERIDAD] `ruta:línea` — descripción, impacto y corrección.

### Cambios efectuados durante la revisión
- [Correcciones realizadas; indicar si no hubo].

### Comandos y resultados
- `comando`: aprobado / fallido / no ejecutado (razón).

### Pendientes y riesgos
- [Indicar bloqueantes, mediciones no disponibles y deuda preexistente separada].

**Decisión:** APROBAR | BLOQUEAR | PENDIENTE DE VERIFICACIÓN
```

No marcar como `APROBADO` si existe un gate bloqueante fallido o sin medición obligatoria. Distinguir problemas preexistentes de los introducidos por la tarea sin ocultar ninguno.

## Checklist de cierre

- [ ] Identifiqué y revisé todos los archivos cambiados, incluidos los no rastreados.
- [ ] Revisé la lógica y las rutas afectadas.
- [ ] Ninguna función nueva/modificada supera complejidad cognitiva 10.
- [ ] Se preserva TypeScript estricto y el tipado seguro de plantillas.
- [ ] No hay nuevas vulnerabilidades, secretos ni hotspots sin revisar.
- [ ] Se satisfacen o se reportan explícitamente cobertura y duplicación de código nuevo.
- [ ] Ejecuté lint, typecheck, pruebas y build disponibles, con resultados reales.
- [ ] Verifiqué la accesibilidad y la reutilización de componentes/tokens RESTOBAR.
- [ ] Corregí los bloqueantes detectados y repetí las verificaciones relevantes.
- [ ] Emití informe con evidencia y decisión final.

## Instrucción final para el agente

> Al invocar esta skill, **no te limites a describir estándares**: inspecciona el diff real, verifica cada gate con las herramientas disponibles, corrige dentro del alcance, vuelve a validar y entrega el informe. Nunca afirmes que SonarQube, tests, cobertura o compilación pasan sin evidencia de ejecución. Ante falta de herramientas, acceso o métricas, informa `NO VERIFICADO` y explica exactamente qué falta.

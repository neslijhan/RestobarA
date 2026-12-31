# RESTOBAR · Revisión de calidad

**Estado global:** FALLIDO.  
**Decisión:** BLOQUEAR la aprobación de calidad por fallos funcionales HIGH confirmados.  
**Alcance:** revisión del código actual de `src`, con sus tests y configuración como evidencia auxiliar; base `5d93d66`. Sin diff de `src` respecto de HEAD, ni cambios staged en esa carpeta. Los hallazgos son preexistentes, no regresiones introducidas por esta revisión.  
**Modalidad:** solo informe. Ningún archivo fuente ni prueba fue modificado.

## Hallazgos

### 1. [HIGH] Unión de mesas: se pierden comensales del destino

**Ubicación:** `src/app/mocks/services/restaurant.mock.ts:203`.

`transfer(..., true)` ejecuta `dest.guests = source.guests` y después libera el origen. En los fixtures, unir M03 (2 comensales) a M02 (2 comensales) deja solo 2 en destino y ninguno en origen. El grupo de cuatro queda registrado como dos. La misma rama sobrescribe el responsable del destino sin una decisión explícita de reasignación.

**Evidencia:** ejecución directa del mock real mediante Node/tsx; cantidad total previa 4, posterior 2. No se sustituyó la implementación por una maqueta de reproducción.

**Corrección propuesta:** distinguir traslado y unión; sumar comensales en la unión y definir la asignación del responsable de la cuenta resultante. Validar la capacidad o aplicar una política explícita de grupo unido. Añadir pruebas de conservación para origen y destino.

### 2. [HIGH] Unión desde precuenta: estado de mesa y cuenta contradictorios

**Ubicación:** `src/app/mocks/services/restaurant.mock.ts:201`, en combinación con la rama de unión de las líneas 191–196.

Al unir M04, que está por cobrar, con M02, ocupada, se conserva la cuenta de M02 (`Abierta`), pero el estado de la mesa se calcula usando la cuenta de origen que se acaba de retirar. Resultado reproducido:

```json
{"table":"Por cobrar","account":"Abierta"}
```

La cuadrícula clasifica esa mesa como pendiente de cobro mientras su cuenta permite seguir agregando productos. El filtro y las acciones operan sobre estados incompatibles.

**Corrección propuesta:** resolver explícitamente qué estado corresponde a una unión con precuenta y actualizar mesa/cuenta resultante de forma coherente. Si exige reabrir atención, hacerlo antes de unir o rechazar la operación con explicación.

### 3. [MEDIUM] Traslado: referencia de la atención no llega al destino

**Ubicación:** `src/app/mocks/services/restaurant.mock.ts:198` y `:202`.

Abrir M01 con referencia `Cumpleaños` y trasladarla a M05 conserva la cuenta y sus rondas, pero no la referencia: M05 queda sin referencia y M01, ya libre, mantiene el texto. Se copian responsable y comensales, pero se omite este dato de la atención.

**Evidencia:** reproducción directa: referencia en origen `Cumpleaños`, referencia del destino `undefined` después del traslado.

**Corrección propuesta:** trasladar los metadatos de atención al destino y limpiar los del origen, conservando el historial. Para unión, definir cómo combinar referencias sin perderlas.

### 4. [MEDIUM] El límite de cantidad de la UI no se aplica al agregar

**Ubicación:** `src/app/features/pos/pos.page.html:559` y `src/app/mocks/services/restaurant.mock.ts:88`.

El campo declara `max="99"`, pero el botón llama a `add()` sin comprobar validez de formulario. El servicio solo valida cantidad entera y positiva. Es posible escribir 1000 en el campo y agregar el producto; el panel muestra 1000 unidades y calcula su importe. También el botón de incremento puede superar el máximo declarado.

**Evidencia:** reproducido en Chromium desde la UI real con Cerveza artesanal; `.quantity strong` mostró `1000`. La misma cantidad es aceptada por el servicio.

**Corrección propuesta:** acordar el límite y validarlo tanto en el formulario como en las operaciones de agregado/cambio de cantidad; presentar un mensaje claro. Si 99 no es un límite del producto, quitar esa restricción engañosa y definir los valores admitidos.

### 5. [MEDIUM] En tablet desaparece el acceso al perfil y al cierre de sesión

**Ubicación:** `src/global.scss:1029`, relacionado con `:860` y `:1181`; accesos en `src/app/features/pos/pos.page.html:42` y `:494`.

Entre 768 y 1023 px se oculta `.sidebar-bottom`, que contiene el botón de usuario. La navegación inferior con Perfil solo aparece hasta 767 px. El avatar de cabecera no es un control. Por tanto, desde la pantalla de mesas no existe acceso visible al perfil ni al cierre de sesión en ese intervalo.

**Evidencia:** Chromium a 900×1000: botón de usuario oculto, navegación inferior oculta y ningún botón accesible con nombre exacto Perfil.

**Corrección propuesta:** mantener un botón de perfil accesible en la barra compacta o cabecera para ese intervalo; comprobar acceso a logout en los tres tamaños de pantalla.

### 6. [MEDIUM] El panel móvil de pedido deja el foco detrás de la superposición

**Ubicación:** `src/app/features/pos/pos.page.html:384`, relacionado con `src/global.scss:1213`.

El panel se abre como un `aside` fijo que cubre el catálogo, sin trasladar el foco ni gestionar el contenido tapado. Después de pulsar «Ver pedido», Tab pasa a «Laboratorio de escenarios · mock», fuera del panel, en lugar de llevar al pedido. Es posible navegar por contenido visualmente cubierto.

**Evidencia:** Chromium a 390×844: panel abierto y `document.activeElement.closest('.order-panel')` devuelve `null` tras Tab; el elemento activo es el resumen del laboratorio.

**Corrección propuesta:** si el panel se comporta como una interacción modal, usar un modal/sheet Ionic con nombre accesible y gestión de foco, o implementar foco inicial, exclusión del fondo y restauración al cerrar. Si es una vista independiente, ocultar semánticamente la vista anterior y dirigir el foco al título de pedido.

### 7. [MEDIUM] Los diálogos carecen de nombre accesible

**Ubicación:** `src/app/features/pos/pos.page.html:502`.

Se presenta un título visible, pero el modal no declara `aria-label` ni vincula el título mediante `aria-labelledby`. No basta con comprobar el host: también se inspeccionó el elemento real `role="dialog"` generado dentro del Shadow DOM de Ionic.

**Evidencia:** diálogo de apertura con `aria-label=null`, `aria-labelledby=null`; el árbol accesible empieza por `dialog:` sin nombre y después contiene el heading «Abrir mesa 01».

**Corrección propuesta:** enlazar el título activo con el nombre accesible del modal utilizando los atributos públicos de Ionic; verificar apertura, producto, confirmación, precuenta y acciones con el árbol accesible.

## Controles y evidencia

| Control | Estado | Evidencia |
|---|---|---|
| Complejidad cognitiva ≤10 | NO EJECUTADO | No hay analizador Sonar S3776 configurado; no se asignó una puntuación manual como si fuera medición |
| TypeScript strict / strictTemplates | APROBADO para compilación | Configuración estricta vigente, typecheck independiente con salida 0 y build Angular correcto; no equivale a aprobar todos los patrones de tipado |
| Fiabilidad funcional | FALLIDO | Hallazgos 1 y 2, más fallos MEDIUM reproducidos |
| SonarQube: bugs/vulnerabilidades/hotspots/mantenibilidad | NO EJECUTADO | Sin configuración ni resultados de escáner disponibles |
| Cobertura nueva ≥80 % | NO EJECUTADO | No hay métrica configurada; seis tests correctos no prueban ese porcentaje. No se creó código nuevo en esta revisión |
| Duplicación nueva ≤3 % | NO EJECUTADO | Sin medición Sonar; no se infiere de revisión visual |
| Lint | NO EJECUTADO | No existe script/configuración de lint; Prettier no lo reemplaza |
| Typecheck / build | APROBADO | Typecheck independiente y compilación de producción con código 0 |
| Fronteras básicas | APROBADO según checker | `Architecture boundaries: OK`; el script no analiza toda la arquitectura |
| Formato | APROBADO | Prettier indica que todos los archivos coincidentes están formateados |
| Tests existentes | APROBADO | Seis pruebas del mock; dos ejecuciones E2E, desktop/mobile |
| Storybook | APROBADO para build | Compilación estática terminada correctamente |
| Accesibilidad UI | FALLIDO | Foco del panel móvil y nombre accesible de diálogos; no es una auditoría WCAG completa |
| Seguridad UI | NO EJECUTADO para certificación | Lectura estática sin auditoría automatizada. Las credenciales demo documentadas no se reportan como secretos reales |

## Comandos y resultados

Se recuperaron las salidas pendientes de la revisión interrumpida. Sus archivos revisados y configuraciones permanecen sin cambios respecto a HEAD; no se presentan como ejecuciones recién repetidas.

- `npm run build`: código 0, compilación Angular de producción correcta.
- `npm run check:architecture`: salida `Architecture boundaries: OK` recuperada.
- `npm run format:check`: salida `All matched files use Prettier code style!` recuperada.
- `npm test`: seis tests correctos, cero fallos; salida completa recuperada.
- `npm run e2e`: dos ejecuciones correctas, escritorio y móvil; salida recuperada.
- `npm run build-storybook`: código 0 recuperado y log con `Storybook build completed successfully`.
- `npx --no-install tsc --noEmit -p tsconfig.app.json`: vuelto a ejecutar por separado durante esta revisión, código 0. No se infirió su éxito del código final de una cadena de comandos.
- `node --import tsx --input-type=module`: reproducciones en memoria de unión, traslado y cantidad; ejecución terminada correctamente y anomalías observadas en los valores impresos.
- `node --input-type=module`, con Playwright ya instalado: reproducciones adicionales en Chromium de cantidad, foco móvil, navegación tablet y nombre accesible real del modal. No se instalaron dependencias ni se alteraron tests.

Los tests existentes cubren el recorrido principal y varias reglas del mock, pero no cubren los errores de unión/traslado ni estas barreras de accesibilidad. Su éxito no contradice las reproducciones adicionales.

## Cambios efectuados durante la revisión

Ningún cambio en `src`, pruebas ni configuración. Únicamente se creó este informe. Los documentos y skills locales que ya estaban modificados/no rastreados se conservaron. Sin commit, push ni despliegue.

## Pendientes y riesgos

- Prioridad: corregir la conservación de datos y coherencia de estados en unión; añadir pruebas de ambos lados de la operación.
- Después: conservar referencias, resolver acceso a perfil en tablet, gestión de foco/nombres y validación consistente de cantidades.
- Revisados estáticamente: arranque/rutas, sesión, contratos, mock/fixtures, coordinador POS, templates, componentes/stories, iconos, tokens/estilos, HTML inicial y procedencia declarada de assets. Las fotografías no fueron auditadas visual ni legalmente en esta revisión.
- No se certificaron contraste completo, lector de pantalla real, todos los tamaños/dispositivos, concurrencia distribuida, seguridad del servidor ni porcentajes de calidad Sonar.
- Backend real, impresión física, pagos, persistencia offline y otros módulos diferidos no se contabilizan como defectos de esta entrega UI First.

**Decisión:** BLOQUEAR la aprobación de calidad. La revisión está entregada; las correcciones quedan sin aplicar por la instrucción expresa de solo informe.

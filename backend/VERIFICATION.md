# RESTOBAR · Revisión de calidad

**Estado global** · NO VERIFICADO. 28 de diciembre de 2026. Node 22.23.2, npm 11.21.0.

**Alcance** · Flujo local de mozo hasta precuenta. Comparación con HEAD y revisión de archivos nuevos. API NestJS en backend, SQLite, contrato y sesión de Ionic, vistas POS, diálogo compartido, Storybook y pruebas. Las modificaciones previas de diseño se conservaron.

| Control | Estado | Evidencia |
|---|---|---|
| Complejidad cognitiva ≤ 10 | NO EJECUTADO | Revisión manual. Falta análisis S3776. |
| TypeScript strict / strictTemplates | APROBADO | tsc y build Angular y NestJS. |
| SonarQube, fiabilidad, seguridad, hotspots y mantenibilidad | NO EJECUTADO | Sin configuración de SonarQube. |
| Cobertura nueva ≥ 80 % | NO EJECUTADO | Sin instrumentación de cobertura. |
| Duplicación nueva ≤ 3 % | NO EJECUTADO | Sin medición SonarQube. |
| Lint | NO EJECUTADO | Sin script de lint. |
| Typecheck, build, formato y arquitectura | APROBADO | Compilación, Prettier, fronteras de imports y Storybook. |
| Pruebas | APROBADO | 13 del mock, 1 integración HTTP con SQLite, 8 de navegador. |
| Accesibilidad y seguridad UI | NO VERIFICADO | Foco inicial, Escape, controles accesibles y aislamiento de asignaciones comprobados. Pendiente auditoría integral. |

## Hallazgos y correcciones

- El primer build detectó una importación faltante de Line en src/app/core/contracts.ts. Se corrigió y se repitió la compilación.
- El flujo anterior abría la mesa antes de pedir. Ahora el primer producto inicia la atención y la cancelación exige un borrador vacío, ausencia de rondas y confirmación del mozo.
- La prueba HTTP comprobó rechazo de acceso a otra asignación, versión antigua, confirmación simultánea y conservación del pedido tras reiniciar el servidor. El navegador verificó el reintento de comanda y la cancelación en escritorio y móvil.

## Comandos y resultados

- `npm test --prefix backend`, `npm test`, `npm run e2e` y `npm run build` finalizaron con código 0.
- `npm run build-storybook`, `npm run check:architecture`, `npm run format:check`, `npx --no-install tsc --noEmit -p tsconfig.app.json`, `git diff --check` y `graphify update .` finalizaron con código 0.

## Pendientes y límites

El entorno utiliza credenciales ficticias y almacena sesiones en memoria. La base local conserva los pedidos. La impresión se simula y la prueba termina en la precuenta. El flujo anterior de traslado, unión y anulación de productos enviados sigue en el mock de pruebas. Quedan pendientes las métricas indicadas y la revisión integral de accesibilidad.

**Decisión** · PENDIENTE DE VERIFICACIÓN.

# Instrucciones para agentes de desarrollo

Lee README y todos los documentos de fase 0 antes de actuar. Si existe AGENTS.md en el repositorio, respeta su alcance y concilia conflictos con el usuario; no sobrescribirlo automáticamente. NestJS y ejecución local son requisitos. BD y ORM no definidos: prohibido elegirlos o instalar drivers sin autorización.

1. Inspecciona repositorio, cambios existentes y contratos frontend disponibles. No inventes archivos ni resultados.
2. Presenta plan, archivos afectados, riesgos y criterios de aceptación. Espera aprobación antes de escribir código.
3. Implementa por hitos, con tipado estricto y complejidad cognitiva <=10. Mantén negocio fuera de HTTP e infraestructura.
4. Usa herramientas disponibles y permisos mínimos. No exponer datos ni iniciar servicios externos.
5. Ejecuta verificaciones reales, revisa diff y documenta comandos, resultados y bloqueos. No declarar Sonar aprobado sin análisis.
6. Conserva cambios del usuario. No modificar frontend, publicar ni desplegar sin aprobación.

Si falta una decisión funcional, propone alternativas y solicita aprobación; no conviertas una suposición en requisito definitivo.

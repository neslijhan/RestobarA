# RESTOBAR 360 — Backend / Fase 0

Versión 0.1 · Propuesta para revisión. Este paquete define el desarrollo local del módulo de mesas y zonas; no contiene código ejecutable.

## Cómo utilizar esta documentación
Lee primero STACK y ARCHITECTURE, después MODULE-TABLES, DATA-MODEL y API-STANDARDS. Revisa seguridad, calidad y pruebas antes de aprobar el plan. AGENTS.md guía al agente de código. IMPLEMENTATION-PLAN.md contiene los hitos y PROMPT-IMPLEMENTATION.md permite iniciar el trabajo una vez aprobado.

## Alcance
Gestionar zonas y mesas, consultar disponibilidad y evitar conflictos concurrentes. La confirmación simulada de Caja libera la mesa al recibir el aviso de pago completo. Bloqueo, desbloqueo y cambio de zona de una mesa quedan para otra fase. La integración con Caja, pasarelas, pedidos, reservas, usuarios e Ionic se difiere.

## Ejecución futura
Tras inicializar el proyecto, instalar Node LTS y npm, copiar `.env.example` a `.env`, ejecutar `npm ci` (si existe lockfile) y `npm run start:dev`. Abrir `http://127.0.0.1:3000/api/docs`. Los scripts y URL son objetivos de implementación, no recursos existentes. Los datos ficticios se reinician al detener el proceso. No se necesita base de datos ni Docker.

## Glosario
- DTO: contrato de entrada o salida de datos.
- Repositorio: interfaz para acceder a datos sin acoplar el negocio a su almacenamiento.
- ORM: herramienta que relaciona objetos con datos persistidos; no seleccionado.
- E2E: prueba de extremo a extremo a través de HTTP.
- Concurrencia optimista: comprobar una versión antes de modificar un registro.

## Estado y decisiones
NestJS y ejecución local confirmados. BD y ORM deliberadamente abiertos. Los demás contratos son propuestas pendientes de aprobación y contraste con el frontend. No se ha inspeccionado el repositorio ni ejecutado pruebas. No usar este prototipo como POS real.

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

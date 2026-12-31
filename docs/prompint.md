Actúa como Senior Software Architect y Frontend Engineer especializado en Ionic 8.

Tu misión es implementar de principio a fin el flujo de apertura de una mesa y registro de su primer pedido en RESTOBAR.

**Contexto**

Antes de realizar cambios, analiza todos los archivos .md del proyecto, las definiciones de arquitectura, el sistema de diseño, las instrucciones de implementación y la skill de calidad de código.

Inspecciona los componentes existentes para identificar qué elementos puedes reutilizar.

**Alcance funcional**

Implementa un flujo que permita al mesero:

1. Visualizar las mesas disponibles.
2. Seleccionar una mesa y registrar el número de comensales.
3. Confirmar la apertura de la mesa.
4. Seleccionar productos del catálogo y modificar sus cantidades.
5. Visualizar el resumen y total del pedido.
6. Confirmar el registro del pedido.
7. Regresar al módulo de mesas y visualizar la mesa ocupada con su pedido asociado.

**Reglas de negocio**

- No permitir abrir una mesa que ya está ocupada.
- No permitir superar la capacidad de la mesa.
- No permitir agregar productos sin disponibilidad.
- No permitir confirmar un pedido vacío.
- Evitar registros duplicados ante múltiples clics.
- Si falla el registro del pedido, conservar los productos seleccionados y permitir una recuperación controlada.

**Restricciones técnicas**

- Utilizar Ionic 8 y los componentes personalizados de RESTOBAR.
- Respetar los tokens y lineamientos del Design System.
- Mantener desacoplados los módulos de mesas, catálogo y pedidos.
- Utilizar TypeScript con tipado estricto.
- Implementar los servicios mock en su carpeta correspondiente.
- No implementar un backend real.
- No introducir dependencias innecesarias.
- Mantener una complejidad cognitiva máxima de 10 por función.

**Estrategia de ejecución**

Analiza, planifica, implementa, ejecuta las pruebas y corrige los problemas encontrados de manera autónoma.

Utiliza el MCP de Figma, si está disponible, para consultar los diseños del módulo de mesas.

Al finalizar, ejecuta la skill de calidad de código y verifica los Quality Gates configurados de SonarQube.

**Criterios de aceptación**

- El flujo completo funciona desde escritorio y móvil.
- Los estados de la mesa y del pedido se mantienen consistentes.
- Las validaciones funcionales están implementadas.
- Los componentes compartidos son reutilizados.
- Los módulos mantienen responsabilidades independientes.
- Las pruebas cubren el camino feliz y los principales escenarios de error.

Entrega una implementación funcional, no únicamente una propuesta de código. Documenta los cambios, las decisiones técnicas y los resultados reales de las verificaciones.

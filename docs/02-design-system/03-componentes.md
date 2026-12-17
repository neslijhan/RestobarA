# Catálogo RESTOBAR UI
Crear componentes a partir de pantallas validadas, no todo el catálogo por adelantado. Standalone Angular, prefijo rb-, sin lógica de acceso a datos en componentes visuales.

| Grupo | Componentes candidatos |
|---|---|
| Primitivos | rb-button, rb-icon-button, rb-input, rb-textarea, rb-select, rb-checkbox, rb-radio, rb-switch, rb-badge, rb-avatar, rb-card, rb-divider, rb-spinner, rb-skeleton |
| Compuestos | rb-dialog, rb-bottom-sheet, rb-toast, rb-confirm-dialog, rb-search-bar, rb-data-table, rb-pagination, rb-date-picker, rb-filter-panel, rb-empty-state, rb-error-state, rb-quantity-selector, rb-file-upload |
| Layout | rb-app-shell, rb-sidebar, rb-header, rb-bottom-nav, rb-page-header, rb-tabs, rb-breadcrumb, rb-split-layout, rb-page-container |
| POS | rb-table-card, rb-table-grid, rb-floor-plan, rb-zone-selector, rb-product-card, rb-product-grid, rb-category-tabs, rb-product-modifiers, rb-order-item, rb-order-summary, rb-order-status, rb-order-bottom-bar, rb-command-ticket, rb-print-status, rb-customer-selector, rb-table-actions |
| Admin | rb-stat-card, rb-chart-card, rb-sales-table, rb-user-selector, rb-permission-matrix, rb-report-filter, rb-export-menu, rb-activity-timeline |

## Contrato de cada componente
Propósito, anatomía, entradas/salidas, variantes, tamaños, estados (normal, hover, focus, disabled, loading, error según aplique), teclado, accesibilidad, responsive, tokens, ejemplos y pruebas. Storybook con temas claro/oscuro y estados extremos.

## Primeros componentes
rb-button: primary/secondary/outline/ghost/danger, SM/MD/LG/XL, icono opcional, loading evita doble acción, disabled semántico. rb-input: etiqueta, ayuda, error, required, accesibilidad. rb-table-card: nombre, capacidad, estado, mozo, consumo, evento seleccionar. rb-product-card: imagen, nombre, precio, disponibilidad, agregar. rb-order-item: cantidad, configuración, precio histórico, estado, eventos editar/quitar. rb-order-summary: totales, pendientes, evento confirmar. Componentes de dominio no llaman directamente al mock.

import type { OperationSpec } from "./operation-types";

export const OPERATION_SPECS: Record<string, OperationSpec> = {
  "compras/ordenes-compra/nueva": {
    title: "Crear nueva orden de compra", description: "Cabecera comercial y líneas de producto en una sola operación transaccional.", endpoint: "/compras/ordenes-compra", backHref: "/compras/ordenes-compra", submitLabel: "Guardar orden", lineKey: "detalles",
    headerFields: [{ key: "numeroOrden", label: "N° de orden", required: true }, { key: "idProveedor", label: "ID proveedor", required: true }, { key: "idSucursalDestino", label: "ID sucursal destino", required: true }, { key: "idEmpleadoComprador", label: "Empleado comprador", required: true, defaultValue: "$USER" }, { key: "idEmpleadoPlanificador", label: "Empleado planificador" }, { key: "fechaEsperadaEntrega", label: "Fecha esperada", type: "date" }, { key: "horaEsperadaEntrega", label: "Hora esperada" }, { key: "fechaLimiteAutoCancelacion", label: "Límite auto-cancelación", type: "datetime-local" }, { key: "observaciones", label: "Observaciones", type: "textarea" }],
    lineFields: [{ key: "idProducto", label: "ID producto", required: true }, { key: "sku", label: "SKU", required: true }, { key: "cantidadSolicitada", label: "Cantidad", type: "number", required: true }, { key: "uxbAplicado", label: "UxB", type: "number", required: true }, { key: "costoUnitario", label: "Costo unitario", type: "number", required: true }]
  },
  "inventario/recepciones/nueva": {
    title: "Registrar recepción", description: "Registra cantidades recibidas, aceptadas y rechazadas por línea.", endpoint: "/inventario/recepciones", backHref: "/inventario/recepciones", submitLabel: "Guardar recepción", lineKey: "detalles",
    headerFields: [{ key: "idOrdenCompra", label: "ID orden de compra", required: true }, { key: "idProveedor", label: "ID proveedor", required: true }, { key: "idSucursal", label: "ID sucursal", required: true }, { key: "idEmpleadoSalaRecibio", label: "Recepcionista", required: true, defaultValue: "$USER" }, { key: "idUbicacionInventario", label: "Ubicación de inventario", required: true }, { key: "estadoRecepcion", label: "Estado", type: "select", options: ["EN_RECEPCION", "RECIBIDA_PARCIAL", "RECIBIDA_COMPLETA", "RECIBIDA_CON_OBSERVACION"], defaultValue: "EN_RECEPCION" }, { key: "observaciones", label: "Observaciones", type: "textarea" }],
    lineFields: [{ key: "idDetalleOrden", label: "ID línea OC", required: true }, { key: "idProducto", label: "ID producto", required: true }, { key: "sku", label: "SKU", required: true }, { key: "cantidadSolicitada", label: "Solicitada", type: "number", required: true }, { key: "cantidadRecibida", label: "Recibida", type: "number", required: true }, { key: "cantidadAceptada", label: "Aceptada", type: "number", required: true }, { key: "cantidadRechazada", label: "Rechazada", type: "number", required: true }, { key: "motivoRechazo", label: "Motivo rechazo" }]
  },
  "sala/reposiciones/nueva": {
    title: "Nueva reposición de sala", description: "Movimiento controlado desde stock de origen hacia la sala.", endpoint: "/sala/reposiciones", backHref: "/sala/reposiciones", submitLabel: "Crear reposición", lineKey: "detalles",
    headerFields: [{ key: "idSucursal", label: "ID sucursal", required: true }, { key: "idProveedor", label: "ID proveedor", required: true }, { key: "idContactoReponedorExterno", label: "Contacto externo" }, { key: "idEmpleadoPickerInternoValidador", label: "Picker validador", required: true, defaultValue: "$USER" }, { key: "observaciones", label: "Observaciones", type: "textarea" }],
    lineFields: [{ key: "idProducto", label: "ID producto", required: true }, { key: "idStockOrigen", label: "Stock origen", required: true }, { key: "cantidadRepuesta", label: "Cantidad", type: "number", required: true }, { key: "estadoOrigen", label: "Estado origen", defaultValue: "RECIBIDO" }, { key: "estadoDestino", label: "Estado destino", defaultValue: "VENDIBLE" }, { key: "ubicacionSalaDestino", label: "Ubicación sala" }]
  },
  "planificacion/operaciones-bulk/nueva": {
    title: "Nueva operación bulk", description: "Carga múltiples referencias para procesamiento asíncrono observable.", endpoint: "/planificacion/bulk", backHref: "/planificacion/operaciones-bulk", submitLabel: "Encolar operación", lineKey: "items",
    headerFields: [{ key: "tipoOperacion", label: "Tipo de operación", required: true }, { key: "descripcion", label: "Descripción", type: "textarea" }, { key: "idEmpleadoSolicitante", label: "Solicitante", required: true, defaultValue: "$USER" }, { key: "filtroAplicado", label: "Filtro JSON", type: "json" }, { key: "observaciones", label: "Observaciones", type: "textarea" }],
    lineFields: [{ key: "referenciaEntidad", label: "Referencia", required: true }, { key: "payloadOriginal", label: "Payload JSON", type: "json" }]
  },
  "compras/avisos-despacho/nuevo": {
    title: "Confirmar despacho", description: "Declaración de entrega del proveedor por producto.", endpoint: "/compras/avisos-despacho", backHref: "/compras/avisos-despacho", submitLabel: "Confirmar despacho", lineKey: "detalles",
    headerFields: [{ key: "idOrdenCompra", label: "ID orden de compra", required: true }, { key: "idProveedor", label: "ID proveedor", required: true }, { key: "fechaEntregaDeclarada", label: "Fecha de entrega", type: "date" }, { key: "observaciones", label: "Observaciones", type: "textarea" }],
    lineFields: [{ key: "idProducto", label: "ID producto", required: true }, { key: "sku", label: "SKU", required: true }, { key: "cantidadDeclarada", label: "Cantidad", type: "number", required: true }, { key: "fechaVencimientoMasCortaDeclarada", label: "Vencimiento", type: "date" }, { key: "observaciones", label: "Observaciones" }]
  }
  ,"portal/avisos-despacho/nueva": {
    title: "Confirmar despacho", description: "Declaración de entrega del proveedor por producto.", endpoint: "/compras/avisos-despacho", backHref: "/portal/avisos-despacho", submitLabel: "Confirmar despacho", lineKey: "detalles",
    headerFields: [{ key: "idOrdenCompra", label: "ID orden de compra", required: true }, { key: "idProveedor", label: "ID proveedor", required: true }, { key: "fechaEntregaDeclarada", label: "Fecha de entrega", type: "date" }, { key: "observaciones", label: "Observaciones", type: "textarea" }],
    lineFields: [{ key: "idProducto", label: "ID producto", required: true }, { key: "sku", label: "SKU", required: true }, { key: "cantidadDeclarada", label: "Cantidad", type: "number", required: true }, { key: "fechaVencimientoMasCortaDeclarada", label: "Vencimiento", type: "date" }, { key: "observaciones", label: "Observaciones" }]
  }
};

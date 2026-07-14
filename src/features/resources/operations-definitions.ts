import type { ResourceDefinition } from "./resource-types";

export const OPERATIONS_RESOURCES: Record<string, ResourceDefinition> = {
  "portal/avisos-despacho": {
    title: "Mis avisos de despacho", description: "Despachos declarados por tu proveedor.", endpoint: "/compras/avisos-despacho/mios", idKey: "idAvisoDespacho", createLabel: "Confirmar despacho", createHref: "/portal/avisos-despacho/nueva", readOnly: true,
    fields: [{ key: "idOrdenCompra", label: "Orden", mono: true }, { key: "fechaAviso", label: "Aviso" }, { key: "fechaEntregaDeclarada", label: "Entrega declarada" }, { key: "estado", label: "Estado", status: true }]
  },
  "compras/ordenes-compra": {
    title: "Órdenes de compra", description: "Seguimiento de órdenes desde borrador hasta cierre.", endpoint: "/compras/ordenes-compra", idKey: "idOrdenCompra", createLabel: "Nueva orden de compra", readOnly: true,
    fields: [{ key: "numeroOrden", label: "N° de orden", mono: true }, { key: "idProveedor", label: "Proveedor", mono: true }, { key: "idSucursalDestino", label: "Sucursal destino", mono: true }, { key: "fechaEsperadaEntrega", label: "Entrega", kind: "date" }, { key: "montoTotalEstimado", label: "Monto (BOB)", kind: "number", mono: true }, { key: "estadoOrden", label: "Estado", status: true }]
  },
  "compras/avisos-despacho": {
    title: "Avisos de despacho", description: "Confirmaciones emitidas por proveedores.", endpoint: "/compras/avisos-despacho", idKey: "idAvisoDespacho", readOnly: true,
    fields: [{ key: "idOrdenCompra", label: "Orden", mono: true }, { key: "idProveedor", label: "Proveedor", mono: true }, { key: "fechaAviso", label: "Aviso", kind: "datetime-local" }, { key: "fechaEntregaDeclarada", label: "Entrega declarada", kind: "date" }, { key: "estado", label: "Estado", status: true }]
  },
  "inventario/recepciones": {
    title: "Recepciones de mercadería", description: "Control de recepción, aceptación y rechazos.", endpoint: "/inventario/recepciones", idKey: "idRecepcion", createLabel: "Registrar recepción", readOnly: true,
    fields: [{ key: "fechaRecepcion", label: "Fecha", kind: "datetime-local" }, { key: "idOrdenCompra", label: "Orden", mono: true }, { key: "idProveedor", label: "Proveedor", mono: true }, { key: "idSucursal", label: "Sucursal", mono: true }, { key: "estadoRecepcion", label: "Estado", status: true }]
  },
  "inventario/stock-ubicaciones": {
    title: "Stock por ubicación", description: "Existencias disponibles, reservadas y bloqueadas.", endpoint: "/inventario/stock-ubicaciones", idKey: "idStockUbicacion", readOnly: true,
    fields: [{ key: "idProducto", label: "Producto", mono: true }, { key: "idSucursal", label: "Sucursal", mono: true }, { key: "idUbicacion", label: "Ubicación", mono: true }, { key: "cantidadDisponible", label: "Disponible", kind: "number", mono: true }, { key: "cantidadReservada", label: "Reservado", kind: "number", mono: true }, { key: "cantidadBloqueada", label: "Bloqueado", kind: "number", mono: true }, { key: "estadoStock", label: "Estado", status: true }]
  },
  "inventario/alertas-stock": {
    title: "Alertas de stock", description: "Excepciones que requieren atención operativa.", endpoint: "/inventario/alertas-stock", idKey: "idAlertaStock", readOnly: true,
    fields: [{ key: "idProducto", label: "Producto", mono: true }, { key: "idSucursal", label: "Sucursal", mono: true }, { key: "tipoAlerta", label: "Tipo" }, { key: "motivo", label: "Motivo" }, { key: "fechaDeteccion", label: "Detección" }, { key: "estadoAlerta", label: "Estado", status: true }]
  },
  "sala/reposiciones": {
    title: "Reposiciones de sala", description: "Movimientos hacia sala y validación por picker.", endpoint: "/sala/reposiciones", idKey: "idReposicionSala", createLabel: "Nueva reposición", readOnly: true,
    fields: [{ key: "idSucursal", label: "Sucursal", mono: true }, { key: "idProveedor", label: "Proveedor", mono: true }, { key: "fechaInicio", label: "Inicio" }, { key: "fechaFin", label: "Fin" }, { key: "estadoReposicion", label: "Estado", status: true }]
  },
  "planificacion/parametros": {
    title: "Parámetros de planificación", description: "Cobertura y stock de seguridad por nivel.", endpoint: "/planificacion/parameters", idKey: "idParametro", createLabel: "Nuevo parámetro",
    fields: [{ key: "nivelAplicacion", label: "Nivel", kind: "select", options: ["GLOBAL", "CATEGORIA", "FAMILIA_COMERCIAL", "PROVEEDOR", "SUCURSAL", "SKU", "SUCURSAL_SKU"] }, { key: "tipoStockSeguridad", label: "Tipo", kind: "select", options: ["UNIDADES", "DIAS"] }, { key: "valorStockSeguridad", label: "Valor", kind: "number", mono: true }, { key: "horizonteCoberturaDias", label: "Cobertura (días)", kind: "number" }, { key: "prioridad", label: "Prioridad", kind: "number" }, { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO"], status: true }]
  },
  "planificacion/forecast-factors": {
    title: "Factores de forecast", description: "Ajustes temporales aplicados a la planificación.", endpoint: "/planificacion/forecast-factors", idKey: "idForecastFactor", createLabel: "Nuevo factor",
    fields: [{ key: "nombre", label: "Nombre", required: true }, { key: "nivelAplicacion", label: "Nivel" }, { key: "tipoFactor", label: "Tipo", kind: "select", options: ["MULTIPLICADOR", "PORCENTAJE", "UNIDADES_FIJAS"] }, { key: "valorFactor", label: "Valor", kind: "number" }, { key: "fechaInicio", label: "Desde", kind: "date" }, { key: "fechaFin", label: "Hasta", kind: "date" }, { key: "estado", label: "Estado", status: true }]
  },
  "planificacion/operaciones-bulk": {
    title: "Operaciones bulk", description: "Procesamiento masivo con progreso por registro.", endpoint: "/planificacion/bulk", idKey: "idBulkOperation", createLabel: "Nueva operación", readOnly: true,
    fields: [{ key: "tipoOperacion", label: "Operación" }, { key: "descripcion", label: "Descripción" }, { key: "totalRegistros", label: "Total", mono: true }, { key: "registrosProcesados", label: "Procesados", mono: true }, { key: "registrosExitosos", label: "Exitosos", mono: true }, { key: "registrosFallidos", label: "Fallidos", mono: true }, { key: "estado", label: "Estado", status: true }]
  },
  "notificaciones/admin/log": {
    title: "Log de notificaciones", description: "Trazabilidad de entregas y reintentos MailSender.", endpoint: "/notificaciones", idKey: "idNotificacion", readOnly: true,
    fields: [{ key: "tipoEvento", label: "Evento" }, { key: "destinatario", label: "Destinatario" }, { key: "canal", label: "Canal" }, { key: "asunto", label: "Asunto" }, { key: "fechaCreacion", label: "Creación" }, { key: "estado", label: "Estado", status: true }]
  },
  "notificaciones/admin/plantillas": {
    title: "Plantillas de notificación", description: "Contenido reutilizable por canal y evento.", endpoint: "/notificaciones/plantillas", idKey: "idPlantilla", createLabel: "Nueva plantilla",
    fields: [{ key: "codigo", label: "Código", required: true, mono: true }, { key: "canal", label: "Canal", kind: "select", options: ["EMAIL", "WHATSAPP", "INTERNA", "WEB"] }, { key: "asuntoTemplate", label: "Asunto" }, { key: "cuerpoTemplate", label: "Cuerpo", kind: "textarea", hiddenInTable: true }, { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO"], status: true }]
  }
};

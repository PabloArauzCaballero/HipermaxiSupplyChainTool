import type { ResourceDefinition } from "./resource-types";

export const CATALOG_RESOURCES: Record<string, ResourceDefinition> = {
  "catalogo/productos": {
    title: "Catálogo de productos", description: "Maestro operativo de SKU y condiciones físicas.", endpoint: "/catalogo/productos", idKey: "idProducto", createLabel: "Nuevo producto",
    fields: [
      { key: "sku", label: "SKU", required: true, mono: true }, { key: "nombre", label: "Producto", required: true },
      { key: "marca", label: "Marca" }, { key: "codigoBarras", label: "Código de barras", mono: true },
      { key: "estadoFisico", label: "Estado físico", kind: "select", options: ["SOLIDO", "LIQUIDO", "GAS", "MIXTO"] },
      { key: "naturalezaPerecedera", label: "Perecibilidad", kind: "select", options: ["SIN_VENCIMIENTO", "LARGA_DURACION", "PERECEDERO", "REFRIGERADO", "CONGELADO", "VIDA_CORTA"] },
      { key: "requiereRefrigeracion", label: "Refrigeración", kind: "boolean", hiddenInTable: true },
      { key: "cantidadPorEnvase", label: "Cantidad por envase", kind: "number", hiddenInTable: true },
      { key: "unidadPorEnvase", label: "Unidad", hiddenInTable: true },
      { key: "descripcion", label: "Descripción", kind: "textarea", hiddenInTable: true },
      { key: "estadoProducto", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO", "DESCONTINUADO"], status: true }
    ]
  },
  "catalogo/sucursales": {
    title: "Gestión de sucursales", description: "Sucursales y centros de distribución habilitados.", endpoint: "/catalogo/sucursales", idKey: "idSucursal", createLabel: "Nueva sucursal",
    fields: [
      { key: "codigo", label: "Código", required: true, mono: true }, { key: "nombre", label: "Nombre", required: true },
      { key: "tipoSucursal", label: "Tipo", kind: "select", options: ["SUCURSAL", "CENTRO_DISTRIBUCION"], required: true },
      { key: "ciudad", label: "Ciudad" }, { key: "direccion", label: "Dirección", kind: "textarea", hiddenInTable: true },
      { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO"], status: true }
    ]
  },
  "catalogo/categorias-producto": {
    title: "Categorías de producto", description: "Clasificación transversal del catálogo.", endpoint: "/catalogo/categorias-producto", idKey: "idCategoriaProducto", createLabel: "Nueva categoría",
    fields: [{ key: "nombre", label: "Nombre", required: true }, { key: "descripcion", label: "Descripción", kind: "textarea" }, { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO"], status: true }]
  },
  "catalogo/familias-comerciales": {
    title: "Familias comerciales", description: "Agrupadores usados por planificación.", endpoint: "/catalogo/familias-comerciales", idKey: "idFamiliaComercial", createLabel: "Nueva familia",
    fields: [{ key: "nombre", label: "Nombre", required: true }, { key: "descripcion", label: "Descripción", kind: "textarea" }, { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO"], status: true }]
  },
  "proveedores": {
    title: "Administración de proveedores", description: "Directorio comercial y estado de habilitación.", endpoint: "/proveedores/proveedores", idKey: "idProveedor", createLabel: "Nuevo proveedor",
    fields: [{ key: "nombre", label: "Proveedor", required: true }, { key: "nit", label: "NIT", required: true, mono: true }, { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO", "BLOQUEADO"], status: true }]
  },
  "proveedores/contactos": {
    title: "Contactos de proveedores", description: "Directorio operativo y comercial.", endpoint: "/proveedores/contactos", idKey: "idContactoProveedor", createLabel: "Nuevo contacto",
    fields: [{ key: "idProveedor", label: "ID proveedor", required: true, mono: true }, { key: "nombreCompleto", label: "Contacto", required: true }, { key: "tipoContacto", label: "Tipo", kind: "select", options: ["VENDEDOR", "PERSONAL_DESPACHO", "REPONEDOR_EXTERNO", "ADMINISTRATIVO", "OTRO"] }, { key: "telefono", label: "Teléfono" }, { key: "email", label: "Correo" }, { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO"], status: true }]
  },
  "proveedores/configuraciones-compra": {
    title: "Configuración de compra", description: "Reglas operativas y auto-cancelación por proveedor.", endpoint: "/proveedores/configuraciones-compra", idKey: "idConfiguracion", createLabel: "Nueva configuración",
    fields: [{ key: "idProveedor", label: "ID proveedor", required: true, mono: true }, { key: "maxRetrasoCancelacionHoras", label: "Retraso máximo (h)", kind: "number", required: true }, { key: "autoCancelarOcRetrasada", label: "Auto-cancelar", kind: "boolean" }, { key: "estado", label: "Estado", kind: "select", options: ["ACTIVO", "INACTIVO"], status: true }]
  }
};

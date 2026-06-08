export interface Veterinaria {
  idveterinaria?: number;
  nombre_veterinario: string;
  apellido_veterinario: string;
  documento_veterinario: string;
  telefono_veterinario?: string;
  correo_veterinario?: string;
  especialidad_veterinario?: string;
}

export interface Administrador {
  idadministrador?: number;
  nombre_administrador: string;
  apellido_administrador: string;
  usuario_veterinario: string;
  clave_veterinario: string;
  correo_veterinario?: string;
  telefono_veterinario?: string;
  veterinaria_idveterinaria?: number;
}

export interface Factura {
  idfactura?: number;
  nombre_factura?: string;
  numero_factura: string;
}

export interface Cliente {
  idcliente?: number;
  nombre_cliente: string;
  apellido_cliente: string;
  documento: string;
  telefono_cliente?: string;
  veterinaria_idveterinaria?: number;
  factura_idfactura?: number;
}

export interface Mascota {
  idmascotas?: number;
  raza_mascotas?: string;
  genero_mascotas?: string;
  adorno_mascotas?: string;
  nombre_mascotas: string;
  edad_mascotas?: number;
  veterinaria_idveterinaria?: number;
  cliente_idcliente?: number;
}

export interface Tratamiento {
  idtratamiento?: number;
  nombre_tratamiento: string;
  descripcion_tratamiento?: string;
  medicamento_tratamiento?: string;
  dosis_tratamiento?: string;
  fecha_inicio?: string;
  fecha_final_tratamiento?: string;
  costo_tratamiento?: number;
}

export interface HistoriaClinica {
  idhistoria_clinica?: number;
  fecha_historiaclinica: string;
  motivo_consulta_historiaclinica?: string;
  sintomas_historiaclinica?: string;
  diagnostico_historiaclinica?: string;
  tratamiento_historiaclinica?: string;
  observaciones_historiaclinica?: string;
  peso_historiaclinica?: number;
  temperatura_historiaclinica?: number;
  mascotas_idmascotas?: number;
  veterinaria_idveterinaria?: number;
}

export interface Servicio {
  idservicio?: number;
  nombre_servicio: string;
  descripcion_servicio?: string;
  precio_servicio?: number;
  cliente_idcliente?: number;
  tratamiento_idtratamiento?: number;
  historia_clinica_idhistoria_clinica?: number;
  mascotas_idmascotas?: number;
}

export interface Pedido {
  idpedidos?: number;
  fecha_pedidos?: string;
  costos_pedidos?: number;
}

export interface Proveedor {
  idproveedor?: number;
  nombre_proveedor: string;
  contacto_proveedor?: string;
  telefono_proveedor?: string;
  correo_proveedor?: string;
  direccion_proveedor?: string;
  pedidos_idpedidos?: number;
}

export interface PedidoProveedor {
  idpedido_proveedor?: number;
  fecha_proveedor?: string;
  fecha_entrega?: string;
  estado_proveedor?: string;
  total_proveedor?: number;
  observaciones_proveedor?: string;
  proveedor_idproveedor?: number;
}

export interface Inventario {
  idinventario?: number;
  diseno_inventario?: string;
  calidad_inventario?: string;
  precio_inventario?: number;
  proveedor_idproveedor?: number;
}

export interface Venta {
  idventas?: number;
  ganancias_ventas?: number;
  cuentas_ventas?: number;
  pedidos_idpedidos?: number;
  inventario_idinventario?: number;
}
const express = require('express');
const router = express.Router();
const { createCRUD } = require('../controllers/crudController');

// ---- VETERINARIA ----
const veterinaria = createCRUD('veterinaria', 'idveterinaria', [
  'nombre_veterinario', 'apellido_veterinario', 'documento_veterinario',
  'telefono_veterinario', 'correo_veterinario', 'especialidad_veterinario'
]);
router.get('/veterinaria', veterinaria.getAll);
router.get('/veterinaria/:id', veterinaria.getById);
router.post('/veterinaria', veterinaria.create);
router.put('/veterinaria/:id', veterinaria.update);
router.delete('/veterinaria/:id', veterinaria.remove);

// ---- ADMINISTRADOR ----
const administrador = createCRUD('administrador', 'idadministrador', [
  'nombre_administrador', 'apellido_administrador', 'usuario_veterinario',
  'clave_veterinario', 'correo_veterinario', 'telefono_veterinario',
  'veterinaria_idveterinaria'
]);
router.get('/administrador', administrador.getAll);
router.get('/administrador/:id', administrador.getById);
router.post('/administrador', administrador.create);
router.put('/administrador/:id', administrador.update);
router.delete('/administrador/:id', administrador.remove);

// ---- FACTURA ----
const factura = createCRUD('factura', 'idfactura', [
  'nombre_factura', 'numero_factura'
]);
router.get('/factura', factura.getAll);
router.get('/factura/:id', factura.getById);
router.post('/factura', factura.create);
router.put('/factura/:id', factura.update);
router.delete('/factura/:id', factura.remove);

// ---- CLIENTE ----
const cliente = createCRUD('cliente', 'idcliente', [
  'nombre_cliente', 'apellido_cliente', 'documento',
  'telefono_cliente', 'veterinaria_idveterinaria', 'factura_idfactura'
]);
router.get('/cliente', cliente.getAll);
router.get('/cliente/:id', cliente.getById);
router.post('/cliente', cliente.create);
router.put('/cliente/:id', cliente.update);
router.delete('/cliente/:id', cliente.remove);

// ---- MASCOTAS ----
const mascotas = createCRUD('mascotas', 'idmascotas', [
  'raza_mascotas', 'genero_mascotas', 'adorno_mascotas',
  'nombre_mascotas', 'edad_mascotas', 'veterinaria_idveterinaria',
  'cliente_idcliente'
]);
router.get('/mascotas', mascotas.getAll);
router.get('/mascotas/:id', mascotas.getById);
router.post('/mascotas', mascotas.create);
router.put('/mascotas/:id', mascotas.update);
router.delete('/mascotas/:id', mascotas.remove);

// ---- TRATAMIENTO ----
const tratamiento = createCRUD('tratamiento', 'idtratamiento', [
  'nombre_tratamiento', 'descripcion_tratamiento', 'medicamento_tratamiento',
  'dosis_tratamiento', 'fecha_inicio', 'fecha_final_tratamiento', 'costo_tratamiento'
]);
router.get('/tratamiento', tratamiento.getAll);
router.get('/tratamiento/:id', tratamiento.getById);
router.post('/tratamiento', tratamiento.create);
router.put('/tratamiento/:id', tratamiento.update);
router.delete('/tratamiento/:id', tratamiento.remove);

// ---- HISTORIA CLINICA ----
const historiaClinica = createCRUD('historia_clinica', 'idhistoria_clinica', [
  'fecha_historiaclinica', 'motivo_consulta_historiaclinica',
  'sintomas_historiaclinica', 'diagnostico_historiaclinica',
  'tratamiento_historiaclinica', 'observaciones_historiaclinica',
  'peso_historiaclinica', 'temperatura_historiaclinica',
  'mascotas_idmascotas', 'veterinaria_idveterinaria'
]);
router.get('/historia_clinica', historiaClinica.getAll);
router.get('/historia_clinica/:id', historiaClinica.getById);
router.post('/historia_clinica', historiaClinica.create);
router.put('/historia_clinica/:id', historiaClinica.update);
router.delete('/historia_clinica/:id', historiaClinica.remove);

// ---- SERVICIO ----
const servicio = createCRUD('servicio', 'idservicio', [
  'nombre_servicio', 'descripcion_servicio', 'precio_servicio',
  'cliente_idcliente', 'tratamiento_idtratamiento',
  'historia_clinica_idhistoria_clinica', 'mascotas_idmascotas'
]);
router.get('/servicio', servicio.getAll);
router.get('/servicio/:id', servicio.getById);
router.post('/servicio', servicio.create);
router.put('/servicio/:id', servicio.update);
router.delete('/servicio/:id', servicio.remove);

// ---- PEDIDOS ----
const pedidos = createCRUD('pedidos', 'idpedidos', [
  'fecha_pedidos', 'costos_pedidos'
]);
router.get('/pedidos', pedidos.getAll);
router.get('/pedidos/:id', pedidos.getById);
router.post('/pedidos', pedidos.create);
router.put('/pedidos/:id', pedidos.update);
router.delete('/pedidos/:id', pedidos.remove);

// ---- PROVEEDOR ----
const proveedor = createCRUD('proveedor', 'idproveedor', [
  'nombre_proveedor', 'contacto_proveedor', 'telefono_proveedor',
  'correo_proveedor', 'direccion_proveedor', 'pedidos_idpedidos'
]);
router.get('/proveedor', proveedor.getAll);
router.get('/proveedor/:id', proveedor.getById);
router.post('/proveedor', proveedor.create);
router.put('/proveedor/:id', proveedor.update);
router.delete('/proveedor/:id', proveedor.remove);

// ---- PEDIDO PROVEEDOR ----
const pedidoProveedor = createCRUD('pedido_proveedor', 'idpedido_proveedor', [
  'fecha_proveedor', 'fecha_entrega', 'estado_proveedor',
  'total_proveedor', 'observaciones_proveedor', 'proveedor_idproveedor'
]);
router.get('/pedido_proveedor', pedidoProveedor.getAll);
router.get('/pedido_proveedor/:id', pedidoProveedor.getById);
router.post('/pedido_proveedor', pedidoProveedor.create);
router.put('/pedido_proveedor/:id', pedidoProveedor.update);
router.delete('/pedido_proveedor/:id', pedidoProveedor.remove);

// ---- INVENTARIO ----
const inventario = createCRUD('inventario', 'idinventario', [
  'diseno_inventario', 'calidad_inventario', 'precio_inventario',
  'proveedor_idproveedor'
]);
router.get('/inventario', inventario.getAll);
router.get('/inventario/:id', inventario.getById);
router.post('/inventario', inventario.create);
router.put('/inventario/:id', inventario.update);
router.delete('/inventario/:id', inventario.remove);

// ---- VENTAS ----
const ventas = createCRUD('ventas', 'idventas', [
  'ganancias_ventas', 'cuentas_ventas', 'pedidos_idpedidos',
  'inventario_idinventario'
]);
router.get('/ventas', ventas.getAll);
router.get('/ventas/:id', ventas.getById);
router.post('/ventas', ventas.create);
router.put('/ventas/:id', ventas.update);
router.delete('/ventas/:id', ventas.remove);

module.exports = router;

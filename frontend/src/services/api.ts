import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

const api = axios.create({ baseURL: API_URL });

const createService = (endpoint: string) => ({
  getAll: () => api.get(`/${endpoint}`).then(r => r.data),
  getById: (id: number) => api.get(`/${endpoint}/${id}`).then(r => r.data),
  create: (data: any) => api.post(`/${endpoint}`, data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/${endpoint}/${id}`, data).then(r => r.data),
  remove: (id: number) => api.delete(`/${endpoint}/${id}`).then(r => r.data),
});

export const veterinariaService     = createService('veterinaria');
export const administradorService   = createService('administrador');
export const facturaService         = createService('factura');
export const clienteService         = createService('cliente');
export const mascotasService        = createService('mascotas');
export const tratamientoService     = createService('tratamiento');
export const historiaClinicaService = createService('historia_clinica');
export const servicioService        = createService('servicio');
export const pedidosService         = createService('pedidos');
export const proveedorService       = createService('proveedor');
export const pedidoProveedorService = createService('pedido_proveedor');
export const inventarioService      = createService('inventario');
export const ventasService          = createService('ventas');
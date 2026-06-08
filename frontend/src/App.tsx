import { useState } from 'react'
import Login from './pages/login'
import ClienteView from './pages/ClienteView'
import CrudTable from './components/CrudTable'
import {
  veterinariaService, administradorService, facturaService,
  clienteService, mascotasService, tratamientoService,
  historiaClinicaService, servicioService, pedidosService,
  proveedorService, pedidoProveedorService, inventarioService, ventasService
} from './services/api'
import './App.css'

const MODULES = [
  { key: 'dashboard',        label: 'Dashboard',          emoji: '🏠' },
  { key: 'veterinaria',      label: 'Veterinarios',       emoji: '👨‍⚕️' },
  { key: 'administrador',    label: 'Administradores',    emoji: '🔐' },
  { key: 'cliente',          label: 'Clientes',           emoji: '👤' },
  { key: 'mascotas',         label: 'Mascotas',           emoji: '🐾' },
  { key: 'historia_clinica', label: 'Historias Clínicas', emoji: '📋' },
  { key: 'tratamiento',      label: 'Tratamientos',       emoji: '💊' },
  { key: 'servicio',         label: 'Servicios',          emoji: '✂️' },
  { key: 'factura',          label: 'Facturas',           emoji: '🧾' },
  { key: 'pedidos',          label: 'Pedidos',            emoji: '📦' },
  { key: 'proveedor',        label: 'Proveedores',        emoji: '🏭' },
  { key: 'pedido_proveedor', label: 'Pedidos Proveedor',  emoji: '🚚' },
  { key: 'inventario',       label: 'Inventario',         emoji: '📊' },
  { key: 'ventas',           label: 'Ventas',             emoji: '💰' },
  { key: 'semaforo',         label: 'Semáforo',           emoji: '🚦' },
]

const MODULE_CONFIG: Record<string, any> = {
  veterinaria: {
    service: veterinariaService, idKey: 'idveterinaria',
    fields: [
      { key: 'nombre_veterinario',       label: 'Nombre',       required: true },
      { key: 'apellido_veterinario',     label: 'Apellido',     required: true },
      { key: 'documento_veterinario',    label: 'Documento',    required: true },
      { key: 'telefono_veterinario',     label: 'Teléfono' },
      { key: 'correo_veterinario',       label: 'Correo',       type: 'email' },
      { key: 'especialidad_veterinario', label: 'Especialidad' },
    ]
  },
  administrador: {
    service: administradorService, idKey: 'idadministrador',
    fields: [
      { key: 'nombre_administrador',      label: 'Nombre',         required: true },
      { key: 'apellido_administrador',    label: 'Apellido',       required: true },
      { key: 'usuario_veterinario',       label: 'Usuario',        required: true },
      { key: 'clave_veterinario',         label: 'Clave',          type: 'password', required: true },
      { key: 'correo_veterinario',        label: 'Correo',         type: 'email' },
      { key: 'telefono_veterinario',      label: 'Teléfono' },
      { key: 'veterinaria_idveterinaria', label: 'ID Veterinaria', type: 'number' },
    ]
  },
  factura: {
    service: facturaService, idKey: 'idfactura',
    fields: [
      { key: 'nombre_factura', label: 'Nombre Factura' },
      { key: 'numero_factura', label: 'Número', required: true },
    ]
  },
  cliente: {
    service: clienteService, idKey: 'idcliente',
    fields: [
      { key: 'nombre_cliente',            label: 'Nombre',         required: true },
      { key: 'apellido_cliente',          label: 'Apellido',       required: true },
      { key: 'documento',                 label: 'Documento',      required: true },
      { key: 'telefono_cliente',          label: 'Teléfono' },
      { key: 'veterinaria_idveterinaria', label: 'ID Veterinaria', type: 'number' },
      { key: 'factura_idfactura',         label: 'ID Factura',     type: 'number' },
    ]
  },
  mascotas: {
    service: mascotasService, idKey: 'idmascotas',
    fields: [
      { key: 'nombre_mascotas',           label: 'Nombre',         required: true },
      { key: 'raza_mascotas',             label: 'Raza' },
      { key: 'genero_mascotas',           label: 'Género' },
      { key: 'adorno_mascotas',           label: 'Adorno' },
      { key: 'edad_mascotas',             label: 'Edad',           type: 'number' },
      { key: 'cliente_idcliente',         label: 'ID Cliente',     type: 'number' },
      { key: 'veterinaria_idveterinaria', label: 'ID Veterinaria', type: 'number' },
    ]
  },
  tratamiento: {
    service: tratamientoService, idKey: 'idtratamiento',
    fields: [
      { key: 'nombre_tratamiento',      label: 'Nombre',      required: true },
      { key: 'descripcion_tratamiento', label: 'Descripción' },
      { key: 'medicamento_tratamiento', label: 'Medicamento' },
      { key: 'dosis_tratamiento',       label: 'Dosis' },
      { key: 'fecha_inicio',            label: 'Fecha Inicio', type: 'date' },
      { key: 'fecha_final_tratamiento', label: 'Fecha Final',  type: 'date' },
      { key: 'costo_tratamiento',       label: 'Costo',        type: 'number' },
    ]
  },
  historia_clinica: {
    service: historiaClinicaService, idKey: 'idhistoria_clinica',
    fields: [
      { key: 'fecha_historiaclinica',           label: 'Fecha',          type: 'date', required: true },
      { key: 'motivo_consulta_historiaclinica', label: 'Motivo' },
      { key: 'sintomas_historiaclinica',        label: 'Síntomas' },
      { key: 'diagnostico_historiaclinica',     label: 'Diagnóstico' },
      { key: 'tratamiento_historiaclinica',     label: 'Tratamiento' },
      { key: 'observaciones_historiaclinica',   label: 'Observaciones' },
      { key: 'peso_historiaclinica',            label: 'Peso (kg)',      type: 'number' },
      { key: 'temperatura_historiaclinica',     label: 'Temp (°C)',      type: 'number' },
      { key: 'mascotas_idmascotas',             label: 'ID Mascota',     type: 'number' },
      { key: 'veterinaria_idveterinaria',       label: 'ID Veterinaria', type: 'number' },
    ]
  },
  servicio: {
    service: servicioService, idKey: 'idservicio',
    fields: [
      { key: 'nombre_servicio',                     label: 'Nombre',         required: true },
      { key: 'descripcion_servicio',                label: 'Descripción' },
      { key: 'precio_servicio',                     label: 'Precio',         type: 'number' },
      { key: 'cliente_idcliente',                   label: 'ID Cliente',     type: 'number' },
      { key: 'tratamiento_idtratamiento',           label: 'ID Tratamiento', type: 'number' },
      { key: 'historia_clinica_idhistoria_clinica', label: 'ID Historia',    type: 'number' },
      { key: 'mascotas_idmascotas',                 label: 'ID Mascota',     type: 'number' },
    ]
  },
  pedidos: {
    service: pedidosService, idKey: 'idpedidos',
    fields: [
      { key: 'fecha_pedidos',  label: 'Fecha', type: 'date' },
      { key: 'costos_pedidos', label: 'Costo', type: 'number' },
    ]
  },
  proveedor: {
    service: proveedorService, idKey: 'idproveedor',
    fields: [
      { key: 'nombre_proveedor',    label: 'Nombre',      required: true },
      { key: 'contacto_proveedor',  label: 'Contacto' },
      { key: 'telefono_proveedor',  label: 'Teléfono' },
      { key: 'correo_proveedor',    label: 'Correo',      type: 'email' },
      { key: 'direccion_proveedor', label: 'Dirección' },
      { key: 'pedidos_idpedidos',   label: 'ID Pedido',   type: 'number' },
    ]
  },
  pedido_proveedor: {
    service: pedidoProveedorService, idKey: 'idpedido_proveedor',
    fields: [
      { key: 'fecha_proveedor',         label: 'Fecha Pedido',  type: 'date' },
      { key: 'fecha_entrega',           label: 'Fecha Entrega', type: 'date' },
      { key: 'estado_proveedor',        label: 'Estado' },
      { key: 'total_proveedor',         label: 'Total',         type: 'number' },
      { key: 'observaciones_proveedor', label: 'Observaciones' },
      { key: 'proveedor_idproveedor',   label: 'ID Proveedor',  type: 'number' },
    ]
  },
  inventario: {
    service: inventarioService, idKey: 'idinventario',
    fields: [
      { key: 'diseno_inventario',     label: 'Diseño' },
      { key: 'calidad_inventario',    label: 'Calidad' },
      { key: 'precio_inventario',     label: 'Precio',       type: 'number' },
      { key: 'proveedor_idproveedor', label: 'ID Proveedor', type: 'number' },
    ]
  },
  ventas: {
    service: ventasService, idKey: 'idventas',
    fields: [
      { key: 'ganancias_ventas',        label: 'Ganancias',     type: 'number' },
      { key: 'cuentas_ventas',          label: 'Cuentas',       type: 'number' },
      { key: 'pedidos_idpedidos',       label: 'ID Pedido',     type: 'number' },
      { key: 'inventario_idinventario', label: 'ID Inventario', type: 'number' },
    ]
  },
}

const Dashboard = () => (
  <div className="dashboard">
    <div className="dashboard-hero">
      <h1>🐾 Super Amigos Grooming Spa</h1>
      <p>Sistema de gestión integral</p>
    </div>
    <div className="dashboard-cards">
      {MODULES.filter(m => m.key !== 'dashboard').map(m => (
        <div key={m.key} className="dashboard-card">
          <span className="card-emoji">{m.emoji}</span>
          <span className="card-label">{m.label}</span>
        </div>
      ))}
    </div>
  </div>
)

const Semaforo = () => (
  <div className="semaforo-page">
    <h2>🚦 Sistema de Atención</h2>
    <p className="semaforo-desc">Selecciona según el estado de tu mascota</p>
    <div className="semaforo-opciones">
      <div className="semaforo-btn verde">
        <span>🟢</span>
        <div>
          <strong>Cita de Grooming</strong>
          <p>Tu mascota está bien y quiere verse bonita</p>
        </div>
      </div>
      <div className="semaforo-btn amarillo">
        <span>🟡</span>
        <div>
          <strong>Enfermedad Leve</strong>
          <p>Tu mascota tiene síntomas que requieren atención</p>
        </div>
      </div>
      <div className="semaforo-btn rojo">
        <span>🔴</span>
        <div>
          <strong>Emergencia</strong>
          <p>Tu mascota necesita atención urgente</p>
        </div>
      </div>
    </div>
  </div>
)

const AdminView = ({ onLogout }: { onLogout: () => void }) => {
  const [active, setActive] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const mod = MODULE_CONFIG[active]
  const activeModule = MODULES.find(m => m.key === active)

  return (
    <div className={`app ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">🐾</span>
          {sidebarOpen && <span className="brand-name">Grooming Spa</span>}
        </div>
        <nav>
          {MODULES.map(m => (
            <button
              key={m.key}
              className={`nav-item ${active === m.key ? 'active' : ''}`}
              onClick={() => setActive(m.key)}
            >
              <span className="nav-emoji">{m.emoji}</span>
              {sidebarOpen && <span className="nav-label">{m.label}</span>}
            </button>
          ))}
          <button className="nav-item" onClick={onLogout}>
            <span className="nav-emoji">🚪</span>
            {sidebarOpen && <span className="nav-label">Cerrar sesión</span>}
          </button>
        </nav>
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? '◀' : '▶'}
        </button>
      </aside>

      <main className="main-content">
        {active === 'dashboard' ? <Dashboard /> :
         active === 'semaforo'  ? <Semaforo /> :
         mod ? (
          <CrudTable
            title={activeModule?.label || active}
            emoji={activeModule?.emoji || '📋'}
            service={mod.service}
            fields={mod.fields}
            idKey={mod.idKey}
          />
        ) : null}
      </main>
    </div>
  )
}

const App = () => {
  const [role, setRole] = useState<'admin' | 'cliente' | null>(null)

  if (!role) return <Login onLogin={setRole} />
  if (role === 'cliente') return <ClienteView onLogout={() => setRole(null)} />
  return <AdminView onLogout={() => setRole(null)} />
}

export default App
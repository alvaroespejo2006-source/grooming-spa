import { useState } from 'react'

interface ClienteViewProps {
  onLogout: () => void
}

const ClienteView = ({ onLogout }: ClienteViewProps) => {
  const [seccion, setSeccion] = useState<'menu' | 'verde' | 'amarillo' | 'rojo'>('menu')
  const [formulario, setFormulario] = useState({ nombre: '', telefono: '', mascota: '', fecha: '', hora: '' })
  const [sintomas, setSintomas] = useState({ nombre: '', mascota: '', sintoma: '', dias: '' })
  const [enviado, setEnviado] = useState(false)

  const handleCita = (e: React.FormEvent) => {
    e.preventDefault()
    setEnviado(true)
  }

  const handleSintomas = (e: React.FormEvent) => {
    e.preventDefault()
    setEnviado(true)
  }

  return (
    <div className="cliente-page">
      <div className="cliente-header">
        <div className="cliente-brand">
          <span>🐾</span>
          <strong>Super Amigos Grooming Spa</strong>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {seccion !== 'menu' && (
            <button className="logout-btn" onClick={() => { setSeccion('menu'); setEnviado(false) }}>
              ← Volver
            </button>
          )}
          <button className="logout-btn" onClick={onLogout}>Cerrar sesión</button>
        </div>
      </div>

      <div className="cliente-content">

        {/* ── MENU SEMÁFORO ── */}
        {seccion === 'menu' && (
          <>
            <h2>🚦 ¿Cómo podemos ayudarte hoy?</h2>
            <p className="semaforo-desc">Selecciona según el estado de tu mascota</p>
            <div className="semaforo-opciones">
              <div className="semaforo-btn verde" onClick={() => setSeccion('verde')}>
                <span>🟢</span>
                <div>
                  <strong>Cita de Grooming</strong>
                  <p>Tu mascota está bien y quiere verse bonita</p>
                </div>
              </div>
              <div className="semaforo-btn amarillo" onClick={() => setSeccion('amarillo')}>
                <span>🟡</span>
                <div>
                  <strong>Enfermedad Leve</strong>
                  <p>Tu mascota tiene síntomas que requieren atención</p>
                </div>
              </div>
              <div className="semaforo-btn rojo" onClick={() => setSeccion('rojo')}>
                <span>🔴</span>
                <div>
                  <strong>Emergencia</strong>
                  <p>Tu mascota necesita atención urgente</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── VERDE: CITA ── */}
        {seccion === 'verde' && (
          <div className="seccion-card verde-card">
            <h2>🟢 Agendar Cita de Grooming</h2>
            {enviado ? (
              <div className="exito-msg">
                <span>✅</span>
                <h3>¡Cita agendada!</h3>
                <p>Te contactaremos al número registrado para confirmar.</p>
                <button className="login-btn" onClick={() => { setSeccion('menu'); setEnviado(false) }}>
                  Volver al inicio
                </button>
              </div>
            ) : (
              <form onSubmit={handleCita} className="semaforo-form">
                <div className="login-group">
                  <label>Tu nombre</label>
                  <input type="text" placeholder="Ej: Juan Pérez" required
                    value={formulario.nombre}
                    onChange={e => setFormulario({ ...formulario, nombre: e.target.value })} />
                </div>
                <div className="login-group">
                  <label>Teléfono</label>
                  <input type="text" placeholder="Ej: 3001234567" required
                    value={formulario.telefono}
                    onChange={e => setFormulario({ ...formulario, telefono: e.target.value })} />
                </div>
                <div className="login-group">
                  <label>Nombre de tu mascota</label>
                  <input type="text" placeholder="Ej: Firulais" required
                    value={formulario.mascota}
                    onChange={e => setFormulario({ ...formulario, mascota: e.target.value })} />
                </div>
                <div className="login-group">
                  <label>Fecha</label>
                  <input type="date" required
                    value={formulario.fecha}
                    onChange={e => setFormulario({ ...formulario, fecha: e.target.value })} />
                </div>
                <div className="login-group">
                  <label>Hora preferida</label>
                  <input type="time" required
                    value={formulario.hora}
                    onChange={e => setFormulario({ ...formulario, hora: e.target.value })} />
                </div>
                <button type="submit" className="login-btn">Agendar cita 🐾</button>
              </form>
            )}
          </div>
        )}

        {/* ── AMARILLO: SÍNTOMAS ── */}
        {seccion === 'amarillo' && (
          <div className="seccion-card amarillo-card">
            <h2>🟡 Reportar Enfermedad Leve</h2>
            {enviado ? (
              <div className="exito-msg">
                <span>✅</span>
                <h3>¡Reporte enviado!</h3>
                <p>Un veterinario revisará los síntomas y te contactará pronto.</p>
                <button className="login-btn" onClick={() => { setSeccion('menu'); setEnviado(false) }}>
                  Volver al inicio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSintomas} className="semaforo-form">
                <div className="login-group">
                  <label>Tu nombre</label>
                  <input type="text" placeholder="Ej: Juan Pérez" required
                    value={sintomas.nombre}
                    onChange={e => setSintomas({ ...sintomas, nombre: e.target.value })} />
                </div>
                <div className="login-group">
                  <label>Nombre de tu mascota</label>
                  <input type="text" placeholder="Ej: Firulais" required
                    value={sintomas.mascota}
                    onChange={e => setSintomas({ ...sintomas, mascota: e.target.value })} />
                </div>
                <div className="login-group">
                  <label>¿Qué síntomas tiene?</label>
                  <input type="text" placeholder="Ej: No quiere comer, está decaído" required
                    value={sintomas.sintoma}
                    onChange={e => setSintomas({ ...sintomas, sintoma: e.target.value })} />
                </div>
                <div className="login-group">
                  <label>¿Hace cuántos días?</label>
                  <input type="number" placeholder="Ej: 2" required min="1"
                    value={sintomas.dias}
                    onChange={e => setSintomas({ ...sintomas, dias: e.target.value })} />
                </div>
                <button type="submit" className="login-btn amarillo-btn">Enviar reporte 💊</button>
              </form>
            )}
          </div>
        )}

        {/* ── ROJO: MAPA ── */}
        {seccion === 'rojo' && (
          <div className="seccion-card rojo-card">
            <h2>🔴 Emergencia — Veterinarias Cercanas</h2>
            <p className="semaforo-desc">Estas son las veterinarias más cercanas disponibles ahora</p>
            <div className="mapa-container">
              <iframe
                title="Veterinarias cercanas"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '12px' }}
                loading="lazy"
                src="https://www.google.com/maps/embed/v1/search?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU3Kzc&q=veterinarias+cerca+de+Soacha+Cundinamarca"
              />
            </div>
            <div className="emergencia-numeros">
              <h3>📞 Números de emergencia</h3>
              <div className="numero-item">🏥 Clínica Veterinaria 24h: <strong>601 123 4567</strong></div>
              <div className="numero-item">🚑 Línea de emergencias animales: <strong>123</strong></div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default ClienteView
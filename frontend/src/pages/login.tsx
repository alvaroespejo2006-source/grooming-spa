import { useState } from 'react'

interface LoginProps {
  onLogin: (role: 'admin' | 'cliente') => void
}

const Login = ({ onLogin }: LoginProps) => {
  const [vista, setVista] = useState<'login' | 'registro'>('login')
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')

  // Campos de registro
  const [regNombre, setRegNombre] = useState('')
  const [regApellido, setRegApellido] = useState('')
  const [regUsuario, setRegUsuario] = useState('')
  const [regClave, setRegClave] = useState('')
  const [regClave2, setRegClave2] = useState('')
  const [regTelefono, setRegTelefono] = useState('')
  const [registrado, setRegistrado] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (usuario === 'admin' && clave === '1234') {
      onLogin('admin')
    } else if (usuario === 'cliente' && clave === '1234') {
      onLogin('cliente')
    } else {
      setError('Usuario o contraseña incorrectos')
    }
  }

  const handleRegistro = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (regClave !== regClave2) {
      setError('Las contraseñas no coinciden')
      return
    }
    if (regClave.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres')
      return
    }
    setRegistrado(true)
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🐾</div>
        <h1 className="login-title">Super Amigos</h1>
        <p className="login-subtitle">Grooming Spa</p>

        {/* ── TABS ── */}
        <div className="login-tabs">
          <button
            className={`login-tab ${vista === 'login' ? 'active' : ''}`}
            onClick={() => { setVista('login'); setError(''); setRegistrado(false) }}
          >
            Iniciar sesión
          </button>
          <button
            className={`login-tab ${vista === 'registro' ? 'active' : ''}`}
            onClick={() => { setVista('registro'); setError('') }}
          >
            Crear cuenta
          </button>
        </div>

        {/* ── LOGIN ── */}
        {vista === 'login' && (
          <form onSubmit={handleLogin} className="login-form">
            <div className="login-group">
              <label>Usuario</label>
              <input type="text" placeholder="Ingresa tu usuario"
                value={usuario} onChange={e => setUsuario(e.target.value)} required />
            </div>
            <div className="login-group">
              <label>Contraseña</label>
              <input type="password" placeholder="Ingresa tu contraseña"
                value={clave} onChange={e => setClave(e.target.value)} required />
            </div>
            {error && <div className="login-error">{error}</div>}
            <button type="submit" className="login-btn">Ingresar</button>
            <div className="login-hint">
              <p>👨‍💼 Admin: <strong>admin</strong> / <strong>1234</strong></p>
              <p>👤 Cliente: <strong>cliente</strong> / <strong>1234</strong></p>
            </div>
          </form>
        )}

        {/* ── REGISTRO ── */}
        {vista === 'registro' && (
          registrado ? (
            <div className="exito-msg">
              <span>✅</span>
              <h3>¡Cuenta creada!</h3>
              <p>Ya puedes iniciar sesión con tu usuario y contraseña.</p>
              <button className="login-btn" onClick={() => { setVista('login'); setRegistrado(false) }}>
                Iniciar sesión
              </button>
            </div>
          ) : (
            <form onSubmit={handleRegistro} className="login-form">
              <div className="login-group">
                <label>Nombre</label>
                <input type="text" placeholder="Tu nombre" required
                  value={regNombre} onChange={e => setRegNombre(e.target.value)} />
              </div>
              <div className="login-group">
                <label>Apellido</label>
                <input type="text" placeholder="Tu apellido" required
                  value={regApellido} onChange={e => setRegApellido(e.target.value)} />
              </div>
              <div className="login-group">
                <label>Teléfono</label>
                <input type="text" placeholder="Ej: 3001234567"
                  value={regTelefono} onChange={e => setRegTelefono(e.target.value)} />
              </div>
              <div className="login-group">
                <label>Usuario</label>
                <input type="text" placeholder="Elige un usuario" required
                  value={regUsuario} onChange={e => setRegUsuario(e.target.value)} />
              </div>
              <div className="login-group">
                <label>Contraseña</label>
                <input type="password" placeholder="Mínimo 4 caracteres" required
                  value={regClave} onChange={e => setRegClave(e.target.value)} />
              </div>
              <div className="login-group">
                <label>Confirmar contraseña</label>
                <input type="password" placeholder="Repite tu contraseña" required
                  value={regClave2} onChange={e => setRegClave2(e.target.value)} />
              </div>
              {error && <div className="login-error">{error}</div>}
              <button type="submit" className="login-btn">Crear cuenta 🐾</button>
            </form>
          )
        )}

      </div>
    </div>
  )
}

export default Login
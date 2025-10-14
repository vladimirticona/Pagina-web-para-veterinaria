import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [currentSection, setCurrentSection] = useState('pacientes');
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    specialty: ''
  });
  const [patients, setPatients] = useState([]);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [showPatientDetail, setShowPatientDetail] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [newPatient, setNewPatient] = useState({
    nombre: '',
    especie: '',
    raza: '',
    color: '',
    sexo: '',
    nacimiento: '',
    dueno: '',
    telefono: '',
    direccion: '',
    servicio: '',
    peso: '',
    frecCardiaca: '',
    mucosas: '',
    frecRespiratoria: '',
    observaciones: '',
    diagnostico: '',
    tratamiento: ''
  });

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('veterinarios') || '[]');
    setUsers(storedUsers);
  }, []);

  const addNotification = (message) => {
    const notification = {
      id: Date.now(),
      message,
      time: new Date().toLocaleString('es-ES')
    };
    setNotifications([notification, ...notifications]);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email === loginForm.email && u.password === loginForm.password);
    if (user) {
      setCurrentUser(user);
      setCurrentView('dashboard');
      addNotification(`${user.name} inició sesión`);
    } else {
      alert('Credenciales incorrectas');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    if (users.some(u => u.email === registerForm.email)) {
      alert('El correo ya está registrado');
      return;
    }
    const newUser = {
      id: Date.now(),
      name: registerForm.name,
      email: registerForm.email,
      password: registerForm.password,
      specialty: registerForm.specialty
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('veterinarios', JSON.stringify(updatedUsers));
    alert('Registro exitoso');
    setCurrentView('login');
    setRegisterForm({ name: '', email: '', password: '', confirmPassword: '', specialty: '' });
  };

  const handleAddPatient = (e) => {
    e.preventDefault();
    const patient = {
      id: Date.now(),
      ...newPatient,
      servicio: selectedService,
      fecha: new Date().toLocaleDateString('es-ES'),
      hora: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };
    setPatients([...patients, patient]);
    setShowPatientModal(false);
    setShowServiceModal(false);
    setSelectedService('');
    setNewPatient({
      nombre: '',
      especie: '',
      raza: '',
      color: '',
      sexo: '',
      nacimiento: '',
      dueno: '',
      telefono: '',
      direccion: '',
      servicio: '',
      peso: '',
      frecCardiaca: '',
      mucosas: '',
      frecRespiratoria: '',
      observaciones: '',
      diagnostico: '',
      tratamiento: ''
    });
    addNotification(`Nuevo paciente agregado: ${patient.nombre}`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
    setPatients([]);
    setNotifications([]);
  };

  const Calendar = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const currentDay = today.getDate();
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'Octubre', 'November', 'December'];
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(
        <div key={i} className={`calendar-day ${i === currentDay ? 'today' : ''}`}>
          {i}
        </div>
      );
    }
    
    return (
      <div className="calendar-widget">
        <div className="calendar-header">
          <button>‹</button>
          <span>{monthNames[currentMonth]} {currentYear}</span>
          <button>›</button>
        </div>
        <div className="calendar-weekdays">
          <div>D</div>
          <div>L</div>
          <div>M</div>
          <div>M</div>
          <div>J</div>
          <div>V</div>
          <div>S</div>
        </div>
        <div className="calendar-days">
          {days}
        </div>
      </div>
    );
  };

  if (currentView === 'login') {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <div className="auth-header">
            <img src="/logo192.png" alt="Mis Patitas" className="auth-logo" />
            <h1>Clínica Veterinaria</h1>
            <h2 className="clinic-name">Mis Patitas</h2>
            <p>Sistema de Gestión Veterinaria</p>
          </div>
          <form onSubmit={handleLogin}>
            <h2>Iniciar Sesión</h2>
            <input
              type="email"
              placeholder="Correo electrónico"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              required
            />
            <button type="submit" className="btn-primary">Ingresar</button>
            <p className="switch-auth">
              ¿No tienes cuenta? 
              <span onClick={() => setCurrentView('register')}> Regístrate aquí</span>
            </p>
          </form>
        </div>
      </div>
    );
  }

  if (currentView === 'register') {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <div className="auth-header">
            <img src="/logo192.png" alt="Mis Patitas" className="auth-logo" />
            <h1>Clínica Veterinaria</h1>
            <h2 className="clinic-name">Mis Patitas</h2>
            <p>Sistema de Gestión Veterinaria</p>
          </div>
          <form onSubmit={handleRegister}>
            <h2>Registro de Veterinario</h2>
            <input
              type="text"
              placeholder="Nombre completo"
              value={registerForm.name}
              onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Correo electrónico"
              value={registerForm.email}
              onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Especialidad"
              value={registerForm.specialty}
              onChange={(e) => setRegisterForm({ ...registerForm, specialty: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={registerForm.password}
              onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Confirmar contraseña"
              value={registerForm.confirmPassword}
              onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
              required
            />
            <button type="submit" className="btn-primary">Registrarse</button>
            <p className="switch-auth">
              ¿Ya tienes cuenta? 
              <span onClick={() => setCurrentView('login')}> Inicia sesión aquí</span>
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="logo">
          <img src="/logo192.png" alt="Mis Patitas" />
        </div>
        <nav className="menu">
          <div className={`menu-item ${currentSection === 'pacientes' ? 'active' : ''}`} onClick={() => setCurrentSection('pacientes')}>
            Pacientes
          </div>
          <div className={`menu-item ${currentSection === 'reservaciones' ? 'active' : ''}`} onClick={() => setCurrentSection('reservaciones')}>
            Reservaciones
          </div>
          <div className={`menu-item ${currentSection === 'petshop' ? 'active' : ''}`} onClick={() => setCurrentSection('petshop')}>
            Petshop
          </div>
          <div className={`menu-item ${currentSection === 'reportes' ? 'active' : ''}`} onClick={() => setCurrentSection('reportes')}>
            Reportes
          </div>
          <div className={`menu-item ${currentSection === 'configuracion' ? 'active' : ''}`} onClick={() => setCurrentSection('configuracion')}>
            Configuración
          </div>
        </nav>
        <button className="btn-logout" onClick={handleLogout}>
          Cerrar Sesión
        </button>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <h1>Bienvenido otra vez, Dr. {currentUser.name}</h1>
          <div className="user-info">
            <div>
              <p className="user-name">Dr. {currentUser.name}</p>
              <p className="user-role">Veterinario</p>
            </div>
            <img src="/logo192.png" alt="Avatar" className="user-avatar" />
          </div>
        </header>

        <div className="content">
          {currentSection === 'pacientes' && (
            <>
              <div className="actions-bar">
                <button className="btn-new-patient" onClick={() => setShowServiceModal(true)}>
                  Nuevo Paciente
                </button>
              </div>

              <div className="content-grid">
                <div className="main-section">
                  <div className="section-card">
                    <h3 className="section-title">Citas pendientes</h3>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Cliente</th>
                          <th>Mascota</th>
                          <th>Servicio</th>
                          <th>Fecha</th>
                          <th>Hora</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patients.map((patient) => (
                          <tr key={patient.id}>
                            <td>{patient.dueno}</td>
                            <td>{patient.nombre}</td>
                            <td>{patient.servicio}</td>
                            <td>{patient.fecha}</td>
                            <td>{patient.hora}</td>
                            <td>
                              <button className="btn-action" onClick={() => { setSelectedPatient(patient); setShowPatientDetail(true); }}>Ver</button>
                              <button className="btn-action" onClick={() => { setSelectedPatient(patient); setShowPatientDetail(true); }}>Editar</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="side-section">
                  <Calendar />
                  
                  <div className="notifications-card">
                    <h3>Notificaciones</h3>
                    <div className="notifications-list">
                      {notifications.slice(0, 5).map((notif) => (
                        <div key={notif.id} className="notification-item">
                          <p>{notif.message}</p>
                          <span>{notif.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {currentSection !== 'pacientes' && currentSection !== 'configuracion' && (
            <div className="placeholder-section">
              <h2>Sección en desarrollo</h2>
              <p>Esta funcionalidad estará disponible próximamente</p>
            </div>
          )}

          {currentSection === 'configuracion' && (
            <div className="config-container">
              <h2 className="config-title">Configuración</h2>
              
              <div className="config-section">
                <h3>Perfil del Veterinario</h3>
                <div className="config-form">
                  <div className="form-field">
                    <label>Nombre completo:</label>
                    <input type="text" value={currentUser.name} readOnly />
                  </div>
                  <div className="form-field">
                    <label>Email:</label>
                    <input type="email" value={currentUser.email} readOnly />
                  </div>
                  <div className="form-field">
                    <label>Especialidad:</label>
                    <input type="text" value={currentUser.specialty} readOnly />
                  </div>
                  <button className="btn-edit-profile">Editar Perfil</button>
                </div>
              </div>

              <div className="config-section">
                <h3>Datos de la Clínica</h3>
                <div className="config-form">
                  <div className="form-field">
                    <label>Nombre de la clínica:</label>
                    <input type="text" defaultValue="Clínica Veterinaria Mis Patitas" />
                  </div>
                  <div className="form-field">
                    <label>Dirección:</label>
                    <input type="text" placeholder="Ingrese dirección" />
                  </div>
                  <div className="form-field">
                    <label>Teléfono:</label>
                    <input type="tel" placeholder="Ingrese teléfono" />
                  </div>
                  <div className="form-field">
                    <label>Horario de atención:</label>
                    <input type="text" placeholder="Ej: Lun-Sab 9:00 AM - 6:00 PM" />
                  </div>
                  <button className="btn-save">Guardar Cambios</button>
                </div>
              </div>

              <div className="config-section">
                <h3>Gestión de Usuarios</h3>
                <div className="users-list">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Especialidad</th>
                        <th>Rol</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.specialty}</td>
                          <td><span className="badge">Admin</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="config-section">
                <h3>Seguridad</h3>
                <div className="config-form">
                  <div className="form-field">
                    <label>Contraseña actual:</label>
                    <input type="password" placeholder="Ingrese contraseña actual" />
                  </div>
                  <div className="form-field">
                    <label>Nueva contraseña:</label>
                    <input type="password" placeholder="Ingrese nueva contraseña" />
                  </div>
                  <div className="form-field">
                    <label>Confirmar contraseña:</label>
                    <input type="password" placeholder="Confirme nueva contraseña" />
                  </div>
                  <button className="btn-save">Cambiar Contraseña</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {showServiceModal && (
        <div className="modal-overlay" onClick={() => setShowServiceModal(false)}>
          <div className="modal-services" onClick={(e) => e.stopPropagation()}>
            <h2>Seleccionar Servicio</h2>
            <div className="services-grid">
              <button className="service-card" onClick={() => { setSelectedService('Consulta General'); setShowServiceModal(false); setShowPatientModal(true); }}>
                <span>🩺</span>
                <p>Consulta General</p>
              </button>
              <button className="service-card disabled">
                <span>📡</span>
                <p>Ecografía</p>
                <small>Próximamente</small>
              </button>
              <button className="service-card disabled">
                <span>🏥</span>
                <p>Operación</p>
                <small>Próximamente</small>
              </button>
              <button className="service-card disabled">
                <span>💊</span>
                <p>Tratamiento</p>
                <small>Próximamente</small>
              </button>
              <button className="service-card disabled">
                <span>⚕️</span>
                <p>Cirugía</p>
                <small>Próximamente</small>
              </button>
              <button className="service-card disabled">
                <span>💉</span>
                <p>Vacunación</p>
                <small>Próximamente</small>
              </button>
              <button className="service-card disabled">
                <span>🐛</span>
                <p>Desparasitación</p>
                <small>Próximamente</small>
              </button>
            </div>
            <button className="btn-cancel" onClick={() => setShowServiceModal(false)}>Cancelar</button>
          </div>
        </div>
      )}

      {showPatientModal && (
        <div className="modal-overlay" onClick={() => setShowPatientModal(false)}>
          <div className="modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>HISTORIAL CLÍNICO - {selectedService}</h2>
              <div className="modal-actions">
                <button className="btn-save" onClick={handleAddPatient}>Guardar</button>
                <button className="btn-cancel" onClick={() => setShowPatientModal(false)}>Cancelar</button>
              </div>
            </div>
            
            <form onSubmit={handleAddPatient}>
              <div className="form-grid">
                <div className="form-section">
                  <h3>Datos del Paciente</h3>
                  <div className="form-row">
                    <div className="form-field">
                      <label>Nombre:</label>
                      <input type="text" value={newPatient.nombre} onChange={(e) => setNewPatient({ ...newPatient, nombre: e.target.value })} required />
                    </div>
                    <div className="form-field">
                      <label>Especie:</label>
                      <input type="text" value={newPatient.especie} onChange={(e) => setNewPatient({ ...newPatient, especie: e.target.value })} required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label>Raza:</label>
                      <input type="text" value={newPatient.raza} onChange={(e) => setNewPatient({ ...newPatient, raza: e.target.value })} required />
                    </div>
                    <div className="form-field">
                      <label>Color:</label>
                      <input type="text" value={newPatient.color} onChange={(e) => setNewPatient({ ...newPatient, color: e.target.value })} required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label>Sexo:</label>
                      <select value={newPatient.sexo} onChange={(e) => setNewPatient({ ...newPatient, sexo: e.target.value })} required>
                        <option value="">Seleccionar</option>
                        <option value="Macho">Macho</option>
                        <option value="Hembra">Hembra</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label>Nacimiento:</label>
                      <input type="date" value={newPatient.nacimiento} onChange={(e) => setNewPatient({ ...newPatient, nacimiento: e.target.value })} required />
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Datos del Dueño</h3>
                  <div className="form-field">
                    <label>Nombres y Apellidos:</label>
                    <input type="text" value={newPatient.dueno} onChange={(e) => setNewPatient({ ...newPatient, dueno: e.target.value })} required />
                  </div>
                  <div className="form-field">
                    <label>Teléfono:</label>
                    <input type="tel" value={newPatient.telefono} onChange={(e) => setNewPatient({ ...newPatient, telefono: e.target.value })} required />
                  </div>
                  <div className="form-field">
                    <label>Dirección:</label>
                    <input type="text" value={newPatient.direccion} onChange={(e) => setNewPatient({ ...newPatient, direccion: e.target.value })} required />
                  </div>
                </div>
              </div>

              <div className="form-section full-width">
                <h3>Información de Consulta</h3>
                <div className="form-row">
                  <div className="form-field">
                    <label>Peso (kg):</label>
                    <input type="text" value={newPatient.peso} onChange={(e) => setNewPatient({ ...newPatient, peso: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label>Frecuencia Cardíaca (lpm):</label>
                    <input type="text" value={newPatient.frecCardiaca} onChange={(e) => setNewPatient({ ...newPatient, frecCardiaca: e.target.value })} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Mucosas:</label>
                    <input type="text" value={newPatient.mucosas} onChange={(e) => setNewPatient({ ...newPatient, mucosas: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label>Frecuencia Respiratoria (rpm):</label>
                    <input type="text" value={newPatient.frecRespiratoria} onChange={(e) => setNewPatient({ ...newPatient, frecRespiratoria: e.target.value })} />
                  </div>
                </div>
                <div className="form-field">
                  <label>Observaciones:</label>
                  <textarea value={newPatient.observaciones} onChange={(e) => setNewPatient({ ...newPatient, observaciones: e.target.value })}></textarea>
                </div>
                <div className="form-field">
                  <label>Diagnóstico:</label>
                  <textarea value={newPatient.diagnostico} onChange={(e) => setNewPatient({ ...newPatient, diagnostico: e.target.value })}></textarea>
                </div>
                <div className="form-field">
                  <label>Tratamiento:</label>
                  <textarea value={newPatient.tratamiento} onChange={(e) => setNewPatient({ ...newPatient, tratamiento: e.target.value })}></textarea>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPatientDetail && selectedPatient && (
        <div className="modal-overlay" onClick={() => setShowPatientDetail(false)}>
          <div className="modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>DETALLE DEL PACIENTE</h2>
              <button className="btn-cancel" onClick={() => setShowPatientDetail(false)}>Cerrar</button>
            </div>
            
            <div className="patient-detail">
              <div className="detail-section">
                <h3>Datos del Paciente</h3>
                <p><strong>Nombre:</strong> {selectedPatient.nombre}</p>
                <p><strong>Especie:</strong> {selectedPatient.especie}</p>
                <p><strong>Raza:</strong> {selectedPatient.raza}</p>
                <p><strong>Color:</strong> {selectedPatient.color}</p>
                <p><strong>Sexo:</strong> {selectedPatient.sexo}</p>
                <p><strong>Nacimiento:</strong> {selectedPatient.nacimiento}</p>
              </div>
              
              <div className="detail-section">
                <h3>Datos del Dueño</h3>
                <p><strong>Nombre:</strong> {selectedPatient.dueno}</p>
                <p><strong>Teléfono:</strong> {selectedPatient.telefono}</p>
                <p><strong>Dirección:</strong> {selectedPatient.direccion}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
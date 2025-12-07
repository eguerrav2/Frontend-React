import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { equipoService } from '../services/api';
import { LogOut, Plus, Trash2, Trophy, Target, Users, Search } from 'lucide-react';
import CrearEquipo from '../components/CrearEquipo';
import RegistrarPartido from '../components/RegistrarPartido';

const Equipos = () => {
  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('lista');
  const [paisBuscar, setPaisBuscar] = useState('');
  const [equiposFiltrados, setEquiposFiltrados] = useState([]);
  const { user, logout } = useAuth();

  useEffect(() => {
    cargarEquipos();
  }, []);

  const cargarEquipos = async () => {
    try {
      setLoading(true);
      const data = await equipoService.getAll();
      setEquipos(data);
      setError('');
    } catch (err) {
      setError('Error al cargar equipos: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar este equipo?')) return;

    try {
      await equipoService.delete(id);
      setSuccess('✅ Equipo eliminado correctamente');
      cargarEquipos();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Error al eliminar: ' + err.message);
    }
  };

  const handleRegistrarCampeonato = async (id) => {
    try {
      await equipoService.registrarCampeonato(id);
      setSuccess('🏆 ¡Campeonato registrado exitosamente!');
      cargarEquipos();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Error al registrar campeonato: ' + err.message);
    }
  };

  const handleBuscarPorPais = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await equipoService.buscarPorPais(paisBuscar);
      setEquiposFiltrados(data);
      setError('');
    } catch (err) {
      setError('No se encontraron equipos para ese país');
    } finally {
      setLoading(false);
    }
  };

  const handleEquipoCreado = () => {
    setSuccess('✅ Equipo creado exitosamente');
    cargarEquipos();
    setActiveTab('lista');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handlePartidoRegistrado = () => {
    setSuccess('✅ Partido registrado exitosamente');
    cargarEquipos();
    setActiveTab('lista');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>⚽ Gestión de Equipos de Fútbol</h1>
          <p style={styles.subtitle}>Usuario: <strong>{user?.nombre}</strong> | Rol: <strong>{user?.rol}</strong></p>
        </div>
        <button onClick={logout} style={styles.logoutBtn}>
          <LogOut size={20} /> Cerrar Sesión
        </button>
      </div>

      {/* Alerts */}
      {error && <div style={styles.alertError}>{error}</div>}
      {success && <div style={styles.alertSuccess}>{success}</div>}

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          style={activeTab === 'lista' ? styles.tabActive : styles.tab}
          onClick={() => setActiveTab('lista')}
        >
          <Users size={18} /> Equipos
        </button>
        <button
          style={activeTab === 'crear' ? styles.tabActive : styles.tab}
          onClick={() => setActiveTab('crear')}
        >
          <Plus size={18} /> Crear Equipo
        </button>
        <button
          style={activeTab === 'partido' ? styles.tabActive : styles.tab}
          onClick={() => setActiveTab('partido')}
        >
          <Target size={18} /> Registrar Partido
        </button>
        <button
          style={activeTab === 'buscar' ? styles.tabActive : styles.tab}
          onClick={() => setActiveTab('buscar')}
        >
          <Search size={18} /> Buscar por País
        </button>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {activeTab === 'lista' && (
          <>
            <div style={styles.sectionHeader}>
              <h2>Lista de Equipos ({equipos.length})</h2>
              <button onClick={cargarEquipos} style={styles.btnRefresh}>
                🔄 Recargar
              </button>
            </div>

            {loading ? (
              <div style={styles.loading}>Cargando equipos...</div>
            ) : (
              <div style={styles.grid}>
                {equipos.map((equipo) => (
                  <div key={equipo.id} style={styles.card}>
                    <h3 style={styles.cardTitle}>{equipo.nombre}</h3>
                    <p style={styles.cardText}><strong>Eslogan:</strong> {equipo.eslogan}</p>
                    <p style={styles.cardText}><strong>Técnico:</strong> {equipo.tecnico}</p>
                    <p style={styles.cardText}><strong>País:</strong> {equipo.pais}</p>
                    <p style={styles.cardText}><strong>Ciudad:</strong> {equipo.ciudad}</p>
                    <p style={styles.cardText}><strong>Categoría:</strong> {equipo.categoria}</p>

                    <div style={styles.stats}>
                      <h4 style={styles.statsTitle}>📊 Estadísticas</h4>
                      <div style={styles.statsGrid}>
                        <div style={styles.statItem}>
                          <span>Partidos:</span>
                          <strong>{equipo.estadisticas.numPartidosJugados}</strong>
                        </div>
                        <div style={styles.statItem}>
                          <span>Ganados:</span>
                          <strong>{equipo.estadisticas.numPartidosGanados}</strong>
                        </div>
                        <div style={styles.statItem}>
                          <span>Empates:</span>
                          <strong>{equipo.estadisticas.numEmpates}</strong>
                        </div>
                        <div style={styles.statItem}>
                          <span>Goles:</span>
                          <strong>{equipo.estadisticas.numGoles}</strong>
                        </div>
                        <div style={styles.statItem}>
                          <span>🏆 Campeonatos:</span>
                          <strong>{equipo.estadisticas.numCampeonatos}</strong>
                        </div>
                      </div>
                    </div>

                    <div style={styles.cardActions}>
                      <button
                        onClick={() => handleRegistrarCampeonato(equipo.id)}
                        style={styles.btnCampeonato}
                      >
                        <Trophy size={16} /> Campeonato
                      </button>
                      <button
                        onClick={() => handleEliminar(equipo.id)}
                        style={styles.btnDelete}
                      >
                        <Trash2 size={16} /> Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'crear' && (
          <CrearEquipo onEquipoCreado={handleEquipoCreado} />
        )}

        {activeTab === 'partido' && (
          <RegistrarPartido
            equipos={equipos}
            onPartidoRegistrado={handlePartidoRegistrado}
          />
        )}

        {activeTab === 'buscar' && (
          <div>
            <h2>🔍 Buscar Equipos por País</h2>
            <form onSubmit={handleBuscarPorPais} style={styles.searchForm}>
              <input
                type="text"
                value={paisBuscar}
                onChange={(e) => setPaisBuscar(e.target.value)}
                placeholder="Ej: España, Colombia, Argentina"
                style={styles.searchInput}
                required
              />
              <button type="submit" style={styles.btnSearch}>
                Buscar
              </button>
            </form>

            {equiposFiltrados.length > 0 && (
              <div style={styles.grid}>
                {equiposFiltrados.map((equipo) => (
                  <div key={equipo.id} style={styles.card}>
                    <h3 style={styles.cardTitle}>{equipo.nombre}</h3>
                    <p style={styles.cardText}><strong>Ciudad:</strong> {equipo.ciudad}</p>
                    <p style={styles.cardText}><strong>Técnico:</strong> {equipo.tecnico}</p>
                    <div style={styles.stats}>
                      <h4 style={styles.statsTitle}>📊 Estadísticas</h4>
                      <div style={styles.statsGrid}>
                        <div style={styles.statItem}>
                          <span>Partidos:</span>
                          <strong>{equipo.estadisticas.numPartidosJugados}</strong>
                        </div>
                        <div style={styles.statItem}>
                          <span>🏆 Campeonatos:</span>
                          <strong>{equipo.estadisticas.numCampeonatos}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  header: {
    background: 'white',
    padding: '25px',
    borderRadius: '15px',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '28px',
    color: '#333',
    margin: 0,
  },
  subtitle: {
    color: '#666',
    marginTop: '5px',
  },
  logoutBtn: {
    padding: '12px 24px',
    background: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 'bold',
  },
  alertError: {
    background: '#fee',
    color: '#c33',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
    border: '1px solid #fcc',
  },
  alertSuccess: {
    background: '#d4edda',
    color: '#155724',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
    border: '1px solid #c3e6cb',
  },
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  tab: {
    padding: '12px 24px',
    background: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 'bold',
    color: '#666',
  },
  tabActive: {
    padding: '12px 24px',
    background: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 'bold',
    color: '#667eea',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  content: {
    background: 'white',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px',
  },
  btnRefresh: {
    padding: '10px 20px',
    background: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '20px',
  },
  card: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '25px',
    borderRadius: '15px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  cardTitle: {
    fontSize: '22px',
    marginBottom: '15px',
  },
  cardText: {
    margin: '8px 0',
    opacity: 0.9,
  },
  stats: {
    background: 'rgba(255,255,255,0.1)',
    padding: '15px',
    borderRadius: '10px',
    marginTop: '15px',
  },
  statsTitle: {
    marginBottom: '12px',
    fontSize: '16px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px',
  },
  statItem: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  cardActions: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px',
  },
  btnCampeonato: {
    flex: 1,
    padding: '10px',
    background: '#ffc107',
    color: '#000',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '5px',
    fontWeight: 'bold',
  },
  btnDelete: {
    flex: 1,
    padding: '10px',
    background: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '5px',
    fontWeight: 'bold',
  },
  searchForm: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
  },
  searchInput: {
    flex: 1,
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    fontSize: '16px',
  },
  btnSearch: {
    padding: '12px 24px',
    background: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};

export default Equipos;

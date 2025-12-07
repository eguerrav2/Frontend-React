import React, { useState } from 'react';
import { equipoService } from '../services/api';

const RegistrarPartido = ({ equipos, onPartidoRegistrado }) => {
  const [formData, setFormData] = useState({
    equipoId: '',
    resultado: 'GANADO',
    goles: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'goles' ? parseInt(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await equipoService.registrarPartido(formData.equipoId, {
        resultado: formData.resultado,
        goles: formData.goles,
      });
      setFormData({
        equipoId: '',
        resultado: 'GANADO',
        goles: 0,
      });
      onPartidoRegistrado();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar partido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={styles.title}>⚽ Registrar Resultado de Partido</h2>

      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Seleccionar Equipo *</label>
          <select
            name="equipoId"
            value={formData.equipoId}
            onChange={handleChange}
            style={styles.select}
            required
          >
            <option value="">Seleccione un equipo...</option>
            {equipos.map((equipo) => (
              <option key={equipo.id} value={equipo.id}>
                {equipo.nombre}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Resultado *</label>
          <select
            name="resultado"
            value={formData.resultado}
            onChange={handleChange}
            style={styles.select}
            required
          >
            <option value="GANADO">✅ Ganado</option>
            <option value="EMPATE">⚖️ Empate</option>
            <option value="PERDIDO">❌ Perdido</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Goles Anotados *</label>
          <input
            type="number"
            name="goles"
            value={formData.goles}
            onChange={handleChange}
            style={styles.input}
            min="0"
            required
          />
        </div>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Registrando...' : '📝 Registrar Partido'}
        </button>
      </form>

      <div style={styles.info}>
        <h3>💡 Información</h3>
        <p>Este formulario te permite registrar el resultado de un partido jugado por cualquier equipo.</p>
        <ul>
          <li><strong>Ganado:</strong> El equipo ganó el partido</li>
          <li><strong>Empate:</strong> El partido terminó empatado</li>
          <li><strong>Perdido:</strong> El equipo perdió el partido</li>
        </ul>
        <p>Los goles anotados se sumarán a las estadísticas del equipo automáticamente.</p>
      </div>
    </div>
  );
};

const styles = {
  title: {
    fontSize: '24px',
    marginBottom: '25px',
    color: '#333',
  },
  error: {
    background: '#fee',
    color: '#c33',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
    border: '1px solid #fcc',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
  select: {
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    fontSize: '16px',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  input: {
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    fontSize: '16px',
  },
  button: {
    gridColumn: '1 / -1',
    padding: '14px',
    background: '#ffc107',
    color: '#000',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  info: {
    background: '#e7f3ff',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #b3d9ff',
  },
};

export default RegistrarPartido;

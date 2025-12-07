import React, { useState } from 'react';
import { equipoService } from '../services/api';

const CrearEquipo = ({ onEquipoCreado }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    eslogan: '',
    tecnico: '',
    pais: '',
    ciudad: '',
    categoria: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await equipoService.create(formData);
      setFormData({
        nombre: '',
        eslogan: '',
        tecnico: '',
        pais: '',
        ciudad: '',
        categoria: '',
      });
      onEquipoCreado();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear equipo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={styles.title}>➕ Crear Nuevo Equipo</h2>

      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Nombre del Equipo *</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Eslogan</label>
          <input
            type="text"
            name="eslogan"
            value={formData.eslogan}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Técnico *</label>
          <input
            type="text"
            name="tecnico"
            value={formData.tecnico}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>País *</label>
          <input
            type="text"
            name="pais"
            value={formData.pais}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Ciudad *</label>
          <input
            type="text"
            name="ciudad"
            value={formData.ciudad}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Categoría *</label>
          <input
            type="text"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            style={styles.input}
            placeholder="Ej: Primera División, Liga Betplay"
            required
          />
        </div>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Creando...' : '✅ Crear Equipo'}
        </button>
      </form>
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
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
  input: {
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'border-color 0.3s',
  },
  button: {
    gridColumn: '1 / -1',
    padding: '14px',
    background: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
};

export default CrearEquipo;

import { useEffect, useState } from 'react';

interface FieldConfig {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'email' | 'date' | 'password';
  required?: boolean;
}

interface CrudTableProps {
  title: string;
  emoji: string;
  service: {
    getAll: () => Promise<any[]>;
    create: (data: any) => Promise<any>;
    update: (id: number, data: any) => Promise<any>;
    remove: (id: number) => Promise<any>;
  };
  fields: FieldConfig[];
  idKey: string;
}

const CrudTable = ({ title, emoji, service, fields, idKey }: CrudTableProps) => {
  const [records, setRecords] = useState<any[]>([]);
  const [form, setForm] = useState<any>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await service.getAll();
      setRecords(data);
    } catch {
      setError('Error cargando datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId !== null) {
        await service.update(editingId, form);
      } else {
        await service.create(form);
      }
      setForm({});
      setEditingId(null);
      setShowForm(false);
      load();
    } catch {
      setError('Error al guardar');
    }
  };

  const handleEdit = (record: any) => {
    setForm({ ...record });
    setEditingId(record[idKey]);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar este registro?')) return;
    try {
      await service.remove(id);
      load();
    } catch {
      setError('Error al eliminar');
    }
  };

  return (
    <div className="crud-table">
      <div className="crud-header">
        <h2>{emoji} {title}</h2>
        <button className="btn btn-primary" onClick={() => {
          setForm({});
          setEditingId(null);
          setShowForm(true);
        }}>+ Nuevo</button>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
          <button onClick={() => setError('')}>✕</button>
        </div>
      )}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingId ? 'Editar' : 'Nuevo'} {title}</h3>
              <button onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit} className="form-grid">
              {fields.map(field => (
                <div key={field.key} className="form-group">
                  <label>{field.label}</label>
                  <input
                    type={field.type || 'text'}
                    value={form[field.key] || ''}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    required={field.required}
                    placeholder={field.label}
                  />
                </div>
              ))}
              <div className="form-actions">
                <button type="button" className="btn btn-secondary"
                  onClick={() => setShowForm(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading">Cargando...</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#ID</th>
                {fields.map(f => <th key={f.key}>{f.label}</th>)}
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan={fields.length + 2} className="empty">
                    Sin registros
                  </td>
                </tr>
              ) : records.map(rec => (
                <tr key={rec[idKey]}>
                  <td>{rec[idKey]}</td>
                  {fields.map(f => (
                    <td key={f.key}>{rec[f.key] ?? '—'}</td>
                  ))}
                  <td className="actions">
                    <button className="btn btn-edit"
                      onClick={() => handleEdit(rec)}>✏️</button>
                    <button className="btn btn-delete"
                      onClick={() => handleDelete(rec[idKey])}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CrudTable;
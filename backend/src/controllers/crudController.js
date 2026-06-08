const pool = require('../config/db');

const createCRUD = (tableName, idColumn, columns) => ({

  getAll: async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT * FROM ${tableName} ORDER BY ${idColumn} ASC`
      );
      res.json(result.rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getById: async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT * FROM ${tableName} WHERE ${idColumn} = $1`,
        [req.params.id]
      );
      if (result.rows.length === 0)
        return res.status(404).json({ error: 'Registro no encontrado' });
      res.json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const fields = columns.filter(c => req.body[c] !== undefined);
      if (fields.length === 0)
        return res.status(400).json({ error: 'No se enviaron datos' });
      const values = fields.map(f => req.body[f]);
      const placeholders = fields.map((_, i) => `$${i + 1}`).join(', ');
      const query = `INSERT INTO ${tableName} (${fields.join(', ')}) 
                     VALUES (${placeholders}) RETURNING *`;
      const result = await pool.query(query, values);
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  update: async (req, res) => {
    try {
      const fields = columns.filter(c => req.body[c] !== undefined);
      if (fields.length === 0)
        return res.status(400).json({ error: 'No se enviaron datos' });
      const values = fields.map(f => req.body[f]);
      const setClause = fields.map((f, i) => `${f} = $${i + 1}`).join(', ');
      const query = `UPDATE ${tableName} SET ${setClause} 
                     WHERE ${idColumn} = $${fields.length + 1} RETURNING *`;
      const result = await pool.query(query, [...values, req.params.id]);
      if (result.rows.length === 0)
        return res.status(404).json({ error: 'Registro no encontrado' });
      res.json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  remove: async (req, res) => {
    try {
      const result = await pool.query(
        `DELETE FROM ${tableName} WHERE ${idColumn} = $1 RETURNING *`,
        [req.params.id]
      );
      if (result.rows.length === 0)
        return res.status(404).json({ error: 'Registro no encontrado' });
      res.json({ message: 'Eliminado correctamente', deleted: result.rows[0] });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
});

module.exports = { createCRUD };
import { pool } from '../database.js';

export const getCategorias = async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM categorias');
  res.json(rows);
};

export const createCategoria = async (req, res) => {
  const { nombre } = req.body;
  await pool.query('INSERT INTO categorias (nombre) VALUES (?)', [nombre]);
  res.sendStatus(201);
};

export const updateCategoria = async (req, res) => {
  const { nombre } = req.body;
  const { id } = req.params;
  await pool.query(
    'UPDATE categorias SET nombre=? WHERE id=?',
    [nombre, id]
  );
  res.sendStatus(200);
};

export const deleteCategoria = async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM categorias WHERE id=?', [id]);
  res.sendStatus(204);
};

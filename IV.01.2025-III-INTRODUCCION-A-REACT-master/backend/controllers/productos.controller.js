import { pool } from '../database.js';

export const getProductos = async (req, res) => {
  const [rows] = await pool.query(`
    SELECT p.id, p.nombre, p.precio, p.imagen, p.categoria_id,
           c.nombre AS categoria
    FROM productos p
    INNER JOIN categorias c ON p.categoria_id = c.id
  `);
  res.json(rows);
};

export const createProducto = async (req, res) => {
  const { nombre, precio, imagen, categoriaId } = req.body;

  await pool.query(
    'INSERT INTO productos (nombre, precio, imagen, categoria_id) VALUES (?, ?, ?, ?)',
    [nombre, precio, imagen, categoriaId]
  );

  res.sendStatus(201);
};

export const updateProducto = async (req, res) => {
  const { id } = req.params;
  const { nombre, precio, imagen, categoriaId } = req.body;

  await pool.query(
    `UPDATE productos 
     SET nombre=?, precio=?, imagen=?, categoria_id=?
     WHERE id=?`,
    [nombre, precio, imagen, categoriaId, id]
  );

  res.sendStatus(200);
};

export const deleteProducto = async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM productos WHERE id=?', [id]);
  res.sendStatus(204);
};

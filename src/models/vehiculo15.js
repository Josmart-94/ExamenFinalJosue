import { pool } from './mysql.js';

const TABLE = 'vehiculo_15';

export const Vehiculo15Model = {
  async findAll() {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE} ORDER BY ID_VEHICULO_15 DESC`);
    return rows;
  },
  async findById(id) {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE} WHERE ID_VEHICULO_15 = ?`, [id]);
    return rows[0] || null;
  },
  async create({ marca, modelo, precio, cantidad }) {
    const [result] = await pool.query(
      `INSERT INTO ${TABLE} (MARCA_15, MODELO_15, PRECIO_15, CANTIDAD_15)
       VALUES (?, ?, ?, ?)`,
      [marca, modelo, precio, cantidad]
    );
    return { id: result.insertId };
  },
  async update(id, { marca, modelo, precio, cantidad }) {
    const [result] = await pool.query(
      `UPDATE ${TABLE} SET MARCA_15=?, MODELO_15=?, PRECIO_15=?, CANTIDAD_15=? WHERE ID_VEHICULO_15=?`,
      [marca, modelo, precio, cantidad, id]
    );
    return result.affectedRows > 0;
  },
  async remove(id) {
    const [result] = await pool.query(
      `DELETE FROM ${TABLE} WHERE ID_VEHICULO_15=?`,
      [id]
    );
    return result.affectedRows > 0;
  }
};

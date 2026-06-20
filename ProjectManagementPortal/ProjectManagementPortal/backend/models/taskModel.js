const db = require('../config/db');

const Task = {
  // Fetch tasks, with optional status filter
  async getAll(status) {
    let sql = 'SELECT * FROM tasks';
    const params = [];
    if (status) {
      sql += ' WHERE status = ?';
      params.push(status);
    }
    const [rows] = await db.query(sql + ' ORDER BY created_at DESC', params);
    return rows;
  },

  // Get single task by ID
  async getById(id) {
    const [rows] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    return rows[0] || null;
  },

  // Create a task
  async create({ title, description, status }) {
    const [result] = await db.query(
      'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
      [title, description, status || 'Pending']
    );
    return { id: result.insertId, title, description, status: status || 'Pending' };
  },

  // Update task status
  async updateStatus(id, status) {
    await db.query('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
    return this.getById(id);
  },

  // Delete a task
  async delete(id) {
    const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = Task;

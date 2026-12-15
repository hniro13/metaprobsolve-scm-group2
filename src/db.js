// Data Access Layer: every module calls db.query() so SQL stays parameterised.
const path = require('path');

let pool = null;

function getPool() {
  if (!pool) {
    const mysql = require('mysql2/promise');
    const config = require(path.join(__dirname, '..', 'config', 'database.json'));
    pool = mysql.createPool(config);
  }
  return pool;
}

async function query(sql, params = []) {
  const [rows] = await getPool().execute(sql, params);
  return rows;
}

module.exports = { query };

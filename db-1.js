const Database = require('better-sqlite3');
const db = new Database('example.db');

try {
  
  

  // Optional: Set the database to WAL (Write-Ahead Logging) mode for better performance
  // See GitHub for more details: https://github.com/WiseLibs/better-sqlite3
  db.pragma('journal_mode = WAL');

  // You can now proceed with inserting or querying data
  // For instance, inserting some data:
  const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
  insert.run('Alice1', 'alic1e@example.com');
  console.log('User "Alice" inserted');

} catch (err) {
  console.error(err.message);
} finally {
  // Close the database connection when done
  db.close();
}
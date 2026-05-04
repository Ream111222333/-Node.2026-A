import mysql from 'mysql2';

// create and export the connection

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // put your MySQL password
  database: 'test_db'
});
 // Connect to the database
db.connect(err => {
  if (err){
    console.error('Database connection failed please check your credentials:',err);
  } else {
    console.log('connected to MySQL successfully');

  }
})

// export the connection
export default db;
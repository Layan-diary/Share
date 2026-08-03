const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
const mysql = require("mysql")

app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'animé'
  });
  connection.connect((err) => {
    if (err) throw err;
    console.log('Connected!');
  });

app.get('/', (req, res) => {
  res.send('Efa connecté less io ah!');
});


app.listen(port, () => {
  console.log(`Server is running on port 3000`);
});
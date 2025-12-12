const express = require('express');
const cors = require('cors');
const db = require('./DB/dbconnect');
const bcrypts = require('bcrypt');
const routeuser = require('./Routes/user');
const route = express.Router();


const app = express();
app.use(express.json());
app.use(cors());
app.use('/user', routeuser);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
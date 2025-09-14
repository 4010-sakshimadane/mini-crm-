require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI);

app.get('/', (req, res) => res.send('Mini CRM API'));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/customers', require('./routes/customers'));
app.use('/api', require('./routes/leads'));

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

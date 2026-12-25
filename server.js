require('dotenv').config();
const app = require('./src/app');
const config = require('./src/config/config.config');
const connectToDb = require('./src/db/db');

connectToDb();


app.listen(config.port, (req, res) => {
    console.log(`Server running http://localhost:${config.port}`);
});
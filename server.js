require('dotenv').config();
const app = require('./src/app');
const config = require('./src/config/config.config');


app.listen(config.port, (req, res) => {
    console.log(`Server running http://localhost:${config.port}`);
});
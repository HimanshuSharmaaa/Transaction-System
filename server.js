require('dotenv').config();
const app = require('./src/app');
const config = require('./src/config/config.config');

app.get('/', (req, res)=>{
    res.send('Bank Management System is live.');
});

app.listen(config.port, (req, res) => {
    console.log(`Server running http://localhost:${config.port}`);
});
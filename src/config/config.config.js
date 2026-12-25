if(!process.env.PORT) console.log('Error in fetching the port from environment file.');
if(!process.env.JWT_SECRET) console.log('Error in fetching the JWT_SECRET from environment file.');
if(!process.env.MONGO_CONNECTION_STRING) console.log('Error in fetching the MONGO_CONNNECTION_STRING from environment file.');

const config = {
    port : process.env.PORT,
    connection_string: process.env.MONGO_CONNECTION_STRING,
    jwt_secret: process.env.JWT_SECRET
}

module.exports = config;
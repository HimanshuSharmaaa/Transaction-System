if(!process.env.PORT) console.log('Error in fetching the port from environment file.');
if(!process.env.JWT_SECRET) console.log('Error in fetching the JWT_SECRET from environment file.');
if(!process.env.GOOGLE_CLIENT_ID) console.log('Error in fetching the GOOGLE_CLIENT_ID from environment file.');
if(!process.env.GOOGLE_CLIENT_SECRET) console.log('Error in fetching the GOOGLE_CLIENT_SECRET from environment file.');
if(!process.env.GOOGLE_REFRESH_TOKEN) console.log('Error in fetching the GOOGLE_REFRESH_TOKEN from environment file.');
if(!process.env.MONGO_CONNECTION_STRING) console.log('Error in fetching the MONGO_CONNNECTION_STRING from environment file.');

const config = {
    port : process.env.PORT,
    connection_string: process.env.MONGO_CONNECTION_STRING,
    jwt_secret: process.env.JWT_SECRET,
    google_user: process.env.GOOGLE_USER,
    google_client_id : process.env.GOOGLE_CLIENT_ID,
    google_client_secret: process.env.GOOGLE_CLIENT_SECRET,
    google_refresh_token : process.env.GOOGLE_REFRESH_TOKEN
}

module.exports = config;
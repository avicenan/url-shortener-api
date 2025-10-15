const mysql = require("mysql");
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "url_shortener_api_db",
});
connection.connect();
module.exports = connection;

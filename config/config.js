require('dotenv').config()
console.log({
  "username": process.env.username2,
    "password": process.env.password,
    "database": process.env.database
})
module.exports =
{
  "development": {
    "username": process.env.username2,
    "password": process.env.password,
    "database": process.env.database,
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": null,
    "database": "database_production",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}

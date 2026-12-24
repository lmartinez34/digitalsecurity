const { APP_DB: database, APP_USER: username, APP_PASSWORD: password } = process.env;
if (!database || !username || !password) throw new Error("Configura las credenciales de la aplicación en .env.");

// Usuario con permisos solo sobre la base del proyecto.
db.getSiblingDB(database).createUser({
  user: username,
  pwd: password,
  roles: [{ role: "readWrite", db: database }]
});

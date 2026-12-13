export default () => ({
  port: parseInt(process.env.PORT ?? "3000", 10),
  apiVersion: process.env.API_VERSION ?? "v1",
  database: {
    host: process.env.DB_HOST ?? "localhost",
    port: parseInt(process.env.DB_PORT ?? "5432", 10),
    user: process.env.DB_USER ?? "dating_user",
    password: process.env.DB_PASSWORD ?? "dating_password",
    name: process.env.DB_NAME ?? "dating_db",
  },
  redis: {
    host: process.env.REDIS_HOST ?? "localhost",
    port: parseInt(process.env.REDIS_PORT ?? "6379", 10),
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET ?? "dev-access-secret-change-me",
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? "dev-refresh-secret-change-me",
    accessExpiration: process.env.JWT_ACCESS_EXPIRATION ?? "15m",
    refreshExpiration: process.env.JWT_REFRESH_EXPIRATION ?? "7d",
  },
  bcrypt: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS ?? "12", 10),
  },
  corsOrigin: process.env.CORS_ORIGIN ?? "*",
});

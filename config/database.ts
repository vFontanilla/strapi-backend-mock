// path: config/database.ts
export default ({ env }) => {
  const sslEnabled = env.bool('DATABASE_SSL', false);
  const sslSelfSigned = env.bool('DATABASE_SSL_SELF', false);

  return {
    connection: {
      client: 'postgres',
      connection: {
        host: env('DATABASE_HOST', 'localhost'),
        port: env.int('DATABASE_PORT', 5432),
        database: env('DATABASE_NAME', 'postgres'),
        user: env('DATABASE_USERNAME', 'postgres'),
        password: env('DATABASE_PASSWORD', ''),
        schema: env('DATABASE_SCHEMA', 'public'),
        ssl: sslEnabled
          ? { rejectUnauthorized: !sslSelfSigned } // if self-signed, allow
          : false,
      },
      pool: { min: 2, max: 10 },
      debug: false,
    },
  };
};

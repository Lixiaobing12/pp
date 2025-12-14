import knex from "knex";

let db: any;

export function getDb(): knex.Knex {
  if (!db) {
    db = knex({
      client: "mysql2",
      connection: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        timezone: "+08:00",
      },
      pool: { min: 0, max: 7 },
    });
  }
  return db as knex.Knex;
}

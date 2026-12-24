require('dotenv/config');

const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const databaseUrl = new URL(process.env.DATABASE_URL);
databaseUrl.searchParams.delete('sslmode');

const adapter = new PrismaPg({
    connectionString: databaseUrl.toString(),
    ssl: { rejectUnauthorized: false },
});

const prisma = new PrismaClient({ adapter });

module.exports = prisma;
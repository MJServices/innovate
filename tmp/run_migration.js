const { Client } = require('pg');
const fs = require('fs');

async function runMigration() {
    const client = new Client({
        connectionString: "postgresql://postgres.stoosyymhzhscyaayjbc:NewPassword2484%2F%2A@aws-0-us-east-1.pooler.supabase.com:6543/postgres"
    });

    try {
        await client.connect();
        console.log("Connected to Supabase DB via Pooler (6543)");

        const sql = fs.readFileSync('d:/innovate/innovate/supabase/migrations/20260311055700_calendar_integration.sql', 'utf8');
        await client.query(sql);
        console.log("Migration executed successfully");
    } catch (err) {
        console.error("Migration failed:", err);
        process.exit(1);
    } finally {
        await client.end();
    }
}

runMigration();

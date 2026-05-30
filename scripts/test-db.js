const { Client } = require('pg');
const client = new Client({
  connectionString: "postgresql://postgres:LogitrixMadha786@db.tuujorhndbjsryyfxlgb.supabase.co:5432/postgres",
});

client.connect()
  .then(() => {
    console.log('✅ Connection successful!');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Connection error:', err.message);
    process.exit(1);
  });

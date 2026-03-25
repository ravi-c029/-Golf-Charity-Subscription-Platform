const URL = "https://iqzhfhaltvlfordnhina.supabase.co/rest/v1";
const KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxemhmaGFsdHZsZm9yZG5oaW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzNTE0NTUsImV4cCI6MjA4OTkyNzQ1NX0.iUo99KLRCsZrLbgHA8sHDP5lHzGPKQfO-b04HmkGo44";

const tables = ["charities", "users", "scores", "draws", "draw_entries", "winners", "charity_events"];

async function check() {
  for (const t of tables) {
    const res = await fetch(`${URL}/${t}?limit=1`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` }});
    const text = await res.text();
    console.log(`${t}: ${res.status} - ${text.slice(0, 50)}`);
  }
}
check();

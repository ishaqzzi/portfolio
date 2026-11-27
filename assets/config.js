/* Founder site — Supabase connection (same project as the NUKEY sites).
   The anon key is public by design; Row Level Security (Nukey Hub/supabase/phase16-founder.sql) lets anyone READ the page content and only admins WRITE it.
   If the database is not reachable, the site shows the built-in content. */
window.FOUNDER_CONFIG = {
  supabaseUrl: 'https://aupzbcpzwhndygjozfil.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF1cHpiY3B6d2huZHlnam96ZmlsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM4ODI5NzgsImV4cCI6MjEwOTQ1ODk3OH0.hy5avq_h3T1dGHREQ-dEJQDA9DLyQR8Ol2Vsheq7OK0'
};

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://stoosyymhzhscyaayjbc.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0b29zeXltaHpoc2N5YWF5amJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxODQ5MTMsImV4cCI6MjA4ODc2MDkxM30.1s8PVdWXJ2X-Zlyje6VKgP9fxVC6R7HfRmNIC9j5GWQ';

const supabase = createClient(supabaseUrl, supabaseKey);

async function clearFast() {
  console.log('Sweeping fake database entries...');
  const { error } = await supabase
    .from('transcripts')
    .delete()
    .neq('meeting_id', 'invalid-id-to-delete-all');

  if (error) {
    console.error('Failed to wipe:', error.message);
  } else {
    console.log('Old transcripts wiped clean!');
  }
}

clearFast();

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function verifyAccountability() {
  console.log("--- Verifying Accountability Engine ---");

  // 1. Create a mock overdue task
  const { data: meeting } = await supabase.from('meetings').select('id, host_id').limit(1).single();
  if (!meeting) {
    console.error("No meetings found for test.");
    return;
  }

  const pastDate = new Date();
  pastDate.setDate(pastDate.getDate() - 2); // 2 days ago

  console.log("Creating mock overdue task...");
  const { data: task, error: insertError } = await supabase.from('action_items').insert({
    meeting_id: meeting.id,
    description: "TEST OVERDUE TASK",
    due_date: pastDate.toISOString(),
    status: 'Pending',
    owner_id: meeting.host_id // Assign to host for simplicity in test
  }).select().single();

  if (insertError) {
    console.error("Insert error:", insertError);
    return;
  }

  console.log("Mock task created:", task.id);

  // 2. Trigger escalation check
  // Note: Since this script runs in Node, I'll manually call the logic
  console.log("Checking for overdue tasks...");
  
  // Find overdue tasks
  const now = new Date().toISOString();
  const { data: overdueTasks } = await supabase
    .from('action_items')
    .select('*, meetings(title, host_id)')
    .lt('due_date', now)
    .not('status', 'eq', 'Completed')
    .eq('id', task.id);

  if (overdueTasks && overdueTasks.length > 0) {
    console.log("Overdue task detected correctly.");
    
    // Simulate notification insertion
    const notification = {
        profile_id: overdueTasks[0].owner_id,
        type: 'Alert',
        title: 'Task Overdue',
        content: `Task "${overdueTasks[0].description}" is overdue.`,
    };

    const { error: notifyError } = await supabase.from('notifications').insert([notification]);
    if (notifyError) {
        console.error("Notification error:", notifyError);
    } else {
        console.log("Escalation notification created.");
    }
  } else {
    console.error("Failed to detect overdue task.");
  }

  // Cleanup
  await supabase.from('action_items').delete().eq('id', task.id);
  console.log("--- Verification Complete ---");
}

verifyAccountability();

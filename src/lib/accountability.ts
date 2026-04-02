import { createClient } from "./supabase/client";

const supabase = createClient();

/**
 * Accountability Engine (Module 13)
 * Handles long-term progress monitoring, status updates, and escalation logic.
 */
export const AccountabilityEngine = {
    /**
     * Update the status of an action item and trigger relevant side-effects.
     */
    async updateTaskStatus(taskId: string, status: 'Pending' | 'In Progress' | 'Completed') {
        const updates: any = { status, updated_at: new Date().toISOString() };
        if (status === 'Completed') {
            updates.completion_at = new Date().toISOString();
        } else {
            updates.completion_at = null;
        }

        const { data, error } = await supabase
            .from('action_items')
            .update(updates)
            .eq('id', taskId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    /**
     * Scan for overdue tasks and generate notifications/alerts.
     * (FR-5.3) - Automated escalation logic.
     */
    async checkAndEscalateOverdueTasks() {
        const now = new Date().toISOString();

        // 1. Find Pending/In Progress tasks past their due date
        const { data: overdueTasks, error: fetchError } = await supabase
            .from('action_items')
            .select('*, meetings(title, host_id)')
            .lt('due_date', now)
            .not('status', 'eq', 'Completed');

        if (fetchError) {
            console.error("Scale error:", fetchError);
            return [];
        }

        if (!overdueTasks || overdueTasks.length === 0) return [];

        const notificationsToInsert = overdueTasks.flatMap((task: any) => [
            // Alert for the Owner
            {
                profile_id: task.owner_id,
                type: 'Alert',
                title: 'Task Overdue',
                content: `Task "${task.description}" from meeting "${task.meetings.title}" is overdue.`,
                link_url: `/meetflow/dashboard`
            },
            // Alert for the Host
            {
                profile_id: task.meetings.host_id,
                type: 'Alert',
                title: 'Escalation: Task Overdue',
                content: `An action item assigned to someone in "${task.meetings.title}" is overdue.`,
                link_url: `/meetflow/dashboard`
            }
        ]).filter((n: any) => !!n.profile_id); // Only if profile exists

        if (notificationsToInsert.length > 0) {
            const { error: notifyError } = await supabase
                .from('notifications')
                .insert(notificationsToInsert);

            if (notifyError) console.error("Notification dispatch error:", notifyError);
        }

        return overdueTasks;
    },

    /**
     * Bulk update multiple action items in a single transaction.
     * Useful for the "Command Center" dashboard (Module 14).
     */
    async bulkUpdateTasks(taskIds: string[], updates: any) {
        if (!taskIds.length) return [];

        const { data, error } = await supabase
            .from('action_items')
            .update({
                ...updates,
                updated_at: new Date().toISOString()
            })
            .in('id', taskIds)
            .select();

        if (error) throw error;
        return data;
    }
};

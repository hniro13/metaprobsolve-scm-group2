const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'];
const PRIORITIES = ['Low', 'Medium', 'High'];

function validateIssue({ title, status, priority }) {
  if (!String(title || '').trim()) {
    return { valid: false, reason: 'Issue title is required' };
  }
  if (status && !STATUSES.includes(status)) {
    return { valid: false, reason: 'Invalid status' };
  }
  if (priority && !PRIORITIES.includes(priority)) {
    return { valid: false, reason: 'Invalid priority' };
  }
  return { valid: true };
}

module.exports = { STATUSES, PRIORITIES, validateIssue };

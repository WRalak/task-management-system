const handleTaskEvent = (eventType, data) => {
  switch (eventType) {
    case 'task.created':
      console.log(`📧 Notification: New task created - "${data.title}" for user ${data.userId}`);
      break;
    case 'task.updated':
      console.log(`📧 Notification: Task updated - "${data.title}" status: ${data.status} for user ${data.userId}`);
      break;
    case 'task.deleted':
      console.log(`📧 Notification: Task deleted for user ${data.userId}`);
      break;
    default:
      console.log(`Unknown event type: ${eventType}`);
  }
};

module.exports = { handleTaskEvent };
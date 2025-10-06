const mongoose = require('mongoose');

const pomodoroSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  },
  duration: {
    type: Number,
    required: true,
    default: 25
  },
  type: {
    type: String,
    enum: ['pomodoro', 'short_break', 'long_break'],
    default: 'pomodoro'
  },
  completedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient queries
pomodoroSessionSchema.index({ userId: 1, completedAt: -1 });

module.exports = mongoose.model('PomodoroSession', pomodoroSessionSchema);

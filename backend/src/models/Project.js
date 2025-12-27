// const mongoose = require('mongoose');

// const projectSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   name: {
//     type: String,
//     required: [true, 'Project name is required'],
//     trim: true
//   },
//   description: {
//     type: String,
//     trim: true,
//     default: ''
//   },
//   video_url: {
//     type: String,
//     default: null
//   },
//   video_filename: {
//     type: String,
//     default: null
//   },
//   transcript: {
//     type: String,
//     default: null
//   },
//   summary: {
//     type: String,
//     default: null
//   },
//   steps: {
//     type: [String],
//     default: []
//   },
//   status: {
//     type: String,
//     enum: ['pending', 'processing', 'completed', 'failed'],
//     default: 'pending'
//   },
//   created_at: {
//     type: Date,
//     default: Date.now
//   },
//   updated_at: {
//     type: Date,
//     default: Date.now
//   }
// });

// // Update timestamp on save
// projectSchema.pre('save', function(next) {
//   this.updated_at = Date.now();
//   next();
// });

// module.exports = mongoose.model('Project', projectSchema);






const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  video_url: {
    type: String,
    default: null
  },
  video_filename: {
    type: String,
    default: null
  },
  transcript: {
    type: String,
    default: null
  },
  summary: {
    type: String,
    default: null
  },
  steps: {
    type: [String],
    default: []
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on save - FIXED (no next parameter!)
projectSchema.pre('save', function() {
  this.updated_at = Date.now();
});

module.exports = mongoose.model('Project', projectSchema);
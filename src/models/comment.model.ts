import { Schema, model, Types } from 'mongoose';

const postSchema = new Schema({
  title: { 
    type: String, 
    required: true, 
    trim: true 
  },
  content: { 
    type: String, 
    required: true 
  },
  author: { 
    // This creates a reference to the User model
    type: Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  isPublic: { 
    type: Boolean, 
    default: true 
  },
}, {
  timestamps: true
});

export const Post = model('Post', postSchema);
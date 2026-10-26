import mongoose from 'express';
// Note: using mongoose
import mongoosePkg from 'mongoose';
const { Schema, model } = mongoosePkg;

const projectSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    tagline: {
      type: String,
      required: [true, 'Short tagline is required'],
      trim: true,
      maxlength: [200, 'Tagline cannot exceed 200 characters']
    },
    description: {
      type: String,
      required: [true, 'Project description is required']
    },
    problemSolved: {
      type: String,
      required: [true, 'Problem description is required']
    },
    features: {
      type: [String],
      default: []
    },
    techStack: {
      type: [String],
      required: [true, 'At least one tech stack tag is required'],
      default: []
    },
    architecture: {
      type: String,
      default: ''
    },
    challenges: {
      type: String,
      default: ''
    },
    githubUrl: {
      type: String,
      trim: true,
      default: ''
    },
    liveDemoUrl: {
      type: String,
      trim: true,
      default: ''
    },
    imageUrl: {
      type: String,
      default: ''
    },
    category: {
      type: String,
      required: true,
      enum: ['Web Development', 'Machine Learning', 'Systems / Backend', 'Mobile', 'Academic', 'Other'],
      default: 'Web Development'
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

export const Project = mongoosePkg.models.Project || model('Project', projectSchema);
export default Project;

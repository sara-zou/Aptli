import mongoose from 'mongoose'
const { Schema, model, models } = mongoose

const JobSchema = new Schema({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  name: { type: String, required: true },
  description: { type: String },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [lng, lat]
  }
}, { timestamps: true })

JobSchema.index({ location: '2dsphere' })

export const Job = models.Job || model('Job', JobSchema)
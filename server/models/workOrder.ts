import mongoose from 'mongoose'
const { Schema, model, models } = mongoose

const WorkOrderSchema = new Schema({
  jobId: { type: Schema.Types.ObjectId, ref: 'Job' },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  name: { type: String, required: true },
  description: { type: String },
  assigned: { type: String },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [lng, lat]
  }
}, { timestamps: true })

WorkOrderSchema.index({ location: '2dsphere' })

export const WorkOrder = models.WorkOrder || model('WorkOrder', WorkOrderSchema)
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { Project } from '../server/models/Project'
import { Job } from '../server/models/Job'
import { WorkOrder } from '../server/models/WorkOrder'

async function seed() {
  const mongod = await MongoMemoryServer.create({ instance: { dbName: 'gis-demo' } })
  await mongoose.connect(mongod.getUri())

  await WorkOrder.deleteMany({})
  await Job.deleteMany({})
  await Project.deleteMany({})

  // --- Projects (no location field anymore — just name/owner/description) ---
  const projectA = await Project.create({
    name: 'Main Street Repaving',
    owner: 'City of Toronto',
    description: 'Full repaving of Main Street from 1st to 5th Ave'
  })

  const projectD = await Project.create({
    name: 'Elm Avenue Sidewalk Repair',
    owner: 'City of Toronto',
    description: 'Sidewalk crack repair near school zone'
  })

  // --- Jobs, each carrying its own location now ---
  const jobA = await Job.create({
    projectId: projectA._id,
    name: 'Trench Excavation',
    description: 'Excavate trench for base layer',
    location: { type: 'Point', coordinates: [-79.3832, 43.6532] }
  })

  // Exact duplicate of jobA (same project, same name/desc, same coordinates)
  const jobB = await Job.create({
    projectId: projectA._id,
    name: 'Trench Excavation',
    description: 'Excavate trench for base layer',
    location: { type: 'Point', coordinates: [-79.3832, 43.6532] }
  })

  // Near-duplicate: reworded, coordinates a few meters off
  const jobC = await Job.create({
    projectId: projectA._id,
    name: 'Trench Excavation Work',
    description: 'Excavating trench for the base layer',
    location: { type: 'Point', coordinates: [-79.3830, 43.6534] }
  })

  // Control case: distinct job, should NOT be flagged
  const jobD = await Job.create({
    projectId: projectD._id,
    name: 'Crack Sealing',
    description: 'Seal existing cracks before resurfacing',
    location: { type: 'Point', coordinates: [-79.4163, 43.7001] }
  })

  // --- Work orders, each carrying jobId/projectId + their own location ---
  const workOrderA = await WorkOrder.create({
    jobId: jobA._id,
    projectId: projectA._id,
    description: 'Bring excavator and crew to site',
    assigned: 'Crew 4',
    location: { type: 'Point', coordinates: [-79.3832, 43.6532] }
  })

  // Exact duplicate of workOrderA
  const workOrderB = await WorkOrder.create({
    jobId: jobA._id,
    projectId: projectA._id,
    description: 'Bring excavator and crew to site',
    assigned: 'Crew 4',
    location: { type: 'Point', coordinates: [-79.3832, 43.6532] }
  })

  console.log('Seed complete.')
  console.log('URI for this run:', mongod.getUri())
  console.log({
    projectA: projectA._id, projectD: projectD._id,
    jobA: jobA._id, jobB: jobB._id, jobC: jobC._id, jobD: jobD._id,
    workOrderA: workOrderA._id, workOrderB: workOrderB._id
  })

  await mongoose.disconnect()
  await mongod.stop()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
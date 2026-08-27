<script setup>
// --- Projects ---
const { data: projects, refresh: refreshProjects } = await useFetch('/api/projects')
const projectForm = reactive({ name: '', owner: '', description: '' })
const projectDuplicates = ref(null)

async function createProject(skipCheck = false) {
  if (!skipCheck) {
    const result = await $fetch('/api/projects/check-duplicates', {
      method: 'POST',
      body: { name: projectForm.name, description: projectForm.description }
    })
    if (result.exactMatches.length > 0 || result.possibleMatches.length > 0) {
      projectDuplicates.value = result
      return
    }
  }

  projectDuplicates.value = null
  await $fetch('/api/projects', { method: 'POST', body: { ...projectForm } })
  projectForm.name = ''
  projectForm.owner = ''
  projectForm.description = ''
  await refreshProjects()
  await refreshJobs()
}

async function deleteProject(id) {
  await $fetch(`/api/projects/${id}`, { method: 'DELETE' })
  await refreshProjects()
}

// --- Jobs ---
const { data: jobs, refresh: refreshJobs } = await useFetch('/api/jobs')
const jobForm = reactive({ projectId: '', name: '', description: '', lat: 43.6532, lng: -79.3832 })
const jobDuplicates = ref(null)

async function createJob(skipCheck = false) {
  if (!skipCheck) {
    const result = await $fetch('/api/jobs/check-duplicates', {
      method: 'POST', // try GET with a slug
      body: { name: jobForm.name, description: jobForm.description, lat: jobForm.lat, lng: jobForm.lng }
    })
    if (result.exactMatches.length > 0 || result.possibleMatches.length > 0) {
      jobDuplicates.value = result
      return
    }
  }

  jobDuplicates.value = null
  const body = {
    name: jobForm.name,
    description: jobForm.description,
    location: { type: 'Point', coordinates: [jobForm.lng, jobForm.lat] }
  }
  if (jobForm.projectId) body.projectId = jobForm.projectId

  await $fetch('/api/jobs', { method: 'POST', body })
  jobForm.name = ''
  jobForm.description = ''
  jobForm.projectId = ''
  await refreshJobs()
  await refreshWorkOrders()
}

async function deleteJob(id) {
  await $fetch(`/api/jobs/${id}`, { method: 'DELETE' })
  await refreshJobs()
}

// --- Work Orders ---
const { data: workOrders, refresh: refreshWorkOrders } = await useFetch('/api/work-orders')
const woForm = reactive({ jobId: '', projectId: '', name: '', description: '', assigned: '', lat: 43.6532, lng: -79.3832 })
const woDuplicates = ref(null)

async function createWorkOrder(skipCheck = false) {
  if (!skipCheck) {
    const result = await $fetch('/api/work-orders/check-duplicates', {
      method: 'POST',
      body: { name: woForm.name, description: woForm.description, lat: woForm.lat, lng: woForm.lng }
    })
    if (result.exactMatches.length > 0 || result.possibleMatches.length > 0) {
      woDuplicates.value = result
      return
    }
  }

  woDuplicates.value = null
  const body = {
    name: woForm.name,
    description: woForm.description,
    assigned: woForm.assigned,
    location: { type: 'Point', coordinates: [woForm.lng, woForm.lat] }
  }
  if (woForm.jobId) body.jobId = woForm.jobId
  if (woForm.projectId) body.projectId = woForm.projectId

  await $fetch('/api/work-orders', { method: 'POST', body })
  woForm.name = ''
  woForm.description = ''
  woForm.assigned = ''
  woForm.jobId = ''
  woForm.projectId = ''
  await refreshWorkOrders()
}

async function deleteWorkOrder(id) {
  await $fetch(`/api/work-orders/${id}`, { method: 'DELETE' })
  await refreshWorkOrders()
}

watch(() => woForm.jobId, (jobId) => {
  if (!jobId) {
    woForm.projectId = ''
    return
  }
  const job = jobs.value?.find(j => j._id === jobId)
  if (job) woForm.projectId = job.projectId
})
</script>

<template>
  <div style="max-width: 900px; margin: 0 auto; padding: 2rem;">
    <h1>CRUD Demo — Projects / Jobs / Work Orders</h1>

    <!-- PROJECTS -->
    <section style="margin-bottom: 2rem;">
      <h2>Projects</h2>
      <form @submit.prevent="createProject(false)" style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
        <input v-model="projectForm.name" placeholder="Name" required />
        <input v-model="projectForm.owner" placeholder="Owner" required />
        <input v-model="projectForm.description" placeholder="Description" />
        <button type="submit">Create Project</button>
      </form>

      <div v-if="projectDuplicates" style="background: #fff3cd; border: 1px solid #ffc107; padding: 0.75rem; margin-bottom: 1rem;">
        <p>⚠️ A similar project may already exist:</p>
        <ul>
          <li v-for="m in projectDuplicates.exactMatches" :key="m._id">{{ m.name }} (exact match)</li>
          <li v-for="m in projectDuplicates.possibleMatches" :key="m.doc._id">{{ m.doc.name }} (similar)</li>
        </ul>
        <button @click="createProject(true)">Create anyway</button>
        <button @click="projectDuplicates = null">Cancel</button>
      </div>

      <ul>
        <li v-for="p in projects" :key="p._id">
          <strong>{{ p.name }}</strong> — {{ p.owner }}
          <span v-if="p.description"> ({{ p.description }})</span>
          <button @click="deleteProject(p._id)">Delete</button>
        </li>
      </ul>
    </section>

    <!-- JOBS -->
    <section style="margin-bottom: 2rem;">
      <h2>Jobs</h2>
      <form @submit.prevent="createJob(false)" style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
        <select v-model="jobForm.projectId">
          <option disabled value="">Select project</option>
          <option value="">Unassigned</option>
          <option v-for="p in projects" :key="p._id" :value="p._id">{{ p.name }}</option>
        </select>
        <input v-model="jobForm.name" placeholder="Job name" required />
        <input v-model="jobForm.description" placeholder="Description" />
        <input v-model.number="jobForm.lat" placeholder="Latitude" type="number" step="any" />
        <input v-model.number="jobForm.lng" placeholder="Longitude" type="number" step="any" />
        <button type="submit">Create Job</button>
      </form>

      <div v-if="jobDuplicates" style="background: #fff3cd; border: 1px solid #ffc107; padding: 0.75rem; margin-bottom: 1rem;">
        <p>⚠️ A similar job may already exist nearby:</p>
        <ul>
          <li v-for="m in jobDuplicates.exactMatches" :key="m._id">{{ m.name }} (exact match)</li>
          <li v-for="m in jobDuplicates.possibleMatches" :key="m.doc._id">{{ m.doc.name }} (similar, {{ m.distance?.toFixed(0) }}m away)</li>
        </ul>
        <button @click="createJob(true)">Create anyway</button>
        <button @click="jobDuplicates = null">Cancel</button>
      </div>

      <ul>
        <li v-for="j in jobs" :key="j._id">
          <strong>{{ j.name }}</strong>
          <span v-if="j.description"> — {{ j.description }}</span>
          <button @click="deleteJob(j._id)">Delete</button>
        </li>
      </ul>
    </section>

    <!-- WORK ORDERS -->
    <section>
      <h2>Work Orders</h2>
      <form @submit.prevent="createWorkOrder(false)" style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
        <select v-model="woForm.jobId">
          <option disabled value="">Select job</option>
          <option value="">Unassigned</option>
          <option v-for="j in jobs" :key="j._id" :value="j._id">{{ j.name }}</option>
        </select>
        <input v-model="woForm.name" placeholder="Work Order Name" />
        <input v-model="woForm.description" placeholder="Description" />
        <input v-model="woForm.assigned" placeholder="Assigned" />
        <input v-model.number="woForm.lat" placeholder="Latitude" type="number" step="any" />
        <input v-model.number="woForm.lng" placeholder="Longitude" type="number" step="any" />
        <button type="submit">Create Work Order</button>
      </form>

      <div v-if="woDuplicates" style="background: #fff3cd; border: 1px solid #ffc107; padding: 0.75rem; margin-bottom: 1rem;">
        <p>⚠️ A similar work order may already exist nearby:</p>
        <ul>
          <li v-for="m in woDuplicates.exactMatches" :key="m._id">{{ m.name }} (exact match)</li>
          <li v-for="m in woDuplicates.possibleMatches" :key="m.doc._id">{{ m.doc.name }} (similar, {{ m.distance?.toFixed(0) }}m away)</li>
        </ul>
        <button @click="createWorkOrder(true)">Create anyway</button>
        <button @click="woDuplicates = null">Cancel</button>
      </div>

      <ul>
        <li v-for="w in workOrders" :key="w._id">
          {{ w.name }} — {{ w.assigned }}
          <button @click="deleteWorkOrder(w._id)">Delete</button>
        </li>
      </ul>
    </section>
  </div>
</template>
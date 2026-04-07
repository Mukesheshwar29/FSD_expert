import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/promanage'

app.use(cors())
app.use(express.json())

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    client: { type: String, required: true, trim: true },
    status: { type: String, enum: ['Active', 'On Hold', 'Completed'], default: 'Active' },
    updatedAt: { type: String, required: true },
  },
  { versionKey: false },
)

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    due: { type: String, default: '' },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    status: { type: String, enum: ['Todo', 'In Progress', 'Done'], default: 'Todo' },
    assignee: { type: String, default: 'Unassigned' },
  },
  { versionKey: false },
)

const invoiceSchema = new mongoose.Schema(
  {
    client: { type: String, required: true },
    project: { type: String, required: true },
    date: { type: String, required: true },
    status: { type: String, enum: ['Paid', 'Pending', 'Overdue'], required: true },
    amount: { type: String, required: true },
  },
  { versionKey: false },
)

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    workload: { type: Number, required: true, min: 0, max: 100 },
    availability: { type: String, enum: ['Available', 'Busy', 'On Leave'], required: true },
  },
  { versionKey: false },
)

const activitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    meta: { type: String, required: true },
    time: { type: String, required: true },
  },
  { versionKey: false },
)

const threadSchema = new mongoose.Schema(
  {
    sender: { type: String, required: true },
    subject: { type: String, required: true },
    preview: { type: String, required: true },
    unread: { type: Number, default: 0 },
    messages: [
      {
        from: { type: String, required: true },
        body: { type: String, required: true },
        time: { type: String, required: true },
      },
    ],
  },
  { versionKey: false },
)

const Project = mongoose.model('Project', projectSchema)
const Task = mongoose.model('Task', taskSchema)
const Invoice = mongoose.model('Invoice', invoiceSchema)
const TeamMember = mongoose.model('TeamMember', teamMemberSchema)
const Activity = mongoose.model('Activity', activitySchema)
const Thread = mongoose.model('Thread', threadSchema)

const seedData = async () => {
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      { name: 'Mobile Banking App', client: 'FinCore', status: 'Active', updatedAt: '2026-04-06' },
      { name: 'Warehouse Automation', client: 'LogiSphere', status: 'On Hold', updatedAt: '2026-04-04' },
      { name: 'SaaS Billing Revamp', client: 'Payloop', status: 'Active', updatedAt: '2026-04-03' },
      { name: 'Customer Portal V2', client: 'Nexa', status: 'Completed', updatedAt: '2026-03-29' },
    ])
  }

  if ((await Task.countDocuments()) === 0) {
    await Task.insertMany([
      { title: 'Finalize sprint backlog', due: '2026-04-08', priority: 'High', status: 'In Progress', assignee: 'Aria' },
      { title: 'QA regression for release 2.4', due: '2026-04-09', priority: 'Medium', status: 'Todo', assignee: 'Sam' },
      { title: 'Vendor API contract review', due: '2026-04-10', priority: 'Low', status: 'Done', assignee: 'Mina' },
      { title: 'Create onboarding walkthrough', due: '2026-04-11', priority: 'High', status: 'Todo', assignee: 'Leo' },
    ])
  }

  if ((await Invoice.countDocuments()) === 0) {
    await Invoice.insertMany([
      { client: 'FinCore', project: 'Mobile Banking App', date: '2026-04-01', status: 'Paid', amount: '$24,200' },
      { client: 'Nexa', project: 'Customer Portal V2', date: '2026-04-03', status: 'Pending', amount: '$9,850' },
      { client: 'LogiSphere', project: 'Warehouse Automation', date: '2026-03-30', status: 'Overdue', amount: '$13,400' },
    ])
  }

  if ((await TeamMember.countDocuments()) === 0) {
    await TeamMember.insertMany([
      { name: 'Aria Kim', role: 'Program Manager', workload: 78, availability: 'Busy' },
      { name: 'Samuel Lee', role: 'Tech Lead', workload: 66, availability: 'Available' },
      { name: 'Mina Patel', role: 'QA Engineer', workload: 52, availability: 'Available' },
      { name: 'Leo Adams', role: 'UI Engineer', workload: 89, availability: 'Busy' },
    ])
  }

  if ((await Activity.countDocuments()) === 0) {
    await Activity.insertMany([
      { title: 'Release 2.4 deployed', meta: 'Mobile Banking App', time: '1h ago' },
      { title: 'Scope changed for Milestone 3', meta: 'Warehouse Automation', time: '3h ago' },
      { title: 'New high-priority task created', meta: 'SaaS Billing Revamp', time: '5h ago' },
      { title: 'Client approval received', meta: 'Customer Portal V2', time: 'Yesterday' },
    ])
  }

  if ((await Thread.countDocuments()) === 0) {
    await Thread.insertMany([
      {
        sender: 'FinCore Team',
        subject: 'Sprint demo feedback',
        preview: 'Great progress. Need timeline for payment flow updates.',
        unread: 2,
        messages: [
          { from: 'FinCore Team', body: 'Great sprint demo. Can you share ETA for payment flow updates?', time: '09:42' },
          { from: 'Aria Kim', body: 'Absolutely, we will send the revised timeline by EOD.', time: '09:55' },
        ],
      },
      {
        sender: 'Nexa Operations',
        subject: 'Invoice clarifications',
        preview: 'Please verify line items for March.',
        unread: 0,
        messages: [
          { from: 'Nexa Operations', body: 'Please verify line items for March before we release payment.', time: 'Yesterday' },
          { from: 'Finance Desk', body: 'Confirmed. Updated sheet is attached in portal docs.', time: 'Yesterday' },
        ],
      },
    ])
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/dashboard', async (_req, res) => {
  try {
    const [projects, tasks, invoices, teamMembers, activities, threads] = await Promise.all([
      Project.find().lean(),
      Task.find().lean(),
      Invoice.find().lean(),
      TeamMember.find().lean(),
      Activity.find().lean(),
      Thread.find().lean(),
    ])

    res.json({ projects, tasks, invoices, teamMembers, activities, threads })
  } catch (error) {
    res.status(500).json({ message: 'Failed to load dashboard data.' })
  }
})

app.post('/api/projects', async (req, res) => {
  try {
    const { name, client, status } = req.body
    if (!name || !client) {
      res.status(400).json({ message: 'name and client are required.' })
      return
    }
    const updatedAt = new Date().toISOString().slice(0, 10)
    const project = await Project.create({ name, client, status, updatedAt })
    res.status(201).json(project)
  } catch (error) {
    res.status(500).json({ message: 'Failed to create project.' })
  }
})

app.post('/api/tasks', async (req, res) => {
  try {
    const { title, due, priority, status, assignee } = req.body
    if (!title) {
      res.status(400).json({ message: 'title is required.' })
      return
    }
    const task = await Task.create({ title, due: due ?? '', priority, status, assignee: assignee || 'Unassigned' })
    res.status(201).json(task)
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task.' })
  }
})

app.patch('/api/tasks/:id/toggle', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
    if (!task) {
      res.status(404).json({ message: 'Task not found.' })
      return
    }
    task.status = task.status === 'Done' ? 'Todo' : 'Done'
    await task.save()
    res.json(task)
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task.' })
  }
})

const startServer = async () => {
  await mongoose.connect(MONGO_URI)
  await seedData()
  app.listen(PORT, () => {
    console.log(`API server running on http://localhost:${PORT}`)
  })
}

startServer().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})

import { useEffect, useMemo, useState } from 'react'
import type { ComponentType } from 'react'
import {
  AlertTriangle,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  FolderKanban,
  Gauge,
  LayoutDashboard,
  ListTodo,
  LogOut,
  MessageSquare,
  MessageSquareReply,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  UsersRound,
  X,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './App.css'

function App() {
  type NavKey = 'overview' | 'projects' | 'tasks' | 'teams' | 'messages' | 'settings'
  type ProjectStatus = 'Active' | 'On Hold' | 'Completed'
  type Priority = 'Low' | 'Medium' | 'High'
  type TaskStatus = 'Todo' | 'In Progress' | 'Done'

  type Project = {
    id: string
    _id?: string
    name: string
    client: string
    status: ProjectStatus
    updatedAt: string
  }

  type Task = {
    id: string
    _id?: string
    title: string
    due?: string
    priority: Priority
    status: TaskStatus
    assignee: string
  }

  type Invoice = {
    id: string
    _id?: string
    client: string
    project: string
    date: string
    status: 'Paid' | 'Pending' | 'Overdue'
    amount: string
  }

  type TeamMember = {
    id: string
    _id?: string
    name: string
    role: string
    workload: number
    availability: 'Available' | 'Busy' | 'On Leave'
  }

  type Activity = {
    id: string
    _id?: string
    title: string
    meta: string
    time: string
  }

  type Thread = {
    id: string
    _id?: string
    sender: string
    subject: string
    preview: string
    unread: number
    messages: { from: string; body: string; time: string }[]
  }

  const initialProjects: Project[] = [
    { id: 'p1', name: 'Mobile Banking App', client: 'FinCore', status: 'Active', updatedAt: '2026-04-06' },
    { id: 'p2', name: 'Warehouse Automation', client: 'LogiSphere', status: 'On Hold', updatedAt: '2026-04-04' },
    { id: 'p3', name: 'SaaS Billing Revamp', client: 'Payloop', status: 'Active', updatedAt: '2026-04-03' },
    { id: 'p4', name: 'Customer Portal V2', client: 'Nexa', status: 'Completed', updatedAt: '2026-03-29' },
  ]

  const initialTasks: Task[] = [
    { id: 't1', title: 'Finalize sprint backlog', due: '2026-04-08', priority: 'High', status: 'In Progress', assignee: 'Aria' },
    { id: 't2', title: 'QA regression for release 2.4', due: '2026-04-09', priority: 'Medium', status: 'Todo', assignee: 'Sam' },
    { id: 't3', title: 'Vendor API contract review', due: '2026-04-10', priority: 'Low', status: 'Done', assignee: 'Mina' },
    { id: 't4', title: 'Create onboarding walkthrough', due: '2026-04-11', priority: 'High', status: 'Todo', assignee: 'Leo' },
  ]

  const initialInvoices: Invoice[] = [
    { id: 'i1', client: 'FinCore', project: 'Mobile Banking App', date: '2026-04-01', status: 'Paid', amount: '$24,200' },
    { id: 'i2', client: 'Nexa', project: 'Customer Portal V2', date: '2026-04-03', status: 'Pending', amount: '$9,850' },
    { id: 'i3', client: 'LogiSphere', project: 'Warehouse Automation', date: '2026-03-30', status: 'Overdue', amount: '$13,400' },
  ]

  const initialTeamMembers: TeamMember[] = [
    { id: 'm1', name: 'Aria Kim', role: 'Program Manager', workload: 78, availability: 'Busy' },
    { id: 'm2', name: 'Samuel Lee', role: 'Tech Lead', workload: 66, availability: 'Available' },
    { id: 'm3', name: 'Mina Patel', role: 'QA Engineer', workload: 52, availability: 'Available' },
    { id: 'm4', name: 'Leo Adams', role: 'UI Engineer', workload: 89, availability: 'Busy' },
  ]

  const initialActivities: Activity[] = [
    { id: 'a1', title: 'Release 2.4 deployed', meta: 'Mobile Banking App', time: '1h ago' },
    { id: 'a2', title: 'Scope changed for Milestone 3', meta: 'Warehouse Automation', time: '3h ago' },
    { id: 'a3', title: 'New high-priority task created', meta: 'SaaS Billing Revamp', time: '5h ago' },
    { id: 'a4', title: 'Client approval received', meta: 'Customer Portal V2', time: 'Yesterday' },
  ]

  const initialThreads: Thread[] = [
    {
      id: 'th1',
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
      id: 'th2',
      sender: 'Nexa Operations',
      subject: 'Invoice clarifications',
      preview: 'Please verify line items for March.',
      unread: 0,
      messages: [
        { from: 'Nexa Operations', body: 'Please verify line items for March before we release payment.', time: 'Yesterday' },
        { from: 'Finance Desk', body: 'Confirmed. Updated sheet is attached in portal docs.', time: 'Yesterday' },
      ],
    },
  ]

  const [active, setActive] = useState<NavKey>('overview')

  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers)
  const [activities, setActivities] = useState<Activity[]>(initialActivities)
  const [threads, setThreads] = useState<Thread[]>(initialThreads)
  const [selectedThreadId, setSelectedThreadId] = useState<string>(initialThreads[0]?.id ?? '')
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const [projectForm, setProjectForm] = useState<{ name: string; client: string; status: ProjectStatus }>({
    name: '',
    client: '',
    status: 'Active',
  })

  const [taskForm, setTaskForm] = useState<{ title: string; due: string; priority: Priority; status: TaskStatus; assignee: string }>({
    title: '',
    due: '',
    priority: 'Medium',
    status: 'Todo',
    assignee: '',
  })

  const [projectFilter, setProjectFilter] = useState<ProjectStatus | 'All'>('All')
  const [taskFilter, setTaskFilter] = useState<TaskStatus | 'All'>('All')
  const [taskSearch, setTaskSearch] = useState('')

  const metrics = useMemo(() => {
    const activeProjects = projects.filter((p) => p.status === 'Active').length
    const openTasks = tasks.filter((t) => t.status !== 'Done').length
    const doneTasks = tasks.filter((t) => t.status === 'Done').length
    const completion = tasks.length ? Math.round((doneTasks / tasks.length) * 100) : 0
    return { activeProjects, openTasks, completion }
  }, [projects, tasks])

  const taskStatusStats = useMemo(() => {
    const todo = tasks.filter((t) => t.status === 'Todo').length
    const progress = tasks.filter((t) => t.status === 'In Progress').length
    const done = tasks.filter((t) => t.status === 'Done').length
    const total = tasks.length || 1
    return [
      { label: 'Todo', count: todo, percent: Math.round((todo / total) * 100), colorClass: 'todo' },
      { label: 'In Progress', count: progress, percent: Math.round((progress / total) * 100), colorClass: 'progress' },
      { label: 'Done', count: done, percent: Math.round((done / total) * 100), colorClass: 'done' },
    ]
  }, [tasks])

  const sprintVelocity = [
    { week: 'W1', points: 62 },
    { week: 'W2', points: 74 },
    { week: 'W3', points: 69 },
    { week: 'W4', points: 81 },
    { week: 'W5', points: 88 },
    { week: 'W6', points: 92 },
    { week: 'W7', points: 86 },
  ]

  const revenueTrend = [
    { day: 'Mon', revenue: 18.2 },
    { day: 'Tue', revenue: 22.4 },
    { day: 'Wed', revenue: 19.7 },
    { day: 'Thu', revenue: 26.1 },
    { day: 'Fri', revenue: 24.6 },
    { day: 'Sat', revenue: 15.9 },
    { day: 'Sun', revenue: 17.3 },
  ]

  const utilizationByRole = [
    { role: 'PM', value: 78 },
    { role: 'Eng', value: 84 },
    { role: 'QA', value: 61 },
    { role: 'Design', value: 72 },
  ]

  const taskStatusPie = useMemo(() => {
    const total = tasks.length || 1
    const data = [
      { name: 'Todo', value: tasks.filter((t) => t.status === 'Todo').length },
      { name: 'In Progress', value: tasks.filter((t) => t.status === 'In Progress').length },
      { name: 'Done', value: tasks.filter((t) => t.status === 'Done').length },
    ]
    return data.map((d) => ({ ...d, percent: Math.round((d.value / total) * 100) }))
  }, [tasks])

  const nowLocalDate = () => {
    const d = new Date()
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
  }

  const withId = <T extends { id?: string; _id?: string }>(item: T): T & { id: string } => ({
    ...item,
    id: item.id ?? item._id ?? '',
  })

  useEffect(() => {
    const loadDashboard = async () => {
      setIsLoading(true)
      setApiError('')
      try {
        const response = await fetch('/api/dashboard')
        if (!response.ok) throw new Error('Failed to load dashboard data')
        const data = await response.json()
        setProjects((data.projects ?? []).map((item: Project) => withId(item)))
        setTasks((data.tasks ?? []).map((item: Task) => withId(item)))
        setInvoices((data.invoices ?? []).map((item: Invoice) => withId(item)))
        setTeamMembers((data.teamMembers ?? []).map((item: TeamMember) => withId(item)))
        setActivities((data.activities ?? []).map((item: Activity) => withId(item)))
        const loadedThreads = (data.threads ?? []).map((item: Thread) => withId(item))
        setThreads(loadedThreads)
        if (loadedThreads.length > 0) {
          setSelectedThreadId(loadedThreads[0].id)
        }
      } catch {
        setApiError('Backend unavailable. Showing local mock data.')
      } finally {
        setIsLoading(false)
      }
    }

    void loadDashboard()
  }, [])

  const addProject = async () => {
    const name = projectForm.name.trim()
    const client = projectForm.client.trim()
    if (!name || !client) return
    const payload = { name, client, status: projectForm.status, updatedAt: nowLocalDate() }
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('Failed to create project')
      const created = (await response.json()) as Project
      setProjects((prev) => [...prev, withId(created)])
    } catch {
      const id = Math.random().toString(36).slice(2)
      setProjects((prev) => [...prev, { id, ...payload }])
    }
    setProjectForm({ name: '', client: '', status: 'Active' })
  }

  const addTask = async () => {
    const title = taskForm.title.trim()
    if (!title) return
    const payload = {
      title,
      due: taskForm.due.trim() ? taskForm.due : '',
      priority: taskForm.priority,
      status: taskForm.status,
      assignee: taskForm.assignee.trim() || 'Unassigned',
    }
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('Failed to create task')
      const created = (await response.json()) as Task
      setTasks((prev) => [...prev, withId(created)])
    } catch {
      const id = Math.random().toString(36).slice(2)
      setTasks((prev) => [...prev, { id, ...payload }])
    }
    setTaskForm({ title: '', due: '', priority: 'Medium', status: 'Todo', assignee: '' })
  }

  const markTaskDone = async (id: string) => {
    try {
      const response = await fetch(`/api/tasks/${id}/toggle`, { method: 'PATCH' })
      if (!response.ok) throw new Error('Failed to toggle task')
      const updated = withId((await response.json()) as Task)
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: t.status === 'Done' ? 'Todo' : 'Done' } : t)))
    }
  }

  const navMeta: Record<NavKey, { title: string; subtitle: string; Icon: ComponentType<{ size?: number }> }> = {
    overview: { title: 'Overview', subtitle: 'Your project pulse at a glance.', Icon: LayoutDashboard },
    projects: { title: 'Projects', subtitle: 'Plan, track, and manage delivery.', Icon: FolderKanban },
    tasks: { title: 'Tasks', subtitle: 'TODO queue and sprint execution.', Icon: ListTodo },
    teams: { title: 'Teams', subtitle: 'Members, capacity, and activity.', Icon: UsersRound },
    messages: { title: 'Messages', subtitle: 'Collaboration inbox and threads.', Icon: MessageSquare },
    settings: { title: 'Settings', subtitle: 'Controls, preferences, and integrations.', Icon: Settings },
  }

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return projects
    return projects.filter((p) => p.status === projectFilter)
  }, [projectFilter, projects])

  const filteredTasks = useMemo(() => {
    const q = taskSearch.trim().toLowerCase()
    let base = tasks
    if (taskFilter !== 'All') base = base.filter((t) => t.status === taskFilter)
    if (!q) return base
    return base.filter((t) => t.title.toLowerCase().includes(q))
  }, [taskSearch, taskFilter, tasks])

  const selectedThread = threads.find((t) => t.id === selectedThreadId) ?? initialThreads[0]

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-dot" />
          <span>ProManage</span>
        </div>

        <nav className="menu">
          {[
            { key: 'overview' as const, label: 'Overview', Icon: LayoutDashboard },
            { key: 'projects' as const, label: 'Projects', Icon: FolderKanban },
            { key: 'tasks' as const, label: 'Tasks', Icon: ListTodo },
            { key: 'teams' as const, label: 'Teams', Icon: UsersRound },
            { key: 'messages' as const, label: 'Messages', Icon: MessageSquare },
          ].map(({ key, label, Icon }) => (
            <a
              key={key}
              href="#"
              className={`menu-item ${active === key ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setActive(key)
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="menu bottom">
          <a
            className={`menu-item ${active === 'settings' ? 'active' : ''}`}
            href="#"
            onClick={(e) => {
              e.preventDefault()
              setActive('settings')
            }}
          >
            <Settings size={18} />
            <span>Settings</span>
          </a>
          <a className="menu-item" href="#">
            <LogOut size={18} />
            <span>Sign out</span>
          </a>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <h1>Project Management Admin Portal</h1>
            <p>
              <span className="muted">Module:</span> {navMeta[active].title} - {navMeta[active].subtitle}
            </p>
            <div className="chip-row">
              <span className="chip">
                <Gauge size={14} /> Health: Good
              </span>
              <span className="chip">
                <TrendingUp size={14} /> Delivery +8.4%
              </span>
              <span className="chip">
                <CircleDollarSign size={14} /> Revenue MTD: $47.4k
              </span>
            </div>
          </div>
          <div className="top-actions">
            <button className="icon-btn" aria-label="Search">
              <Search size={18} />
            </button>
            <button className="icon-btn" aria-label="Calendar">
              <CalendarDays size={18} />
            </button>
            <button className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <div className="profile">
              <div className="avatar">AK</div>
              <div>
                <strong>Aria Kim</strong>
                <span>Admin</span>
              </div>
            </div>
          </div>
        </header>

        {(isLoading || apiError) && (
          <section className="module-row">
            <article className="card api-banner">
              {isLoading ? 'Syncing data with backend...' : apiError}
            </article>
          </section>
        )}

        {active === 'overview' && (
          <>
            <section className="kpi-grid">
              <article className="card">
                <div className="card-head">
                  <span>Active Projects</span>
                  <BriefcaseBusiness size={18} />
                </div>
                <h2 className="kpi-number">{metrics.activeProjects}</h2>
                <p className="positive">+2 this month</p>
              </article>
              <article className="card">
                <div className="card-head">
                  <span>Open Tasks</span>
                  <ListTodo size={18} />
                </div>
                <h2 className="kpi-number">{metrics.openTasks}</h2>
                <p className="neutral">Across {projects.length} projects</p>
              </article>
              <article className="card">
                <div className="card-head">
                  <span>Team Utilization</span>
                  <UsersRound size={18} />
                </div>
                <h2 className="kpi-number">71%</h2>
                <p className="neutral">Balanced workload</p>
              </article>
              <article className="card">
                <div className="card-head">
                  <span>Monthly Revenue</span>
                  <BarChart3 size={18} />
                </div>
                <h2 className="kpi-number">$150.2k</h2>
                <p className="positive">+6.2% vs last month</p>
              </article>
            </section>

            <section className="analytics-grid">
              <article className="card chart-card">
                <div className="section-head">
                  <h3>Sprint Velocity</h3>
                  <span>Story points</span>
                </div>
                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sprintVelocity} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f8" />
                      <XAxis dataKey="week" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <Tooltip />
                      <Line type="monotone" dataKey="points" stroke="#3f63f5" strokeWidth={3} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </article>

              <article className="card chart-card">
                <div className="section-head">
                  <h3>Task Status</h3>
                  <span>Current sprint</span>
                </div>
                <div className="chart-split">
                  <div className="chart-split-main">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={taskStatusPie} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                          {taskStatusPie.map((entry) => (
                            <Cell
                              key={entry.name}
                              fill={
                                entry.name === 'Todo'
                                  ? '#ffbf47'
                                  : entry.name === 'In Progress'
                                    ? '#4e7dff'
                                    : '#2ea36b'
                              }
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="chart-split-side">
                    <div className="status-stack">
                      {taskStatusStats.map((s) => (
                        <div key={s.label} className="status-row">
                          <div className="status-top">
                            <strong>{s.label}</strong>
                            <span>
                              {s.count} ({s.percent}%)
                            </span>
                          </div>
                          <div className="status-track">
                            <div className={`status-fill ${s.colorClass}`} style={{ width: `${s.percent}%` }} />
                          </div>
                        </div>
                      ))}
                      <div className="completion-card">
                        <CheckCircle2 size={16} />
                        <span>Completion rate: {metrics.completion}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </section>

            <section className="bottom-grid">
              <article className="card">
                <div className="section-head">
                  <h3>Upcoming Tasks</h3>
                  <span>Next 7 days</span>
                </div>
                <ul className="task-list" aria-label="Task list">
                  {tasks.slice(0, 4).map((task) => (
                    <li key={task.id}>
                      <input
                        type="checkbox"
                        checked={task.status === 'Done'}
                        onChange={() => markTaskDone(task.id)}
                        aria-label={`Mark ${task.title} as done`}
                      />
                      <div>
                        <strong>{task.title}</strong>
                        <p>
                          <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                          <span className="pill-sep">|</span>
                          <span className="muted">{task.assignee}</span>
                          <span className="pill-sep">|</span>
                          <span className="muted">{task.due ? `Due ${task.due}` : 'No due date'}</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="card">
                <div className="section-head">
                  <h3>Recent Invoices</h3>
                  <span>Finance</span>
                </div>
                <div className="invoice-table">
                  <div className="invoice-row head">
                    <span>Client</span>
                    <span>Project</span>
                    <span>Date</span>
                    <span>Status</span>
                    <span>Amount</span>
                  </div>
                  {invoices.map((invoice) => (
                    <div key={invoice.id} className="invoice-row">
                      <span>{invoice.client}</span>
                      <span>{invoice.project}</span>
                      <span>{invoice.date}</span>
                      <span className={`status ${invoice.status.toLowerCase()}`}>{invoice.status}</span>
                      <span>{invoice.amount}</span>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="analytics-grid">
              <article className="card chart-card">
                <div className="section-head">
                  <h3>Revenue Trend</h3>
                  <span>MTD (k$)</span>
                </div>
                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                      <defs>
                        <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3f63f5" stopOpacity={0.25} />
                          <stop offset="100%" stopColor="#3f63f5" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f8" />
                      <XAxis dataKey="day" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <Tooltip />
                      <Area type="monotone" dataKey="revenue" stroke="#3f63f5" strokeWidth={3} fill="url(#revFill)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </article>

              <article className="card chart-card">
                <div className="section-head">
                  <h3>Utilization by Role</h3>
                  <span>This week</span>
                </div>
                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={utilizationByRole} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f8" />
                      <XAxis dataKey="role" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} domain={[0, 100]} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#4e7dff" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </article>
            </section>

            <section className="module-row">
              <article className="card quick-actions">
                <div className="section-head">
                  <h3>Quick Actions</h3>
                  <span>Fast navigation</span>
                </div>
                <div className="quick-actions-grid">
                  <button className="quick-btn" onClick={() => setActive('projects')}>
                    <FolderKanban size={16} /> Create or edit project
                  </button>
                  <button className="quick-btn" onClick={() => setActive('tasks')}>
                    <ListTodo size={16} /> Add sprint tasks
                  </button>
                  <button className="quick-btn" onClick={() => setActive('teams')}>
                    <UsersRound size={16} /> Review team load
                  </button>
                  <button className="quick-btn" onClick={() => setActive('messages')}>
                    <MessageSquareReply size={16} /> Open client threads
                  </button>
                </div>
              </article>
            </section>
          </>
        )}

        {active === 'projects' && (
          <>
            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>Project Directory</h3>
                  <span>Manage delivery</span>
                </div>

                <div className="controls-row">
                  <label className="field">
                    <span>Status Filter</span>
                    <select
                      className="select"
                      value={projectFilter}
                      onChange={(e) => setProjectFilter(e.target.value as ProjectStatus | 'All')}
                    >
                      <option value="All">All</option>
                      <option value="Active">Active</option>
                      <option value="On Hold">On Hold</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </label>
                </div>

                <div className="table-wrap">
                  <div className="table-head">
                    <div>Project</div>
                    <div>Client</div>
                    <div>Status</div>
                    <div>Updated</div>
                  </div>
                  {filteredProjects.length === 0 ? (
                    <div className="table-empty">
                      <AlertTriangle size={18} />
                      <div>
                        <strong>No projects found</strong>
                        <p className="empty-sub">Add your first project below.</p>
                      </div>
                    </div>
                  ) : (
                    filteredProjects.map((p) => (
                      <div key={p.id} className="table-row">
                        <div className="table-primary">{p.name}</div>
                        <div>{p.client}</div>
                        <div>
                          <span className={`badge ${p.status.toLowerCase().replace(' ', '-')}`}>{p.status}</span>
                        </div>
                        <div className="muted">{p.updatedAt}</div>
                      </div>
                    ))
                  )}
                </div>
              </article>
            </section>

            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>Create Project</h3>
                  <span>In-memory demo</span>
                </div>
                <div className="form-grid">
                  <label className="field">
                    <span>Project name</span>
                    <input
                      className="input"
                      value={projectForm.name}
                      onChange={(e) => setProjectForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g. Mobile MVP"
                    />
                  </label>
                  <label className="field">
                    <span>Client</span>
                    <input
                      className="input"
                      value={projectForm.client}
                      onChange={(e) => setProjectForm((p) => ({ ...p, client: e.target.value }))}
                      placeholder="e.g. Nova Group"
                    />
                  </label>
                  <label className="field">
                    <span>Status</span>
                    <select
                      className="select"
                      value={projectForm.status}
                      onChange={(e) => setProjectForm((p) => ({ ...p, status: e.target.value as ProjectStatus }))}
                    >
                      <option value="Active">Active</option>
                      <option value="On Hold">On Hold</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </label>
                  <div className="form-actions">
                    <button className="btn btn-primary" onClick={addProject} disabled={!projectForm.name.trim() || !projectForm.client.trim()}>
                      <Plus size={16} /> Add Project
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => setProjectForm({ name: '', client: '', status: 'Active' })}
                      disabled={!projectForm.name.trim() && !projectForm.client.trim()}
                    >
                      <X size={16} /> Clear
                    </button>
                  </div>
                </div>
              </article>
            </section>
          </>
        )}

        {active === 'tasks' && (
          <>
            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>TODO Queue</h3>
                  <span>Operational workload</span>
                </div>

                <div className="controls-row">
                  <label className="field">
                    <span>Status</span>
                    <select className="select" value={taskFilter} onChange={(e) => setTaskFilter(e.target.value as TaskStatus | 'All')}>
                      <option value="All">All</option>
                      <option value="Todo">Todo</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Done">Done</option>
                    </select>
                  </label>

                  <label className="field field-grow">
                    <span>Search</span>
                    <input
                      className="input"
                      value={taskSearch}
                      onChange={(e) => setTaskSearch(e.target.value)}
                      placeholder="Type task title..."
                    />
                  </label>
                </div>

                <div className="todo-list">
                  {filteredTasks.length === 0 ? (
                    <div className="empty-state">
                      <AlertTriangle size={18} />
                      <div>
                        <strong>Task queue is empty</strong>
                        <p className="empty-sub">Add tasks using the form below.</p>
                      </div>
                    </div>
                  ) : (
                    filteredTasks.map((t) => (
                      <div key={t.id} className="todo-row">
                        <div className="todo-check">
                          <input type="checkbox" checked={t.status === 'Done'} onChange={() => markTaskDone(t.id)} />
                        </div>
                        <div className="todo-main">
                          <div className="todo-title">{t.title}</div>
                          <div className="todo-meta">
                            <span className={`badge ${t.priority.toLowerCase()}`}>{t.priority}</span>
                            <span className="pill-sep">|</span>
                            <span className="badge subtle">{t.status}</span>
                            <span className="pill-sep">|</span>
                            <span className="muted">{t.due ? `Due ${t.due}` : 'No due date'}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </article>
            </section>

            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>Add Task</h3>
                  <span>Create TODO item</span>
                </div>
                <div className="form-grid">
                  <label className="field field-grow">
                    <span>Task title</span>
                    <input
                      className="input"
                      value={taskForm.title}
                      onChange={(e) => setTaskForm((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g. Review sprint metrics"
                    />
                  </label>
                  <label className="field">
                    <span>Assignee</span>
                    <input
                      className="input"
                      value={taskForm.assignee}
                      onChange={(e) => setTaskForm((p) => ({ ...p, assignee: e.target.value }))}
                      placeholder="e.g. Aria"
                    />
                  </label>
                  <label className="field">
                    <span>Priority</span>
                    <select className="select" value={taskForm.priority} onChange={(e) => setTaskForm((p) => ({ ...p, priority: e.target.value as Priority }))}>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Status</span>
                    <select className="select" value={taskForm.status} onChange={(e) => setTaskForm((p) => ({ ...p, status: e.target.value as TaskStatus }))}>
                      <option value="Todo">Todo</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Done">Done</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Due date</span>
                    <input
                      className="input"
                      type="date"
                      value={taskForm.due}
                      onChange={(e) => setTaskForm((p) => ({ ...p, due: e.target.value }))}
                    />
                  </label>
                  <div className="form-actions">
                    <button className="btn btn-primary" onClick={addTask} disabled={!taskForm.title.trim()}>
                      <Plus size={16} /> Add Task
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => setTaskForm({ title: '', due: '', priority: 'Medium', status: 'Todo', assignee: '' })}
                      disabled={!taskForm.title.trim() && !taskForm.due && !taskForm.assignee.trim()}
                    >
                      <X size={16} /> Clear
                    </button>
                  </div>
                </div>
              </article>
            </section>
          </>
        )}

        {active === 'teams' && (
          <>
            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>Team Members</h3>
                  <span>Capacity & roles</span>
                </div>
                <div className="table-wrap">
                  <div className="table-head">
                    <div>Member</div>
                    <div>Role</div>
                    <div>Workload</div>
                    <div>Availability</div>
                  </div>
                  {teamMembers.map((member) => (
                    <div key={member.id} className="table-row">
                      <div className="table-primary">{member.name}</div>
                      <div>{member.role}</div>
                      <div>
                        <div className="workload-track">
                          <div className="workload-fill" style={{ width: `${member.workload}%` }} />
                        </div>
                        <span className="muted">{member.workload}%</span>
                      </div>
                      <div>
                        <span className={`badge ${member.availability.toLowerCase().replace(' ', '-')}`}>{member.availability}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </section>
            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>Recent Activity</h3>
                  <span>Last 30 days</span>
                </div>
                <div className="activity-feed">
                  <div className="activity-list">
                    {activities.map((act) => (
                      <div key={act.id} className="activity-item">
                        <SlidersHorizontal size={16} />
                        <div>
                          <strong>{act.title}</strong>
                          <p className="empty-sub">
                            {act.meta} - {act.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </section>
          </>
        )}

        {active === 'messages' && (
          <>
            <section className="module-row">
              <article className="card split">
                <div className="split-left">
                  <div className="section-head">
                    <h3>Inbox</h3>
                    <span>{threads.length} threads</span>
                  </div>
                  <div className="thread-list">
                    {threads.map((thread) => (
                      <button
                        key={thread.id}
                        className={`thread-item ${selectedThreadId === thread.id ? 'active' : ''}`}
                        onClick={() => setSelectedThreadId(thread.id)}
                      >
                        <div className="thread-head">
                          <strong>{thread.sender}</strong>
                          {thread.unread > 0 && <span className="thread-unread">{thread.unread}</span>}
                        </div>
                        <p className="thread-subject">{thread.subject}</p>
                        <p className="thread-preview">{thread.preview}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="split-right">
                  <div className="section-head">
                    <h3>Conversation</h3>
                    <span>{selectedThread.subject}</span>
                  </div>
                  <div className="conversation-empty">
                    <div className="message-list">
                      {selectedThread.messages.map((m, index) => (
                        <div key={`${m.time}-${index}`} className="message-bubble">
                          <strong>{m.from}</strong>
                          <p>{m.body}</p>
                          <span>{m.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </section>
          </>
        )}

        {active === 'settings' && (
          <>
            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>System Preferences</h3>
                  <span>Admin controls</span>
                </div>
                <div className="settings-grid">
                  {[
                    { title: 'Auto-assign tasks', desc: 'Assign tasks to an owner when created.' },
                    { title: 'Require approvals', desc: 'Block deployments until reviewed.' },
                    { title: 'Notify on due dates', desc: 'Send alerts for tasks nearing deadlines.' },
                  ].map((s) => (
                    <div key={s.title} className="setting-row">
                      <div>
                        <div className="setting-title">{s.title}</div>
                        <div className="setting-desc">{s.desc}</div>
                      </div>
                      <label className="toggle">
                        <input type="checkbox" defaultChecked={false} />
                        <span className="toggle-track" aria-hidden="true" />
                      </label>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="module-row">
              <article className="card">
                <div className="section-head">
                  <h3>Integrations</h3>
                  <span>Connect services</span>
                </div>
                <div className="empty-state compact">
                  <ShieldCheck size={18} />
                  <div>
                    <strong>Integrations</strong>
                    <p className="empty-sub">Jira: Connected - Slack: Connected - GitHub: Pending</p>
                  </div>
                </div>
              </article>
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default App

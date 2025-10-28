// Mock data for the application

export const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Project Manager',
    avatar: 'https://i.pravatar.cc/150?img=1',
    status: 'online',
    department: 'Development'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'Senior Developer',
    avatar: 'https://i.pravatar.cc/150?img=2',
    status: 'online',
    department: 'Development'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    role: 'UI/UX Designer',
    avatar: 'https://i.pravatar.cc/150?img=3',
    status: 'away',
    department: 'Design'
  },
  {
    id: 4,
    name: 'Sarah Williams',
    email: 'sarah.williams@example.com',
    role: 'QA Engineer',
    avatar: 'https://i.pravatar.cc/150?img=4',
    status: 'offline',
    department: 'Quality Assurance'
  },
  {
    id: 5,
    name: 'David Brown',
    email: 'david.brown@example.com',
    role: 'DevOps Engineer',
    avatar: 'https://i.pravatar.cc/150?img=5',
    status: 'online',
    department: 'Operations'
  },
  {
    id: 6,
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    role: 'Product Owner',
    avatar: 'https://i.pravatar.cc/150?img=6',
    status: 'online',
    department: 'Product'
  }
];

export const projects = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'Building a modern e-commerce platform with React and Node.js',
    status: 'in-progress',
    progress: 65,
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    priority: 'high',
    team: [1, 2, 3, 5],
    tasksCount: 45,
    completedTasks: 29,
    budget: 150000,
    spent: 97500
  },
  {
    id: 2,
    name: 'Mobile App Development',
    description: 'Creating a cross-platform mobile application using React Native',
    status: 'in-progress',
    progress: 40,
    startDate: '2024-02-01',
    endDate: '2024-08-15',
    priority: 'high',
    team: [2, 3, 4],
    tasksCount: 38,
    completedTasks: 15,
    budget: 120000,
    spent: 48000
  },
  {
    id: 3,
    name: 'Dashboard Analytics',
    description: 'Developing an analytics dashboard for business intelligence',
    status: 'completed',
    progress: 100,
    startDate: '2023-10-01',
    endDate: '2024-02-28',
    priority: 'medium',
    team: [1, 2, 6],
    tasksCount: 32,
    completedTasks: 32,
    budget: 80000,
    spent: 75000
  },
  {
    id: 4,
    name: 'CRM System',
    description: 'Customer relationship management system for enterprise clients',
    status: 'planning',
    progress: 10,
    startDate: '2024-03-01',
    endDate: '2024-12-31',
    priority: 'medium',
    team: [1, 6],
    tasksCount: 12,
    completedTasks: 1,
    budget: 200000,
    spent: 20000
  },
  {
    id: 5,
    name: 'Cloud Migration',
    description: 'Migrating legacy systems to cloud infrastructure',
    status: 'in-progress',
    progress: 55,
    startDate: '2024-01-10',
    endDate: '2024-07-30',
    priority: 'high',
    team: [5, 2],
    tasksCount: 28,
    completedTasks: 15,
    budget: 180000,
    spent: 99000
  },
  {
    id: 6,
    name: 'AI Chatbot Integration',
    description: 'Implementing AI-powered chatbot for customer support',
    status: 'planning',
    progress: 5,
    startDate: '2024-04-01',
    endDate: '2024-09-30',
    priority: 'low',
    team: [2, 6],
    tasksCount: 8,
    completedTasks: 0,
    budget: 95000,
    spent: 4750
  }
];

export const tasks = [
  {
    id: 1,
    title: 'Design homepage mockup',
    description: 'Create high-fidelity mockups for the homepage',
    status: 'completed',
    priority: 'high',
    projectId: 1,
    assignedTo: 3,
    dueDate: '2024-02-15',
    tags: ['design', 'ui'],
    createdAt: '2024-01-20'
  },
  {
    id: 2,
    title: 'Implement authentication',
    description: 'Set up user authentication with JWT',
    status: 'in-progress',
    priority: 'high',
    projectId: 1,
    assignedTo: 2,
    dueDate: '2024-03-10',
    tags: ['backend', 'security'],
    createdAt: '2024-02-01'
  },
  {
    id: 3,
    title: 'Create product catalog',
    description: 'Build the product listing and detail pages',
    status: 'in-progress',
    priority: 'medium',
    projectId: 1,
    assignedTo: 2,
    dueDate: '2024-03-25',
    tags: ['frontend', 'feature'],
    createdAt: '2024-02-10'
  },
  {
    id: 4,
    title: 'Setup CI/CD pipeline',
    description: 'Configure automated deployment pipeline',
    status: 'completed',
    priority: 'high',
    projectId: 1,
    assignedTo: 5,
    dueDate: '2024-02-28',
    tags: ['devops', 'automation'],
    createdAt: '2024-01-25'
  },
  {
    id: 5,
    title: 'Write API documentation',
    description: 'Document all API endpoints using Swagger',
    status: 'todo',
    priority: 'medium',
    projectId: 1,
    assignedTo: 2,
    dueDate: '2024-04-15',
    tags: ['documentation', 'backend'],
    createdAt: '2024-02-20'
  },
  {
    id: 6,
    title: 'Setup React Native project',
    description: 'Initialize React Native project with proper structure',
    status: 'completed',
    priority: 'high',
    projectId: 2,
    assignedTo: 2,
    dueDate: '2024-02-15',
    tags: ['mobile', 'setup'],
    createdAt: '2024-02-01'
  },
  {
    id: 7,
    title: 'Design mobile UI screens',
    description: 'Create UI designs for all mobile screens',
    status: 'in-progress',
    priority: 'high',
    projectId: 2,
    assignedTo: 3,
    dueDate: '2024-03-20',
    tags: ['design', 'mobile'],
    createdAt: '2024-02-05'
  },
  {
    id: 8,
    title: 'Implement push notifications',
    description: 'Add push notification functionality',
    status: 'todo',
    priority: 'medium',
    projectId: 2,
    assignedTo: 2,
    dueDate: '2024-04-30',
    tags: ['mobile', 'feature'],
    createdAt: '2024-02-15'
  },
  {
    id: 9,
    title: 'Test mobile app on devices',
    description: 'Perform testing on various mobile devices',
    status: 'todo',
    priority: 'high',
    projectId: 2,
    assignedTo: 4,
    dueDate: '2024-05-15',
    tags: ['testing', 'qa'],
    createdAt: '2024-02-20'
  },
  {
    id: 10,
    title: 'Setup database schema',
    description: 'Design and implement database schema for CRM',
    status: 'in-progress',
    priority: 'high',
    projectId: 4,
    assignedTo: 2,
    dueDate: '2024-03-30',
    tags: ['database', 'backend'],
    createdAt: '2024-03-01'
  }
];

export const events = [
  {
    id: 1,
    title: 'Project Kickoff Meeting',
    description: 'Initial meeting for E-Commerce Platform project',
    date: '2025-11-05',
    time: '10:00',
    type: 'meeting',
    projectId: 1,
    attendees: [1, 2, 3, 5]
  },
  {
    id: 2,
    title: 'Design Review',
    description: 'Review mobile app designs with stakeholders',
    date: '2025-11-08',
    time: '14:00',
    type: 'review',
    projectId: 2,
    attendees: [1, 3, 6]
  },
  {
    id: 3,
    title: 'Sprint Planning',
    description: 'Plan tasks for the upcoming sprint',
    date: '2025-11-12',
    time: '09:00',
    type: 'meeting',
    projectId: 1,
    attendees: [1, 2, 3, 4, 5]
  },
  {
    id: 4,
    title: 'Code Review Session',
    description: 'Review authentication implementation',
    date: '2025-11-15',
    time: '11:00',
    type: 'review',
    projectId: 1,
    attendees: [1, 2]
  },
  {
    id: 5,
    title: 'Client Presentation',
    description: 'Present progress to client stakeholders',
    date: '2025-11-20',
    time: '15:00',
    type: 'meeting',
    projectId: 1,
    attendees: [1, 6]
  },
  {
    id: 6,
    title: 'Team Retrospective',
    description: 'Discuss what went well and what can be improved',
    date: '2025-11-22',
    time: '16:00',
    type: 'meeting',
    projectId: 2,
    attendees: [1, 2, 3, 4]
  },
  {
    id: 7,
    title: 'Product Demo',
    description: 'Demonstrate new features to the team',
    date: '2025-11-25',
    time: '13:00',
    type: 'demo',
    projectId: 1,
    attendees: [1, 2, 3, 6]
  },
  {
    id: 8,
    title: 'Technical Workshop',
    description: 'Workshop on best practices for React development',
    date: '2025-11-28',
    time: '10:00',
    type: 'workshop',
    projectId: null,
    attendees: [1, 2, 3, 4, 5]
  }
];

export const activityLog = [
  {
    id: 1,
    user: 2,
    action: 'completed',
    target: 'Task: Design homepage mockup',
    timestamp: '2024-03-15T10:30:00',
    type: 'task'
  },
  {
    id: 2,
    user: 5,
    action: 'updated',
    target: 'Project: E-Commerce Platform',
    timestamp: '2024-03-15T09:15:00',
    type: 'project'
  },
  {
    id: 3,
    user: 3,
    action: 'commented on',
    target: 'Task: Implement authentication',
    timestamp: '2024-03-14T16:45:00',
    type: 'task'
  },
  {
    id: 4,
    user: 1,
    action: 'created',
    target: 'Project: CRM System',
    timestamp: '2024-03-14T14:20:00',
    type: 'project'
  },
  {
    id: 5,
    user: 4,
    action: 'started',
    target: 'Task: Test mobile app on devices',
    timestamp: '2024-03-14T11:00:00',
    type: 'task'
  }
];

export const statistics = {
  totalProjects: 6,
  activeProjects: 3,
  completedProjects: 1,
  totalTasks: 163,
  completedTasks: 92,
  inProgressTasks: 45,
  todoTasks: 26,
  teamMembers: 6,
  upcomingDeadlines: 8
};

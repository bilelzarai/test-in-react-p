import { createContext, useContext, useState, useRef } from 'react';
import { projects, tasks, users, events } from '../utils/mockData';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [projectsList, setProjectsList] = useState(projects);
  const [tasksList, setTasksList] = useState(tasks);
  const [usersList, setUsersList] = useState(users);
  const [eventsList, setEventsList] = useState(events);
  const [notifications, setNotifications] = useState([]);
  const toastRef = useRef(null);

  const showToast = (severity, summary, detail, life = 3000) => {
    if (toastRef.current) {
      toastRef.current.show({ severity, summary, detail, life });
    }
    
    // Also add to notifications
    const notification = {
      id: Date.now(),
      severity,
      summary,
      detail,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [notification, ...prev]);
  };

  const addProject = (project) => {
    const newProject = {
      ...project,
      id: Date.now(),
      status: 'planning',
      progress: 0,
      tasksCount: 0,
      completedTasks: 0
    };
    setProjectsList(prev => [...prev, newProject]);
    showToast('success', 'Project Created', `${project.name} has been created successfully`);
    return newProject;
  };

  const updateProject = (id, updates) => {
    setProjectsList(prev =>
      prev.map(project => (project.id === id ? { ...project, ...updates } : project))
    );
    showToast('success', 'Project Updated', 'Project has been updated successfully');
  };

  const deleteProject = (id) => {
    setProjectsList(prev => prev.filter(project => project.id !== id));
    showToast('info', 'Project Deleted', 'Project has been deleted');
  };

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: task.status || 'todo'
    };
    setTasksList(prev => [...prev, newTask]);
    showToast('success', 'Task Created', `${task.title} has been created`);
    return newTask;
  };

  const updateTask = (id, updates) => {
    setTasksList(prev =>
      prev.map(task => (task.id === id ? { ...task, ...updates } : task))
    );
    showToast('success', 'Task Updated', 'Task has been updated successfully');
  };

  const deleteTask = (id) => {
    setTasksList(prev => prev.filter(task => task.id !== id));
    showToast('info', 'Task Deleted', 'Task has been deleted');
  };

  const addEvent = (event) => {
    const newEvent = {
      ...event,
      id: Date.now()
    };
    setEventsList(prev => [...prev, newEvent]);
    showToast('success', 'Event Created', `${event.title} has been scheduled`);
    return newEvent;
  };

  const updateEvent = (id, updates) => {
    setEventsList(prev =>
      prev.map(event => (event.id === id ? { ...event, ...updates } : event))
    );
    showToast('success', 'Event Updated', 'Event has been updated successfully');
  };

  const deleteEvent = (id) => {
    setEventsList(prev => prev.filter(event => event.id !== id));
    showToast('info', 'Event Deleted', 'Event has been deleted');
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif => (notif.id === id ? { ...notif, read: true } : notif))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const value = {
    projects: projectsList,
    tasks: tasksList,
    users: usersList,
    events: eventsList,
    notifications,
    toastRef,
    showToast,
    addProject,
    updateProject,
    deleteProject,
    addTask,
    updateTask,
    deleteTask,
    addEvent,
    updateEvent,
    deleteEvent,
    markNotificationAsRead,
    clearAllNotifications
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

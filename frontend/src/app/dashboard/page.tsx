"use client";

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState<any[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const data = await api.get('/tasks');
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem('jwt_token')) {
      router.push('/login');
    } else {
      fetchTasks();
    }
  }, [router]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    try {
      await api.post('/tasks', { title: newTaskTitle, description: newTaskDesc, status: 'PENDING' });
      setNewTaskTitle('');
      setNewTaskDesc('');
      fetchTasks();
    } catch (err) {
      console.error('Failed to create task', err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error('Failed to delete', err);
    }
  };

  const handleStatusToggle = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
    try {
      await api.put(`/tasks/${id}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    router.push('/login');
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="title">Your Tasks</h1>
          <p className="subtitle">Manage everything effortlessly.</p>
        </div>
        <button onClick={handleLogout} className="btn btn-outline">Logout</button>
      </div>

      <div className="card" style={{marginBottom: '2rem'}}>
        <form onSubmit={handleCreate} style={{display: 'flex', gap: '1rem', alignItems: 'flex-end'}}>
          <div className="input-group" style={{flex: 1, marginBottom: 0}}>
            <label>Title</label>
            <input 
              required 
              value={newTaskTitle} 
              onChange={e => setNewTaskTitle(e.target.value)} 
              placeholder="E.g., Review PR #123"
            />
          </div>
          <div className="input-group" style={{flex: 2, marginBottom: 0}}>
            <label>Description</label>
            <input 
              value={newTaskDesc} 
              onChange={e => setNewTaskDesc(e.target.value)} 
              placeholder="Optional details..."
            />
          </div>
          <button type="submit" className="btn btn-primary">Add Task</button>
        </form>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        {tasks.length === 0 ? (
          <p style={{textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem'}}>
            You have no tasks yet. Add one above!
          </p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="card" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem'}}>
              <div style={{flex: 1}}>
                <h3 style={{
                  fontSize: '1.1rem', 
                  marginBottom: '0.25rem',
                  textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none',
                  color: task.status === 'COMPLETED' ? 'var(--text-secondary)' : 'var(--text-main)'
                }}>
                  {task.title}
                </h3>
                {task.description && (
                  <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>{task.description}</p>
                )}
              </div>
              
              <div style={{display: 'flex', gap: '0.5rem'}}>
                <button 
                  onClick={() => handleStatusToggle(task.id, task.status)} 
                  className={`btn ${task.status === 'COMPLETED' ? 'btn-outline' : 'btn-primary'}`}
                >
                  {task.status === 'COMPLETED' ? 'Undo' : 'Complete'}
                </button>
                <button 
                  onClick={() => handleDelete(task.id)} 
                  className="btn btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

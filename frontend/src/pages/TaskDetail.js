import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tasksAPI } from '../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2
} from 'lucide-react';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      const response = await tasksAPI.getTask(id);
      setTask(response.data.task);
    } catch (error) {
      toast.error('Error fetching task details');
      navigate('/tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitting(true);
    try {
      await tasksAPI.addComment(id, comment);
      setComment('');
      toast.success('Comment added');
      fetchTask();
    } catch (error) {
      toast.error('Error adding comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await tasksAPI.updateTask(id, { status: newStatus });
      toast.success('Status updated');
      fetchTask();
    } catch (error) {
      toast.error('Error updating status');
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!task) return null;

  const isOverdue = task.status !== 'completed' && new Date(task.dueDate) < new Date();

  return (
    <div>
      <button
        className="btn btn-outline"
        onClick={() => navigate('/tasks')}
        style={{ marginBottom: '20px' }}
      >
        <ArrowLeft size={18} />
        Back to Tasks
      </button>

      <div style={{ display: 'grid', gap: '20px' }}>
        {/* Main Task Info */}
        <div className="card">
          <div style={{ 
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '20px',
            gap: '15px',
            flexWrap: 'wrap'
          }}>
            <div style={{ flex: 1 }}>
              <h1 style={{ 
                fontSize: '28px',
                fontWeight: '700',
                marginBottom: '15px'
              }}>
                {task.title}
              </h1>
              
              <div style={{ 
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                marginBottom: '20px'
              }}>
                <span className={`badge badge-${task.priority}`}>
                  {task.priority}
                </span>
                <span className={`badge badge-${task.status}`}>
                  {task.status}
                </span>
                {isOverdue && (
                  <span className="badge" style={{ 
                    backgroundColor: '#fee2e2',
                    color: '#991b1b'
                  }}>
                    Overdue
                  </span>
                )}
              </div>

              {task.description && (
                <p style={{ 
                  color: '#4b5563',
                  lineHeight: '1.6',
                  marginBottom: '20px'
                }}>
                  {task.description}
                </p>
              )}

              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '15px',
                padding: '15px',
                backgroundColor: '#f9fafb',
                borderRadius: '8px'
              }}>
                <div>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#6b7280',
                    fontSize: '14px',
                    marginBottom: '5px'
                  }}>
                    <User size={16} />
                    <span>Assigned To</span>
                  </div>
                  <p style={{ fontWeight: '600' }}>
                    {task.assignedTo.name}
                  </p>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {task.assignedTo.email}
                  </p>
                </div>

                <div>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#6b7280',
                    fontSize: '14px',
                    marginBottom: '5px'
                  }}>
                    <User size={16} />
                    <span>Created By</span>
                  </div>
                  <p style={{ fontWeight: '600' }}>
                    {task.createdBy.name}
                  </p>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {task.createdBy.email}
                  </p>
                </div>

                <div>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: isOverdue ? '#ef4444' : '#6b7280',
                    fontSize: '14px',
                    marginBottom: '5px'
                  }}>
                    <Calendar size={16} />
                    <span>Due Date</span>
                  </div>
                  <p style={{ 
                    fontWeight: '600',
                    color: isOverdue ? '#ef4444' : '#1f2937'
                  }}>
                    {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                  </p>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {format(new Date(task.dueDate), 'h:mm a')}
                  </p>
                </div>

                <div>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#6b7280',
                    fontSize: '14px',
                    marginBottom: '5px'
                  }}>
                    <Clock size={16} />
                    <span>Created</span>
                  </div>
                  <p style={{ fontWeight: '600' }}>
                    {format(new Date(task.createdAt), 'MMM dd, yyyy')}
                  </p>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {format(new Date(task.createdAt), 'h:mm a')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Status Actions */}
          <div style={{ 
            borderTop: '1px solid #e5e7eb',
            paddingTop: '20px',
            marginTop: '20px'
          }}>
            <h3 style={{ 
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '15px'
            }}>
              Update Status
            </h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {['pending', 'in-progress', 'completed'].map(status => (
                <button
                  key={status}
                  className={`btn ${task.status === status ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => handleStatusChange(status)}
                  disabled={task.status === status}
                >
                  {status === 'completed' && <CheckCircle2 size={16} />}
                  {status.split('-').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="card">
          <h2 style={{ 
            fontSize: '20px',
            fontWeight: '600',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <MessageSquare size={20} />
            Comments ({task.comments?.length || 0})
          </h2>

          {/* Comment Form */}
          <form onSubmit={handleAddComment} style={{ marginBottom: '25px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                style={{
                  flex: 1,
                  padding: '10px 15px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting || !comment.trim()}
              >
                <Send size={16} />
                Send
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {task.comments && task.comments.length > 0 ? (
              task.comments.map((comment, index) => (
                <div 
                  key={index}
                  style={{
                    padding: '15px',
                    backgroundColor: '#f9fafb',
                    borderRadius: '8px',
                    borderLeft: '3px solid #4f46e5'
                  }}
                >
                  <div style={{ 
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px'
                  }}>
                    <span style={{ fontWeight: '600', color: '#1f2937' }}>
                      {comment.user.name}
                    </span>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>
                      {format(new Date(comment.createdAt), 'MMM dd, yyyy h:mm a')}
                    </span>
                  </div>
                  <p style={{ color: '#4b5563', lineHeight: '1.5' }}>
                    {comment.text}
                  </p>
                </div>
              ))
            ) : (
              <p style={{ 
                textAlign: 'center',
                color: '#6b7280',
                padding: '40px 20px'
              }}>
                No comments yet. Be the first to comment!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;

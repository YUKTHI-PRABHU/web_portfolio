import React, { useState, useEffect, useCallback } from 'react';
import { X, RefreshCw, Database, Calendar, User, MessageSquare } from 'lucide-react';
import { fetchBackendMessages } from '../api';

export default function MessagesModal({ isOpen, onClose, isBackendLive }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    const result = await fetchBackendMessages();
    setMessages(result.messages || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    fetchBackendMessages().then((result) => {
      if (!cancelled) {
        setMessages(result.messages || []);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog glass-card messages-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="flex-row items-center gap-2">
            <div className="icon-badge">
              <Database size={18} className="text-cyan" />
            </div>
            <div>
              <h2 className="modal-title">SQLite Contact Inbox</h2>
              <span className="text-muted text-xs">
                {isBackendLive ? 'Live messages from Python FastAPI & SQLite DB' : 'Backend is currently offline (Run python backend/main.py)'}
              </span>
            </div>
          </div>
          <div className="flex-row items-center gap-2">
            <button 
              onClick={loadMessages} 
              className="btn btn-secondary btn-sm"
              disabled={loading}
              title="Refresh messages"
            >
              <RefreshCw size={14} className={loading ? 'spinner' : ''} /> Refresh
            </button>
            <button className="modal-close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="modal-body messages-list-body">
          {messages.length === 0 ? (
            <div className="empty-messages-state">
              <MessageSquare size={40} className="text-muted mb-2" />
              <p className="text-secondary font-medium">No contact messages received yet.</p>
              <p className="text-muted text-sm">
                Submit a test message via the contact form on the portfolio to see it saved here!
              </p>
            </div>
          ) : (
            <div className="messages-stream">
              {messages.map((m) => (
                <div key={m.id} className="message-item-card glass-card">
                  <div className="msg-header">
                    <div className="msg-author">
                      <User size={15} className="text-cyan" />
                      <strong>{m.name}</strong>
                      <span className="msg-email mono">({m.email})</span>
                    </div>
                    <span className="msg-date mono">
                      <Calendar size={13} /> {m.created_at ? new Date(m.created_at).toLocaleString() : 'Recent'}
                    </span>
                  </div>
                  <div className="msg-subject">Subject: {m.subject}</div>
                  <p className="msg-text">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <div className="text-xs text-muted">
            Total Messages Stored: <strong>{messages.length}</strong>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";
import React, { useState, useEffect } from 'react';
import { Home, Users, CheckCircle } from 'lucide-react';

export default function AdminPage({ params }: { params: { orgId: string } }) {
  const [visitors, setVisitors] = useState<any[]>([]);
  const [org, setOrg] = useState<{ id: string, name: string, type: string } | null>(null);

  const fetchVisitors = async () => {
    const res = await fetch(`/api/admin/visitors?orgId=${params.orgId}`);
    const data = await res.json();
    setVisitors(data || []);
  };

  useEffect(() => {
    fetch('/api/orgs').then(r => r.json()).then(data => {
      setOrg(data.find((o: any) => o.id === params.orgId));
    });
    fetchVisitors();
    const int = setInterval(fetchVisitors, 3000); // Polling for real-time vibe
    return () => clearInterval(int);
  }, [params.orgId]);

  const handleCheckout = async (logId: string) => {
    await fetch('/api/admin/visitors', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ logId, status: 'COMPLETED' })
    });
    fetchVisitors();
  };

  if (!org) return <div>Loading Admin...</div>;

  return (
    <div className="admin-container animate-fade-in" style={{display: 'flex', gap: '2rem'}}>
      <aside className="glass-panel" style={{width: '280px', padding: '2rem', height: '80vh'}}>
        <h2 style={{fontSize: '1.2rem', marginBottom: '2rem'}}>{org.name} Admin</h2>
        <a href="/" className="btn" style={{background: 'var(--bg-glass-hover)', color: 'var(--text-main)', textDecoration: 'none', marginBottom: '1rem', justifyContent: 'flex-start'}}>
          <Home size={18}/> Hub Home
        </a>
        <a href={`/kiosk/${org.id}`} target="_blank" className="btn btn-primary" style={{textDecoration: 'none', justifyContent: 'flex-start'}}>
          <Users size={18}/> Launch Kiosk Mode
        </a>
      </aside>

      <main style={{flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
          <h1>Visitor Logs</h1>
          <span className="org-type-badge">{org.type} SECURITY</span>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Visitor</th>
                <th>Context</th>
                <th>Status</th>
                <th>Recorded At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visitors.length === 0 && (
                <tr><td colSpan={5} style={{textAlign:'center', color: 'var(--text-muted)'}}>No visitors recorded today.</td></tr>
              )}
              {visitors.map((log: any) => (
                <tr key={log.id}>
                  <td>
                    <strong>{log.visitor?.name}</strong><br/>
                    <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{log.visitor?.phone || 'No Phone'}</span>
                  </td>
                  <td>
                    {org.type === 'HOSPITAL' && (
                      <>Ward/Room: <strong>{log.patientWard || 'General'}</strong></>
                    )}
                    {org.type === 'COLLEGE' && (
                      <>Dept: <strong>{log.department}</strong><br/>Host: {log.hostName}</>
                    )}
                    {org.type === 'CORPORATE' && (
                      <>Host: <strong>{log.hostName}</strong><br/>Company: {log.visitor?.companyName}</>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${log.status === 'ACTIVE' ? 'status-active' : 'status-completed'}`}>
                      {log.status}
                    </span>
                  </td>
                  <td>
                    {new Date(log.checkInTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </td>
                  <td>
                    {log.status === 'ACTIVE' && (
                      <button onClick={() => handleCheckout(log.id)} className="btn btn-outline" style={{padding: '0.4rem 0.8rem', fontSize: '0.85rem'}}>
                        <CheckCircle size={14}/> Clear Output
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

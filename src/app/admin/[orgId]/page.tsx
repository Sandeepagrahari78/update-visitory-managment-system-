"use client";
import React, { useState, useEffect } from 'react';
import { Home, Users, CheckCircle, Download } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function AdminPage() {
  const params = useParams();
  const orgId = params.orgId as string;
  
  const [visitors, setVisitors] = useState<any[]>([]);
  const [org, setOrg] = useState<{ id: string, name: string, type: string } | null>(null);

  const fetchVisitors = async () => {
    if (!orgId) return;
    const res = await fetch(`/api/admin/visitors?orgId=${orgId}`);
    const data = await res.json();
    setVisitors(data || []);
  };

  useEffect(() => {
    if (!orgId) return;
    fetch('/api/orgs').then(r => r.json()).then(data => {
      setOrg(data.find((o: any) => o.id === orgId));
    });
    fetchVisitors();
    const int = setInterval(fetchVisitors, 3000);
    return () => clearInterval(int);
  }, [orgId]);

  const handleCheckout = async (logId: string) => {
    await fetch('/api/admin/visitors', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ logId, status: 'COMPLETED' })
    });
    fetchVisitors();
  };

  const exportToCSV = () => {
    if (visitors.length === 0) return;
    
    // Define headers
    const headers = ['Name', 'Phone', 'Company', 'Purpose', 'Status', 'Check In', 'Check Out'];
    
    // Map data
    const rows = visitors.map(log => {
      const v = log.visitor || {};
      const checkInTime = new Date(log.checkInTime).toLocaleString();
      const checkOutTime = log.checkOutTime ? new Date(log.checkOutTime).toLocaleString() : '';
      return [
        v.name || '',
        v.phone || '',
        v.companyName || '',
        log.purpose || '',
        log.status || '',
        checkInTime,
        checkOutTime
      ].map(field => `"${String(field).replace(/"/g, '""')}"`).join(','); // Escape commas
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${org?.name || 'organization'}_visitors.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!org) return <div className="admin-container" style={{color: 'white', fontSize: '2rem'}}>Loading Admin ({orgId})...</div>;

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
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
            <h1>Visitor Logs</h1>
            <span className="org-type-badge">{org.type} SECURITY</span>
          </div>
          
          <button onClick={exportToCSV} className="btn btn-outline" style={{padding: '0.6rem 1rem'}}>
            <Download size={16}/> Export Report
          </button>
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
                        <CheckCircle size={14}/> Check Out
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

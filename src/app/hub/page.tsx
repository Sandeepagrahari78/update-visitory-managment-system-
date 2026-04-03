"use client";
import React, { useEffect, useState } from 'react';
import { Building2, Settings } from 'lucide-react';

type Org = { id: string, name: string, type: string };

export default function HubPage() {
  const [orgs, setOrgs] = useState<Org[]>([]);

  useEffect(() => {
    fetch('/api/orgs').then(r => r.json()).then(data => setOrgs(data));
  }, []);

  return (
    <main className="admin-container animate-fade-in">
      <div className="kiosk-header">
        <h1>VMS Active Workspaces</h1>
        <p>A multi-tenant hub for selecting registered workspaces</p>
      </div>

      <div className="org-grid">
        {orgs.map((org) => (
          <div key={org.id} className="org-card glass-panel">
            <span className="org-type-badge">{org.type}</span>
            <Building2 size={40} color="var(--accent-primary)" style={{margin: '0 auto'}} />
            <h2 style={{fontSize: '1.25rem'}}>{org.name}</h2>
            
            <div style={{display: 'flex', gap: '0.5rem', marginTop: '1rem'}}>
              <a href={`/kiosk/${org.id}`} className="btn btn-primary" style={{flex: 1, textDecoration: 'none', fontSize: '0.9rem', padding: '0.6rem'}}>
                Launch Kiosk
              </a>
              <a href={`/admin/${org.id}`} className="btn" style={{flex: 1, background: '#f8fafc', border: '1px solid #cbd5e1', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem', padding: '0.6rem'}}>
                <Settings size={16}/> Admin
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

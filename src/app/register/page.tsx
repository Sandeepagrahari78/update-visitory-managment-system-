"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, PlusCircle } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: ''
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      if (res.ok && data.orgId) {
        // Registration successful! Send them to their new private dashboard
        router.push(`/admin/${data.orgId}`);
      } else {
        alert(data.error || "Failed to register");
      }
    } catch(err) {
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kiosk-wrapper animate-fade-in" style={{background: 'var(--bg-primary)'}}>
      <div className="kiosk-card glass-panel" style={{boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.05)'}}>
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '2rem'}}>
          <ShieldCheck size={48} color="var(--accent-primary)"/>
        </div>
        
        <div className="kiosk-header" style={{marginBottom: '2rem'}}>
          <h1 style={{fontSize: '2rem', background: 'linear-gradient(to right, #0f172a, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Create Workspace</h1>
          <p>Instantly deploy your custom VMS kiosk.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{textAlign: 'left'}}>
            <label>Organization Name</label>
            <input 
              required 
              type="text" 
              className="form-control" 
              placeholder="e.g. Westside Clinic" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          
          <div className="form-group" style={{textAlign: 'left'}}>
            <label>Organization Sector</label>
            <select 
              required 
              className="form-select" 
              value={formData.type} 
              onChange={e => setFormData({...formData, type: e.target.value})}
            >
              <option value="" disabled>Select your industry</option>
              <option value="HOSPITAL">Healthcare & Hospitals</option>
              <option value="COLLEGE">Education & Universities</option>
              <option value="CORPORATE">Corporate Offices</option>
            </select>
          </div>

          <button disabled={loading} type="submit" className="btn btn-primary" style={{marginTop: '1.5rem'}}>
            <PlusCircle size={20} />
            {loading ? 'Deploying...' : 'Create Account'}
          </button>
        </form>

        <p style={{textAlign:'center', marginTop: '2rem', fontSize: '0.85rem', color: 'var(--text-muted)'}}>
          Already testing? <a href="/hub" style={{color: 'var(--accent-primary)', textDecoration: 'none'}}>View the Demo Hub</a>
        </p>
      </div>
    </div>
  );
}

"use client";
import React, { useState, useEffect } from 'react';
import { UserCheck, Stethoscope, GraduationCap, Building } from 'lucide-react';

export default function KioskPage({ params }: { params: { orgId: string } }) {
  const [step, setStep] = useState(1);
  const [org, setOrg] = useState<{ id: string, name: string, type: string } | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    companyName: '',
    purpose: '',
    hostName: '',
    department: '',
    patientWard: ''
  });

  useEffect(() => {
    fetch('/api/orgs')
      .then(r => r.json())
      .then(data => {
        const currentOrg = data.find((o: any) => o.id === params.orgId);
        setOrg(currentOrg || null);
      });
  }, [params.orgId]);

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await fetch('/api/checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orgId: params.orgId, ...formData })
    });
    setStep(2);
    setTimeout(() => {
      setStep(1);
      setFormData({ name:'', phone:'', companyName:'', purpose:'', hostName:'', department:'', patientWard:'' });
    }, 5000);
  };

  if (!org) return <div className="kiosk-wrapper">Loading...</div>;

  const getOrgIcon = () => {
    if (org.type === 'HOSPITAL') return <Stethoscope size={40} color="var(--accent-primary)" />;
    if (org.type === 'COLLEGE') return <GraduationCap size={40} color="var(--accent-primary)" />;
    return <Building size={40} color="var(--accent-primary)" />;
  };

  return (
    <div className="kiosk-wrapper animate-fade-in">
      {step === 1 ? (
        <div className="kiosk-card glass-panel flex-col align-center">
          <div className="kiosk-header">
            <div style={{margin:'0 auto 1rem', display: 'flex', justifyContent: 'center'}}>{getOrgIcon()}</div>
            <h1 style={{fontSize: '2rem'}}>{org.name}</h1>
            <p>Welcome. Please register your visit securely.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input required type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} />
            </div>
            
            <div className="form-group">
              <label>Mobile Number (Optional)</label>
              <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
            </div>

            {/* Dynamic Fields based on Type */}
            {org.type === 'HOSPITAL' && (
              <>
                <div className="form-group">
                  <label>Are you visiting a patient?</label>
                  <select required name="purpose" className="form-select" value={formData.purpose} onChange={handleChange}>
                    <option value="">Select Reason...</option>
                    <option value="Visiting Patient">Visiting Patient</option>
                    <option value="Vendor / Delivery">Vendor / Delivery</option>
                    <option value="Staff Meeting">Staff Meeting</option>
                  </select>
                </div>
                {formData.purpose === 'Visiting Patient' && (
                  <div className="form-group">
                    <label>Patient Room/Ward Number</label>
                    <input required type="text" name="patientWard" className="form-control" value={formData.patientWard} onChange={handleChange} />
                  </div>
                )}
              </>
            )}

            {org.type === 'COLLEGE' && (
              <>
                <div className="form-group">
                  <label>Department you are visiting</label>
                  <input required type="text" name="department" className="form-control" placeholder="e.g. Science Dept, Admin" value={formData.department} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Meeting with (Faculty/Staff Name)</label>
                  <input required type="text" name="hostName" className="form-control" value={formData.hostName} onChange={handleChange} />
                </div>
              </>
            )}

            {org.type === 'CORPORATE' && (
              <>
                <div className="form-group">
                  <label>Host Employee Name</label>
                  <input required type="text" name="hostName" className="form-control" value={formData.hostName} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Your Company</label>
                  <input type="text" name="companyName" className="form-control" value={formData.companyName} onChange={handleChange} />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary" style={{marginTop: '1rem'}}>
              Submit Security Registration
            </button>
          </form>
        </div>
      ) : (
        <div className="kiosk-card glass-panel" style={{textAlign: 'center'}}>
          <UserCheck size={80} color="var(--success)" style={{margin: '0 auto 1.5rem'}} />
          <h1 style={{fontSize:'2.5rem', marginBottom:'1rem'}}>Checked In</h1>
          <p style={{color: 'var(--text-muted)'}}>Thank you, {formData.name}. Please wait for your host/clearance.</p>
        </div>
      )}
    </div>
  );
}

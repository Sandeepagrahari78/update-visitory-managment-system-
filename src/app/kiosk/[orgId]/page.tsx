"use client";
import React, { useState, useEffect } from 'react';
import { UserCheck, Stethoscope, GraduationCap, Building, LogOut } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function KioskPage() {
  const params = useParams();
  const orgId = params.orgId as string;

  const [mode, setMode] = useState<'HOME' | 'CHECK_IN' | 'CHECK_OUT' | 'SUCCESS_IN' | 'SUCCESS_OUT'>('HOME');
  const [org, setOrg] = useState<{ id: string, name: string, type: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    companyName: '',
    purpose: '',
    hostName: '',
    department: '',
    patientWard: ''
  });

  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutName, setCheckoutName] = useState('');

  useEffect(() => {
    if (!orgId) return;
    fetch('/api/orgs')
      .then(r => r.json())
      .then(data => {
        const currentOrg = data.find((o: any) => o.id === orgId);
        setOrg(currentOrg || null);
      });
  }, [orgId]);

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmitCheckIn = async (e: any) => {
    e.preventDefault();
    await fetch('/api/checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orgId, ...formData })
    });
    setMode('SUCCESS_IN');
    setTimeout(() => {
      setMode('HOME');
      setFormData({ name:'', phone:'', companyName:'', purpose:'', hostName:'', department:'', patientWard:'' });
    }, 5000);
  };

  const handleSubmitCheckOut = async (e: any) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await fetch('/api/kiosk/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orgId, phone: checkoutPhone })
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Check-out failed');
        return;
      }
      setCheckoutName(data.visitorName);
      setMode('SUCCESS_OUT');
      setTimeout(() => {
        setMode('HOME');
        setCheckoutPhone('');
        setCheckoutName('');
      }, 5000);
    } catch(err) {
      setErrorMsg('Network error. Please try again.');
    }
  };

  if (!org) return <div className="kiosk-wrapper" style={{color: 'white', fontSize: '2rem'}}>Loading Kiosk ({orgId})...</div>;

  const getOrgIcon = () => {
    if (org.type === 'HOSPITAL') return <Stethoscope size={40} color="var(--accent-primary)" />;
    if (org.type === 'COLLEGE') return <GraduationCap size={40} color="var(--accent-primary)" />;
    return <Building size={40} color="var(--accent-primary)" />;
  };

  return (
    <div className="kiosk-wrapper animate-fade-in">
      {mode === 'HOME' && (
        <div className="kiosk-card glass-panel flex-col align-center" style={{padding: '3rem', textAlign: 'center'}}>
          <div style={{margin:'0 auto 1.5rem', display: 'flex', justifyContent: 'center'}}>{getOrgIcon()}</div>
          <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>{org.name}</h1>
          <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Welcome to our premises. Please select an option below.</p>
          
          <div style={{display: 'flex', gap: '1rem', width: '100%'}}>
            <button className="btn btn-primary" style={{flex: 1, padding: '1rem', fontSize: '1.2rem', justifyContent: 'center'}} onClick={() => setMode('CHECK_IN')}>
              Check In
            </button>
            <button className="btn btn-outline" style={{flex: 1, padding: '1rem', fontSize: '1.2rem', justifyContent: 'center'}} onClick={() => setMode('CHECK_OUT')}>
              Check Out
            </button>
          </div>
        </div>
      )}

      {mode === 'CHECK_IN' && (
        <div className="kiosk-card glass-panel flex-col align-center" style={{position: 'relative'}}>
          <button className="btn btn-outline" style={{position: 'absolute', top: '1rem', left: '1rem', padding: '0.4rem 0.8rem', fontSize: '0.8rem'}} onClick={() => setMode('HOME')}>
            &larr; Back
          </button>
          <div className="kiosk-header" style={{marginTop: '2rem'}}>
            <h1 style={{fontSize: '2rem'}}>Registration</h1>
            <p>Please register your visit securely.</p>
          </div>

          <form onSubmit={handleSubmitCheckIn}>
            <div className="form-group">
              <label>Full Name</label>
              <input required type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} />
            </div>
            
            <div className="form-group">
              <label>Mobile Number</label>
              <input required type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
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
                  <label>Company Name (Yours)</label>
                  <input type="text" name="companyName" className="form-control" value={formData.companyName} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Host Name (Employee you are visiting)</label>
                  <input required type="text" name="hostName" className="form-control" value={formData.hostName} onChange={handleChange} />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary" style={{marginTop: '1rem', width: '100%', justifyContent: 'center'}}>
              Submit Security Registration
            </button>
          </form>
        </div>
      )}

      {mode === 'CHECK_OUT' && (
        <div className="kiosk-card glass-panel flex-col align-center" style={{position: 'relative'}}>
          <button className="btn btn-outline" style={{position: 'absolute', top: '1rem', left: '1rem', padding: '0.4rem 0.8rem', fontSize: '0.8rem'}} onClick={() => { setMode('HOME'); setErrorMsg(''); }}>
            &larr; Back
          </button>
          <div className="kiosk-header" style={{marginTop: '2rem'}}>
            <h1 style={{fontSize: '2rem'}}>Check Out</h1>
            <p>Enter your phone number to check out.</p>
          </div>
          
          {errorMsg && <div style={{color: 'var(--danger)', marginBottom: '1rem', padding: '0.5rem', background: 'rgba(239,68,68,0.1)', borderRadius: '4px'}}>{errorMsg}</div>}

          <form onSubmit={handleSubmitCheckOut} style={{width: '100%'}}>
            <div className="form-group">
              <label>Mobile Number</label>
              <input required type="tel" className="form-control" value={checkoutPhone} onChange={(e) => setCheckoutPhone(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary" style={{marginTop: '1rem', width: '100%', justifyContent: 'center'}}>
              Confirm Check Out
            </button>
          </form>
        </div>
      )}

      {mode === 'SUCCESS_IN' && (
        <div className="kiosk-card glass-panel" style={{textAlign: 'center'}}>
          <UserCheck size={80} color="var(--success)" style={{margin: '0 auto 1.5rem'}} />
          <h1 style={{fontSize:'2.5rem', marginBottom:'1rem'}}>Checked In</h1>
          <p style={{color: 'var(--text-muted)'}}>Thank you. Please wait for your host clearance.</p>
        </div>
      )}
      
      {mode === 'SUCCESS_OUT' && (
        <div className="kiosk-card glass-panel" style={{textAlign: 'center'}}>
          <LogOut size={80} color="var(--success)" style={{margin: '0 auto 1.5rem'}} />
          <h1 style={{fontSize:'2.5rem', marginBottom:'1rem'}}>Checked Out</h1>
          <p style={{color: 'var(--text-muted)'}}>Thank you, {checkoutName}. Have a safe journey.</p>
        </div>
      )}
    </div>
  );
}


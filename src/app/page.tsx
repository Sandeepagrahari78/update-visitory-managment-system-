"use client";
import React from 'react';
import { ShieldCheck, Zap, Hospital, GraduationCap, Building } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="animate-fade-in" style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
      {/* Navigation */}
      <nav style={{display: 'flex', justifyContent: 'space-between', padding: '1.5rem 5%', borderBottom: '1px solid var(--border-glass)', background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50}}>
        <div style={{fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Outfit', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)'}}>
          <ShieldCheck color="var(--accent-primary)" size={28}/> ProVisits
        </div>
        <div style={{display: 'flex', gap: '1rem'}}>
          <button onClick={() => router.push('/hub')} className="btn btn-outline" style={{padding: '0.5rem 1.2rem', fontSize: '0.9rem', background: 'transparent', border: '1px solid #cbd5e1', color: 'var(--text-main)'}}>
            Test Workspaces
          </button>
          <button onClick={() => router.push('/register')} className="btn btn-primary" style={{padding: '0.5rem 1.2rem', fontSize: '0.9rem'}}>
            Start Free Trial
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '5rem 2rem'}}>
        <span style={{background: 'var(--accent-glow)', color: 'var(--accent-primary)', padding: '0.5rem 1rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem', border: '1px solid rgba(79, 70, 229, 0.2)'}}>
          <Zap size={14} style={{display:'inline', marginRight:'0.3rem', verticalAlign:'middle'}}/> VMS SaaS Platform Version 2.0
        </span>
        <h1 style={{fontSize: '4.5rem', lineHeight: '1.1', maxWidth: '900px', marginBottom: '1.5rem', background: 'linear-gradient(to right, #0f172a, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
          The Operating System for Your Physical Security.
        </h1>
        <p style={{fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '750px', marginBottom: '3rem', lineHeight: 1.6}}>
          Replace your paper logbook with a blazing fast, secure, and beautiful digital kiosk. Fully autonomous multi-tenant onboarding for hospitals, universities, and enterprise hubs.
        </p>
        <div style={{display: 'flex', gap: '1.5rem'}}>
          <button onClick={() => router.push('/register')} className="btn btn-primary" style={{padding: '1rem 2.5rem', fontSize: '1.1rem'}}>
            Register Organization Now
          </button>
          <button onClick={() => router.push('/hub')} className="btn" style={{padding: '1rem 2.5rem', fontSize: '1.1rem', background: '#f8fafc', border: '1px solid #cbd5e1', color: 'var(--text-main)'}}>
            View Demo Kiosks
          </button>
        </div>
      </header>

      {/* Features Grid */}
      <section style={{background: '#ffffff', padding: '6rem 5%', borderTop: '1px solid var(--border-glass)'}}>
        <div style={{textAlign: 'center', marginBottom: '4rem'}}>
          <h2 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>Built for every sector</h2>
          <p style={{color: 'var(--text-muted)'}}>Dynamic Check-in flows change automatically based on your industry.</p>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto'}}>
          <div className="glass-panel" style={{padding: '2.5rem', background: '#f8fafc', border: '1px solid #e2e8f0', boxShadow: 'none'}}>
            <Hospital color="var(--accent-secondary)" size={48} style={{marginBottom: '1.5rem'}}/>
            <h3 style={{fontSize:'1.3rem', marginBottom:'0.5rem'}}>Healthcare</h3>
            <p style={{color: 'var(--text-muted)'}}>Instantly asks visitors for Patient Ward/Room details.</p>
          </div>
          <div className="glass-panel" style={{padding: '2.5rem', background: '#f8fafc', border: '1px solid #e2e8f0', boxShadow: 'none'}}>
            <GraduationCap color="var(--accent-secondary)" size={48} style={{marginBottom: '1.5rem'}}/>
            <h3 style={{fontSize:'1.3rem', marginBottom:'0.5rem'}}>Education</h3>
            <p style={{color: 'var(--text-muted)'}}>Requires Department and Faculty/Staff Host verification.</p>
          </div>
          <div className="glass-panel" style={{padding: '2.5rem', background: '#f8fafc', border: '1px solid #e2e8f0', boxShadow: 'none'}}>
            <Building color="var(--accent-secondary)" size={48} style={{marginBottom: '1.5rem'}}/>
            <h3 style={{fontSize:'1.3rem', marginBottom:'0.5rem'}}>Offices</h3>
            <p style={{color: 'var(--text-muted)'}}>Focuses heavily on Employee Names and active watchlists.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
